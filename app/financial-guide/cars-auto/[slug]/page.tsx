
import { carGuides } from "@/data/cars-guide";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return Object.keys(carGuides).map((slug) => ({
    slug,
  }));
}

async function CarGuideContent({ params }: Props) {
  const { slug } = await params;
  const guide = carGuides[slug];

  if (!guide) {
    notFound();
  }

  return (
    <main className="min-h-screen text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

        {/* Breadcrumb */}
        <div className="mb-10">
          <Link
            href="/financial-guide/cars-auto"
            className="text-sm text-gray-400 transition hover:text-cyan-400"
          >
            Cars & Auto
          </Link>
          <span className="mx-3 text-gray-600">/</span>
          <span className="text-sm text-cyan-400">
            {guide.title.split(":")[0]}
          </span>
        </div>

        {/* Hero Section */}
        <section className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="inline-flex rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-400">
              Cars & Auto Financing
            </span>

            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              {guide.title}
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-gray-400">
              {guide.description}
            </p>

            <Link
              href={guide.calculatorLink}
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-6 py-3.5 font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              Calculate Your Car Payments
              <span>→</span>
            </Link>
          </div>

          <div className="relative h-72 overflow-hidden rounded-3xl border border-white/10 sm:h-96">
            <Image
              src={guide.image}
              alt={guide.title}
              fill
              priority
              className="object-cover transition duration-700 hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#0b1120]/50 to-transparent" />
          </div>
        </section>

        {/* Overview */}
        <section className="mt-24 max-w-4xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
            Vehicle Overview
          </p>

          <h2 className="text-3xl font-bold">
            Understanding {guide.title.split(":")[0]}
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-400">
            {guide.overview}
          </p>
        </section>

        {/* Features */}
        <section className="mt-24">
          <div className="mb-10">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
              What to Look For
            </p>

            <h2 className="text-3xl font-bold">
              Key Features to Consider
            </h2>

            <p className="mt-3 text-gray-400">
              Important features to evaluate before choosing your vehicle.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {guide.features.map((feature, index) => (
              <div
                key={feature}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-cyan-500/40 hover:bg-white/[0.06]"
              >
                <span className="text-sm font-semibold text-cyan-400">
                  0{index + 1}
                </span>

                <h3 className="mt-5 text-lg font-semibold text-white">
                  {feature}
                </h3>
              </div>
            ))}
          </div>
        </section>

        {/* Costs */}
        <section className="mt-24">
          <div className="mb-10">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
              Financial Planning
            </p>

            <h2 className="text-3xl font-bold">
              Costs of Owning This Vehicle
            </h2>

            <p className="mt-3 text-gray-400">
              Consider these expenses when planning your vehicle purchase.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {guide.costs.map((cost) => (
              <div
                key={cost}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#111c2e] p-5 transition hover:border-cyan-500/30"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cyan-500/10 text-cyan-400">
                  ✓
                </span>

                <p className="font-medium text-gray-200">{cost}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Financing */}
        <section className="mt-24 overflow-hidden rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-[#13283a] to-[#101827] p-7 sm:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
            Smart Financing
          </p>

          <h2 className="mt-4 text-3xl font-bold">
            Financing Your Vehicle
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-gray-400">
            Understanding your financing options can help you plan your
            purchase and choose a loan that fits your budget.
          </p>

          <div className="mt-9 grid gap-5 sm:grid-cols-2">
            {guide.financing.map((item) => (
              <div key={item} className="flex items-start gap-3">
                <span className="text-cyan-400">✓</span>
                <p className="text-gray-200">{item}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 border-t border-white/10 pt-8">
            <h3 className="text-xl font-semibold">
              Ready to plan your car purchase?
            </h3>

            <p className="mt-2 text-gray-400">
              Estimate your monthly payments and explore your financing budget.
            </p>

            <Link
              href={guide.calculatorLink}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-6 py-3.5 font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              Open Car Loan Calculator →
            </Link>
          </div>
        </section>

        {/* Back Link */}
        <div className="mt-14 border-t border-white/10 pt-8">
          <Link
            href="/financial-guide/cars-auto"
            className="text-gray-400 transition hover:text-cyan-400"
          >
            ← Back to Car Categories
          </Link>
        </div>
      </div>
    </main>
  );
}

export default function CarGuidePage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen px-4 py-12 text-white">
          <div className="mx-auto max-w-7xl">
            <p className="text-center text-gray-400">
              Loading car guide...
            </p>
          </div>
        </main>
      }
    >
      <CarGuideContent params={params} />
    </Suspense>
  );
}
