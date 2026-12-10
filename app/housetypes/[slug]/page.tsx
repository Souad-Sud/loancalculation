import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { housetype } from "@/data/house-type";

// Generate all house slugs at build time
export function generateStaticParams() {
  return housetype.map((house) => ({
    slug: house.slug,
  }));
}

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

// Page component
export default function HouseTypeDetails({ params }: Props) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-neutral-950 text-white">
          Loading house details...
        </div>
      }
    >
      <HouseTypeContent params={params} />
    </Suspense>
  );
}

// Async content component
async function HouseTypeContent({ params }: Props) {
  const { slug } = await params;

  const house = housetype.find((item) => item.slug === slug);

  if (!house) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-neutral-950 px-6 py-16">
      <article className="mx-auto max-w-5xl">
        <Link
          href="/financial-guide/explore-houses"
          className="mb-8 inline-flex items-center gap-2 text-sm text-pink-400 hover:text-pink-300"
        >
          ← Back to financial guides
        </Link>

        <div className="relative mb-10 aspect-[16/9] overflow-hidden rounded-3xl">
          <Image
            src={house.image}
            alt={house.title}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 1024px"
          />
        </div>

        <div className="mx-auto max-w-3xl">
          <span className="text-sm font-semibold uppercase tracking-widest text-pink-400">
            House inspiration
          </span>

          <h1 className="mt-4 text-3xl font-bold text-white md:text-5xl">
            {house.title}
          </h1>

          <p className="mt-8 whitespace-pre-line text-base leading-8 text-neutral-300 md:text-lg">
            {house.description}
          </p>
        </div>
      </article>
    </main>
  );
}
