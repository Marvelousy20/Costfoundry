import { Button } from "@/components/ui/button";

export default function PublicNotFound() {
  return (
    <section className="section">
      <div className="container max-w-3xl">
        <p className="eyebrow">404</p>
        <h1 className="section-title mt-3">This page is not on the site.</h1>
        <div className="mt-6">
          <Button href="/" variant="secondary">
            Back home
          </Button>
        </div>
      </div>
    </section>
  );
}
