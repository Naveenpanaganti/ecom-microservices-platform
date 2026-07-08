import { Rocket, ArrowRight } from 'lucide-react';

export default function BusinessCard() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-primary px-8 py-12 text-white shadow-2xl sm:px-16 sm:py-20">
        {/* Background Accent */}
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />

        <div className="relative z-10 grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-accent-foreground">
              <Rocket className="h-6 w-6" />
            </div>
            <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Start Business With Us Today
            </h2>
            <p className="text-lg text-white/80">
              Join our marketplace and reach millions of customers. We provide the tools and support you need to grow your brand globally.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row md:justify-end">
            <button className="flex items-center justify-center gap-2 rounded-xl bg-accent px-8 py-4 text-lg font-bold text-accent-foreground transition hover:scale-105 active:scale-95">
              Become a Seller
              <ArrowRight className="h-5 w-5" />
            </button>
            <button className="flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-8 py-4 text-lg font-bold backdrop-blur-sm transition hover:bg-white/20">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
