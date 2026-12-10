export const filePolicy = {
  status: "development-safeguard" as const,
  approval:
    "File formats, size limits, and required documents still need business approval. The limits below are a technical safeguard, not a published policy.",
  maxFileBytes: 8 * 1024 * 1024,
  maxFiles: 10,
  maxTotalBytes: 24 * 1024 * 1024,
} as const;

export type DocumentRole = "quote" | "drawings" | "breakdown" | "cost-record";

const EXTENSIONS = new Map<string, "pdf" | "jpeg" | "png" | "xlsx">([
  [".pdf", "pdf"],
  [".jpg", "jpeg"],
  [".jpeg", "jpeg"],
  [".png", "png"],
  [".xlsx", "xlsx"],
]);

const MEDIA_TYPES = {
  pdf: "application/pdf",
  jpeg: "image/jpeg",
  png: "image/png",
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
} as const;

export type SniffedDocument = {
  mediaType: (typeof MEDIA_TYPES)[keyof typeof MEDIA_TYPES];
  extension: string;
};

export function extensionOf(filename: string) {
  const base = filename.split(/[/\\]/).pop() ?? filename;
  const dot = base.lastIndexOf(".");
  if (dot <= 0) return "";
  return base.slice(dot).toLowerCase();
}

export function safeFileName(filename: string) {
  const base = (filename.split(/[/\\]/).pop() ?? "document").replace(/[\u0000-\u001f]/g, "");
  const cleaned = base.replace(/[^A-Za-z0-9._ -]/g, "").trim();
  return cleaned.slice(0, 180) || "document";
}

export function sniffDocument(filename: string, bytes: Uint8Array): SniffedDocument {
  if (bytes.byteLength === 0) {
    throw new Error("The file is empty.");
  }
  if (bytes.byteLength > filePolicy.maxFileBytes) {
    throw new Error("The file is larger than 8 MB.");
  }
  if (looksExecutable(bytes)) {
    throw new Error("Executable files are not accepted.");
  }

  const extension = extensionOf(filename);
  const kind = EXTENSIONS.get(extension);
  if (!kind) {
    throw new Error("Use a PDF, JPEG, PNG, or XLSX file.");
  }
  if (!signatureMatches(kind, bytes)) {
    throw new Error(`This file does not look like a ${extension.slice(1).toUpperCase()}.`);
  }
  return { mediaType: MEDIA_TYPES[kind], extension };
}

function signatureMatches(kind: "pdf" | "jpeg" | "png" | "xlsx", bytes: Uint8Array) {
  if (kind === "pdf") return startsWithAscii(bytes, "%PDF");
  if (kind === "jpeg") return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  if (kind === "png") {
    const png = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
    return png.every((byte, index) => bytes[index] === byte);
  }
  const zip = bytes[0] === 0x50 && bytes[1] === 0x4b && bytes[2] === 0x03 && bytes[3] === 0x04;
  if (!zip) return false;
  return includesAscii(bytes, "xl/workbook");
}

function looksExecutable(bytes: Uint8Array) {
  if (bytes[0] === 0x4d && bytes[1] === 0x5a) return true;
  if (bytes[0] === 0x7f && bytes[1] === 0x45 && bytes[2] === 0x4c && bytes[3] === 0x46) return true;
  return startsWithAscii(bytes, "#!");
}

function startsWithAscii(bytes: Uint8Array, text: string) {
  if (bytes.byteLength < text.length) return false;
  return text.split("").every((char, index) => bytes[index] === char.charCodeAt(0));
}

function includesAscii(bytes: Uint8Array, text: string) {
  const needle = Array.from(text, (char) => char.charCodeAt(0));
  const limit = Math.min(bytes.byteLength, filePolicy.maxFileBytes);
  for (let index = 0; index <= limit - needle.length; index += 1) {
    let matched = true;
    for (let offset = 0; offset < needle.length; offset += 1) {
      if (bytes[index + offset] !== needle[offset]) {
        matched = false;
        break;
      }
    }
    if (matched) return true;
  }
  return false;
}
