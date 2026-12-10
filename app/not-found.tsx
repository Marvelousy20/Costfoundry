import { Button } from "@/components/ui/button";
import { Header } from "@/components/navigation/header";
import { Footer } from "@/components/navigation/footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="section">
        <div className="container max-w-3xl">
          <p className="eyebrow">404</p>
          <h1 className="section-title mt-3">This page is not on the site.</h1>
          <p className="mt-4">The public pages are the home page, the sample report, budget tracking, and the review form.</p>
          <div className="mt-6">
            <Button href="/" variant="secondary">
              Back home
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
