import { Link } from "react-router-dom";

const CateringPromo = () => {
  return (
    <section className="mx-auto max-w-[1400px] px-4 py-8 md:px-6 md:py-10">
      <div className="rounded-[2rem] bg-gold px-6 py-10 sm:px-10 md:px-14 md:py-12">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-dark-brown">
            Catering
          </p>

          <h2 className="mt-3 text-3xl font-black leading-tight tracking-tight text-dark-brown md:text-4xl lg:text-5xl">
            Planning an event?
          </h2>

          <p className="mt-4 max-w-xl text-base leading-7 text-dark-brown/70 md:text-lg">
            Trays, buffets, and decor are quoted per event. Tell us the details
            and we reply with a price.
          </p>

          <Link
            to="/catering"
            className="mt-7 inline-block rounded-full bg-dark-brown px-6 py-3.5 text-sm font-semibold text-cream transition-transform hover:scale-[1.02]"
          >
            Book Catering
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CateringPromo;
