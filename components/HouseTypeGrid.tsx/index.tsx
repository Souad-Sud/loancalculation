
import Image from "next/image";
import Link from "next/link";
import {housetype} from "../../data/house-type";

export default function HouseTypeGrid() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-20">
      <div className="mb-12 text-center">
        <span className="text-sm font-semibold uppercase tracking-widest text-pink-400">
          Financial tools
        </span>

        <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">
          Explore your house types
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-neutral-400">
          Everything you need to make smarter financial decisions.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {housetype.map((house) => (
          <Link
            key={house.slug}
            href={`/housetypes/${house.slug}`}
            className="group overflow-hidden rounded-2xl border border-white/10 bg-neutral-900 transition-all duration-300 hover:-translate-y-1 hover:border-pink-400/50"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={house.image}
                alt={house.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="p-5">
              <h3 className="text-lg font-semibold text-white">
                {house.title}
              </h3>

              <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-pink-400">
                Explore house type
                <span className="transition-transform group-hover:translate-x-1">
                  ↗
                </span>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
