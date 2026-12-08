import { guideCategories } from "@/data/financial-guide";
import Image from "next/image";
import Link from "next/link";

export default function GuidesPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">Financial Guides</h1>
        <p className="mt-2 text-gray-400">
          Learn everything you need to know about loans, mortgages and financial
          planning.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {guideCategories.map((category) => (
          <div
            key={category.id}
            className="overflow-hidden rounded-2xl border border-white/10 bg-[#15121F] p-5"
          >
            <div className="relative w-full overflow-hidden rounded-xl">
              <Image
                src={category.image}
                alt={category.title}
                width={3383}
                height={3421}
                className="h-64 w-full object-cover transition-transform duration-500 hover:scale-105 sm:h-72"
              />
            </div>

            <h2 className="mt-4 text-xl font-bold text-white">
              {category.title}
            </h2>

            <p className="mt-2 text-sm text-gray-400">{category.description}</p>

            <ul className="mt-4 space-y-2">
              {category.topics.map((topic) => (
                <li key={topic} className="text-sm text-gray-300">
                  <span className="mr-2 text-purple-400">✓</span>
                  {topic}
                </li>
              ))}
            </ul>

            <Link
              href={`/guides/${category.slug}`}
              className="mt-5 inline-block font-medium text-purple-400 transition hover:text-purple-300"
            >
              Read Guide →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
