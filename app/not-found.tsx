import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="min-h-screen bg-shield-gradient flex items-center justify-center">
      <div className="text-center px-4">
        <p className="font-serif text-8xl font-bold text-white/10">404</p>
        <h1 className="font-serif text-3xl font-bold text-white mt-4">Page Not Found</h1>
        <p className="text-white/60 mt-3 text-base max-w-sm mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="flex flex-wrap gap-4 justify-center mt-8">
          <Button href="/" variant="gold" size="lg">
            Return Home
          </Button>
          <Button href="/contact" variant="outline" size="lg">
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  );
}
