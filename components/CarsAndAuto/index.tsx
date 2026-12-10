import { carCategories } from "@/data/car-categoties";
import Image from "next/image";
import Link from "next/link";

const CarsAndAuto = () => {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      {/* Your existing content */}
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold  sm:text-4xl">
          Explore Cars & Auto Financing
        </h1>

        <p className="mx-auto mt-4 max-w-2xl ">
          Buying a car is a major financial decision. Explore our guides to
          understand how auto loans work, compare financing options, and plan
          your monthly payments.
        </p>
      </div>

      {/* Car Categories */}
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-bold text-gray-400">
          Explore Car Categories
        </h2>

        <p className="mt-2 text-gray-300 mb-20">
          Find the right vehicle for your lifestyle and budget.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {carCategories.map((car) => (
          <Link
            key={car.title}
            href={car.href}
            className="group overflow-hidden rounded-2xl border    shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="relative h-56 w-full">
              <Image
                src={car.image}
                alt={car.title}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
              />
            </div>

            <div className="p-5">
              <h3 className="text-xl font-semibold text-gray-500">
                {car.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-600">
                {car.description}
              </p>

              <span className="mt-4 inline-block font-medium text-pink-600">
                Explore →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CarsAndAuto;
