import { safeFileName } from "@/lib/domain/files";
import { readStoredFile } from "@/lib/server/intake-store";
import { isStaffSignedIn } from "@/lib/server/staff-auth";

export async function GET(
  _request: Request,
  context: { params: Promise<{ fileId: string }> },
) {
  if (!(await isStaffSignedIn())) {
    return new Response("Sign in is required.", { status: 401 });
  }
  const { fileId } = await context.params;
  const file = await readStoredFile(fileId);
  if (!file) return new Response("File not found.", { status: 404 });
  const filename = safeFileName(file.originalName).replace(/"/g, "");
  return new Response(Buffer.from(file.bytes), {
    headers: {
      "Content-Type": file.mediaType,
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
