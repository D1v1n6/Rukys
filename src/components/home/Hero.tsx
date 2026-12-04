import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="mx-auto max-w-[1400px] px-4 py-5 md:px-6 md:py-0">
      <div
        className="relative min-h-[440px] overflow-hidden rounded-[2rem] bg-dark-brown bg-cover bg-right bg-no-repeat md:min-h-[460px]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=85')",
        }}
      >
        {/* Mobile overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-dark-brown/90 via-dark-brown/70 to-dark-brown/50 md:hidden" />

        {/* Desktop overlay */}
        <div className="absolute inset-0 hidden bg-gradient-to-r from-dark-brown via-dark-brown/85 to-dark-brown/20 md:block" />
        {/* Hero content */}
        <div className="relative z-10 flex max-w-full flex-col justify-center px-6 py-10 sm:px-10 md:px-14 md:py-12 lg:px-16">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-gold">
            Made with love
          </p>

          <h1 className="max-w-xl text-5xl font-black leading-[0.95] tracking-tight text-cream md:text-6xl lg:text-7xl">
            Good food,
            <span className="block text-orange">made for you.</span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-7 text-cream/70 md:text-lg">
            Delicious everyday meals and beautifully catered experiences, made
            with care and served with love.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/menu"
              className="rounded-full bg-orange px-6 py-3.5 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
            >
              Explore Menu
            </Link>

            <Link
              to="/catering"
              className="rounded-full border border-cream/40 px-6 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-cream hover:text-dark-brown"
            >
              Book Catering
            </Link>
          </div>
        </div>

        {/* Hero image */}
        {/* <div className="relative min-h-[360px] md:min-h-full">
          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=85"
            alt="Freshly prepared meal"
            className="absolute inset-0 h-full w-full object-cover opacity-40 transition-transform duration-500 group-hover:scale-105"
          />
        </div> */}
      </div>
    </section>
  );
};

export default Hero;
