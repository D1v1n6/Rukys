import { Link } from "react-router-dom";

const FeaturedMeals = () => {
  return (
    <section className="mx-auto max-w-[1400px] px-4 py-5 md:px-6 md:py-7">
      {/* Section heading */}
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black tracking-tight text-dark-brown md:text-4xl">
            Featured meals
          </h2>
        </div>

        <Link
          to="/menu"
          className="hidden text-sm font-semibold text-brown transition-colors hover:text-orange sm:block"
        >
          View full menu →
        </Link>
      </div>

      {/* Mobile meal cards */}
      <div className="space-y-4 md:hidden">
        {[
          {
            name: "Jollof Rice and Chicken",
            description: "Smoky party-style jollof.",
            price: "₦6,000",
            color: "bg-placeholder-jollof",
          },
          {
            name: "Fried Rice and Chicken",
            description: "A classic favourite.",
            price: "₦5,500",
            color: "bg-placeholder-fried-rice",
          },
          {
            name: "White Rice and Stew",
            description: "Simple and satisfying.",
            price: "₦3,500",
            color: "bg-placeholder-rice-stew",
          },
        ].map((meal) => (
          <div
            key={meal.name}
            className="flex min-h-[190px] overflow-hidden rounded-[1.75rem] border border-border bg-white"
          >
            {/* Image / placeholder */}
            <div className={`relative w-[32%] shrink-0 ${meal.color}`}>
              <span className="absolute bottom-4 left-4 rounded-xl bg-white px-4 py-2 text-sm font-medium text-dark-brown">
                Photo
              </span>
            </div>

            {/* Meal information */}
            <div className="flex min-w-0 flex-1 flex-col justify-between p-5">
              <div>
                <h3 className="text-xl font-black leading-tight text-dark-brown">
                  {meal.name}
                </h3>

                <p className="mt-3 text-base leading-6 text-brown">
                  {meal.description}
                </p>
              </div>

              {/* Price + action */}
              <div className="mt-5 flex items-center justify-between gap-3">
                <p className="text-xl font-black text-dark-brown">
                  {meal.price}
                </p>

                <button
                  type="button"
                  className="shrink-0 rounded-full bg-dark-brown px-5 py-3 text-sm font-semibold text-cream transition-transform hover:scale-[1.02]"
                >
                  Choose
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop meal cards */}
      <div className="hidden gap-5 sm:grid sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            name: "Jollof Rice",
            description: "Smoky, flavourful Nigerian jollof rice made fresh.",
            price: "₦3,500",
            color: "bg-placeholder-jollof",
          },
          {
            name: "Spaghetti & Chicken",
            description:
              "Richly seasoned spaghetti served with tender chicken.",
            price: "₦4,000",
            color: "bg-placeholder-fried-rice",
          },
          {
            name: "Fried Rice",
            description: "Colourful, savoury fried rice packed with flavour.",
            price: "₦3,500",
            color: "bg-placeholder-rice-stew",
          },
          {
            name: "Signature Meal",
            description:
              "One of Ruky's special combinations made for a satisfying meal.",
            price: "₦4,500",
            color: "bg-placeholder-meat",
          },
        ].map((meal) => (
          <div
            key={meal.name}
            className="group overflow-hidden rounded-2xl border border-border bg-white"
          >
            {/* Image / placeholder */}
            <div className={`h-56 ${meal.color}`}>
              <div className="flex h-full items-end p-4">
                <span className="rounded-xl bg-white px-4 py-2 text-sm font-medium text-dark-brown">
                  Photo
                </span>
              </div>
            </div>

            {/* Meal information */}
            <div className="p-5">
              <h3 className="text-lg font-black text-dark-brown">
                {meal.name}
              </h3>

              <p className="mt-2 text-sm leading-6 text-brown">
                {meal.description}
              </p>

              <div className="mt-5 flex items-center justify-between">
                <p className="text-lg font-black text-dark-brown">
                  {meal.price}
                </p>

                <button
                  type="button"
                  className="rounded-full bg-dark-brown px-4 py-2.5 text-sm font-semibold text-cream transition-transform hover:scale-[1.02]"
                >
                  Choose
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile menu link */}
      <Link
        to="/menu"
        className="mt-6 block text-center text-sm font-semibold text-brown sm:hidden"
      >
        View full menu →
      </Link>
    </section>
  );
};

export default FeaturedMeals;
