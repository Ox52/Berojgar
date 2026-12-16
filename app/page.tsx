import ImageTabs from "@/components/image-tabs";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Layout, Target } from "lucide-react";
import Link from "next/link";

const features = [
  { icon: Layout, title: "Kanban boards", description: "Move applications across stages with a clear visual pipeline." },
  { icon: Target, title: "Track every detail", description: "Keep notes, links, salaries, and statuses in one place." },
  { icon: CheckCircle2, title: "Stay on top", description: "See what needs action next and never miss an opportunity." },
];

export default function Home() {
  return (
    <div className="min-h-screen text-foreground">
      <main>
        <section className="relative overflow-hidden border-b border-border">
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute -top-32 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.02),transparent_35%)]" />
          </div>
          <div className="mx-auto max-w-[1600px] px-6 py-20 md:py-28">
            <div className="mx-auto max-w-4xl text-center">
              <p className="mb-5 inline-flex items-center rounded-full border border-border bg-[#22252A] px-3 py-1 text-xs font-medium text-muted-foreground">
                A minimal workspace for your job search
              </p>
              <h1 className="mb-6 text-5xl font-semibold tracking-tight text-white md:text-7xl">
                Track applications.
                <span className="block text-primary">Stay in control.</span>
              </h1>
              <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground">
                A focused, dark kanban board to manage every job application from wishlist to offer.
              </p>
              <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link href="/sign-up">
                  <Button size="lg" className="h-11 px-7 text-sm font-semibold">
                    Start for free <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/sign-in">
                  <Button size="lg" variant="secondary" className="h-11 px-7 text-sm font-semibold">
                    Log in
                  </Button>
                </Link>
              </div>
            </div>

            <div className="mx-auto mt-16 grid max-w-5xl gap-4 md:grid-cols-3">
              {features.map((feature) => (
                <div key={feature.title} className="rounded-[12px] border border-border bg-[#22252A] p-5">
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-[10px] bg-primary/10 text-primary ring-1 ring-primary/20">
                    <feature.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mb-1 text-sm font-semibold text-white">{feature.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ImageTabs />

        <section className="py-16">
          <div className="mx-auto max-w-[1600px] px-6">
            <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 rounded-[16px] border border-border bg-[#22252A] px-8 py-10 md:flex-row">
              <div>
                <h2 className="text-2xl font-semibold text-white md:text-3xl">Ready to organize your job hunt?</h2>
                <p className="mt-2 text-muted-foreground">Build your board and start tracking applications in minutes.</p>
              </div>
              <Link href="/sign-up">
                <Button size="lg" className="h-11 px-7 font-semibold">Get started</Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
