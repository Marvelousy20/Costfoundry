import { Footer } from "@/components/navigation/footer";
import { Header } from "@/components/navigation/header";
import { JsonLd } from "@/components/seo/json-ld";
import type { ReactNode } from "react";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <JsonLd />
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
