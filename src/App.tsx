import { useState } from "react";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen overflow-x-hidden bg-dark-cream text-brown">
      {/* Navbar */}
      <header className="px-6 py-6 md:px-12">
        <nav className="mx-auto flex max-w-7xl items-center justify-between">
          {/* Logo */}
          <a href="#" className="text-2xl font-black tracking-tight">
            Ruky<span className="text-orange">s</span>cravings
          </a>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-8 md:flex">
            <a
              href="#home"
              className="text-sm font-medium transition-colors hover:text-orange"
            >
              Home
            </a>

            <a
              href="#menu"
              className="text-sm font-medium transition-colors hover:text-orange"
            >
              Menu
            </a>

            <a
              href="#catering"
              className="text-sm font-medium transition-colors hover:text-orange"
            >
              Catering
            </a>

            <a
              href="#about"
              className="text-sm font-medium transition-colors hover:text-orange"
            >
              About
            </a>
          </div>

          {/* Order button */}
          <a
            href="#order"
            className="hidden md:block rounded-full bg-orange px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-105"
          >
            Order Now
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-brown/10 md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <span className="text-xl">{menuOpen ? "×" : "☰"}</span>
          </button>
        </nav>
        {/* Mobile navigation */}
        {menuOpen && (
          <div className="mx-auto mt-4 max-w-7xl rounded-2xl bg-white p-5 shadow-lg md:hidden">
            <div className="flex flex-col gap-4">
              <a
                href="#home"
                onClick={() => setMenuOpen(false)}
                className="font-medium"
              >
                Home
              </a>

              <a
                href="#menu"
                onClick={() => setMenuOpen(false)}
                className="font-medium"
              >
                Menu
              </a>

              <a
                href="#catering"
                onClick={() => setMenuOpen(false)}
                className="font-medium"
              >
                Catering
              </a>

              <a
                href="#about"
                onClick={() => setMenuOpen(false)}
                className="font-medium"
              >
                About
              </a>

              <a
                href="#order"
                onClick={() => setMenuOpen(false)}
                className="rounded-full bg-orange px-6 py-3 text-center font-semibold text-white"
              >
                Order Now
              </a>
            </div>
          </div>
        )}
      </header>
      {/* Hero */}
      <section
        id="home"
        className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2 md:px-12 pb-16 pt-6 md:pb-20 md:pt-10"
      >
        {/* Hero content */}
        <div>
          <span className="mb-5 inline-block rounded-full bg-light-orange/40 px-4 py-2 text-sm font-semibold text-orange">
            Homemade goodness • Made with love
          </span>

          <h1 className="max-w-lg text-4xl font-black leading-[1.05] tracking-tight md:text-6xl">
            Good food for
            <span className="block text-orange">every occasion.</span>
          </h1>

          <p className="mt-5 max-w-md text-base leading-7 text-brown/70 md:text-lg">
            From delicious everyday meals to beautifully catered events,
            Rukyscravings brings comforting Nigerian flavours straight to your
            table.
          </p>

          {/* Hero buttons */}
          <div className="mt-5 flex flex-wrap gap-4">
            <a
              href="#menu"
              className="rounded-full bg-orange px-6 py-3.5 font-semibold text-white transition-transform hover:scale-105"
            >
              Explore Our Menu
            </a>

            <a
              href="#catering"
              className="rounded-full border-2 border-brown px-6 py-3.5 font-semibold transition-colors hover:bg-brown hover:text-cream"
            >
              Book Catering
            </a>
          </div>

          {/* Small trust points */}
          <div className="mt-6 flex flex-wrap md:gap-x-6 gap-x-4 gap-y-3 text-sm font-medium text-brown/70">
            <span>✦ Freshly prepared</span>
            <span>✦ Nigerian flavours</span>
            <span>✦ Event catering</span>
          </div>
        </div>

        {/* Hero image */}
        <div className="relative">
          {/* Decorative background shape */}
          <div className="absolute -right-4 -top-4 h-32 w-32 rounded-full bg-light-orange/50 blur-2xl" />

          <div className="relative overflow-hidden rounded-[2rem]">
            <img
              src="https://chowdeck.com/store/_next/image?q=75&url=https%3A%2F%2Ffiles.chowdeck.com%2Ffit-in%2F1200x675%2Fimages%2F2025%2F2025-10-29%2F15fIRP0lg0Rk53vwn8Gw0.jpeg&w=3840"
              alt="Delicious Nigerian-inspired food"
              className="h-[400px] w-full object-cover md:h-[400px]"
            />
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-white px-5 py-16 md:px-12 md:py-20">
        <div className="mx-auto max-w-7xl">
          {/* Section heading */}
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange">
              What we offer
            </p>

            <h2 className="mt-3 text-3xl font-black leading-tight md:text-5xl">
              Something delicious
              <span className="text-orange"> for every occasion.</span>
            </h2>

            <p className="mt-4 max-w-xl text-base leading-7 text-brown/65">
              Whether you're looking for a satisfying meal or planning something
              special, Rukyscravings has you covered.
            </p>
          </div>

          {/* Service cards */}
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {/* Everyday meals */}
            <article className="group relative min-h-[380px] overflow-hidden rounded-[2rem] bg-dark-brown p-7 text-cream md:p-10">
              {/* Background image */}
              <img
                src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=85"
                alt="Freshly prepared meal"
                className="absolute inset-0 h-full w-full object-cover opacity-40 transition-transform duration-500 group-hover:scale-105"
              />

              {/* Dark overlay */}
              <div className="absolute inset-0 bg-brown/65" />

              {/* Content */}
              <div className="relative flex h-full min-h-[326px] flex-col justify-end">
                <span className="text-sm font-semibold text-light-orange">
                  01
                </span>

                <h3 className="mt-2 text-3xl font-black md:text-4xl">
                  Everyday Meals
                </h3>

                <p className="mt-3 max-w-md text-sm leading-6 text-cream/75 md:text-base">
                  Delicious, freshly prepared meals made for everyday cravings
                  and special moments at home.
                </p>

                <a
                  href="#menu"
                  className="mt-6 w-fit rounded-full bg-cream px-5 py-3 text-sm font-semibold text-brown transition-transform hover:scale-105"
                >
                  Explore Menu →
                </a>
              </div>
            </article>

            {/* Event catering */}
            <article className="group relative min-h-[380px] overflow-hidden rounded-[2rem] bg-dark-cream p-7 text-brown md:p-10">
              {/* Background image */}
              <img
                src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1000&q=85"
                alt="Event catering setup"
                className="absolute inset-0 h-full w-full object-cover opacity-35 transition-transform duration-500 group-hover:scale-105"
              />

              {/* Warm overlay */}
              {/* <div className="absolute inset-0 bg-orange/65" /> */}

              {/* Content */}
              <div className="relative flex h-full min-h-[326px] flex-col justify-end">
                <span className="text-sm font-semibold text-white/70">02</span>

                <h3 className="mt-2 text-3xl font-black md:text-4xl">
                  Event Catering
                </h3>

                <p className="mt-3 max-w-md text-sm leading-6 text-dark-brown/80 md:text-base">
                  Let us take care of the food while you focus on celebrating.
                  Perfect for birthdays, weddings, parties and special events.
                </p>

                <a
                  href="#catering"
                  className="mt-6 w-fit rounded-full bg-orange px-5 py-3 text-sm font-semibold text-white transition-transform hover:scale-105"
                >
                  Plan Your Event →
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Popular Dishes */}
      <section id="menu" className="bg-cream px-6 py-20 md:px-12 md:py-24">
        <div className="mx-auto max-w-7xl">
          {/* Section heading */}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange">
                Popular dishes
              </p>

              <h2 className="mt-3 text-4xl font-black leading-tight tracking-tight md:text-5xl">
                Favourites worth
                <span className="text-orange"> craving.</span>
              </h2>
            </div>

            <a
              href="#menu"
              className="text-sm font-bold text-orange transition-colors hover:text-brown"
            >
              View Full Menu →
            </a>
          </div>

          {/* Dish grid */}
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {/* Dish 1 */}
            <article>
              <div className="overflow-hidden rounded-[1.75rem]">
                <img
                  src="https://chowdeck.com/store/_next/image?q=75&url=https%3A%2F%2Ffiles.chowdeck.com%2Ffit-in%2F1200x675%2Fimages%2F2026%2F2026-04-09%2FkUDeCiFaKT8EtMqTS3nbl.jpeg&w=3840"
                  alt="Jollof rice with chicken"
                  className="h-[300px] w-full object-cover transition-transform duration-500 hover:scale-105 sm:h-[340px] md:h-[360px]"
                />
              </div>

              <div className="mt-4">
                <h3 className="text-xl font-black">Jollof Rice</h3>

                <p className="mt-1 text-sm text-brown/60">
                  Rich, smoky and full of flavour.
                </p>
              </div>
            </article>

            {/* Dish 2 */}
            <article>
              <div className="overflow-hidden rounded-[1.75rem]">
                <img
                  src="https://files.chowdeck.com/fit-in/1200x675/images/2025/2025-10-29/15fIRP0lg0Rk53vwn8Gw0.jpeg"
                  alt="Fried rice with chicken"
                  className="h-[300px] w-full object-cover transition-transform duration-500 hover:scale-105 sm:h-[340px] md:h-[360px]"
                />
              </div>

              <div className="mt-4">
                <h3 className="text-xl font-black">Spaghetti & Chicken</h3>

                <p className="mt-1 text-sm leading-6 text-brown/70">
                  Deliciously seasoned spaghetti served with tender chicken,
                  made fresh and packed with flavour.
                </p>
              </div>
            </article>

            {/* Dish 3 */}
            <article>
              <div className="overflow-hidden rounded-[1.75rem]">
                <img
                  src="https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=900&q=85"
                  alt="Nigerian food with protein"
                  className="h-[300px] w-full object-cover transition-transform duration-500 hover:scale-105 sm:h-[340px] md:h-[360px]"
                />
              </div>

              <div className="mt-4">
                <h3 className="text-xl font-black">Signature Meals</h3>

                <p className="mt-1 text-sm text-brown/60">
                  Comforting dishes made with love.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section
        id="catering"
        className="bg-dark-cream px-6 py-20 md:px-12 md:py-24"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Catering image */}
          <div className="overflow-hidden rounded-[2rem]">
            <img
              src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=85"
              alt="Beautifully prepared catering for an event"
              className="h-[320px] w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-[360px] md:h-[380px] lg:h-[420px]"
            />
          </div>

          {/* Catering content */}
          <div className="max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange">
              Event Catering
            </p>

            <h2 className="mt-4 text-4xl font-black leading-[1.05] tracking-tight md:text-5xl">
              Good food makes
              <span className="block text-orange">
                every celebration better.
              </span>
            </h2>

            <p className="mt-6 text-base leading-7 text-brown/70 md:text-lg">
              Planning a birthday, wedding, corporate event or special
              gathering? Let Rukyscravings take care of the food while you focus
              on making memories.
            </p>

            <p className="mt-4 text-base leading-7 text-brown/70 md:text-lg">
              We prepare delicious meals for events of all sizes, with menus
              tailored to suit your occasion and guests.
            </p>

            <a
              href="#order"
              className="mt-8 inline-block rounded-full bg-orange px-7 py-3.5 font-semibold text-white transition-transform hover:scale-105"
            >
              Book Catering
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-cream px-6 py-20 md:px-12 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Left side - Why Rukyscravings */}
            <div className="lg:border-r lg:border-brown/15 lg:pr-16">
              <h2 className="text-3xl font-black leading-tight tracking-tight md:text-4xl">
                Why Rukyscravings?
              </h2>

              {/* Value tags */}
              <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 lg:grid-cols-4">
                <div>
                  <p className="text-sm font-black text-brown/80">
                    Freshly Prepared Meals
                  </p>
                </div>

                <div>
                  <p className="text-sm font-black text-brown/80">
                    Nigerian-Inspired Flavors
                  </p>
                </div>

                <div>
                  <p className="text-sm font-black text-brown/80">
                    Events of Different Sizes
                  </p>
                </div>

                <div>
                  <p className="text-sm font-black text-brown/80">
                    Reliable Service
                  </p>
                </div>
              </div>
            </div>
            {/* Right side - About Ruky + image */}
            {/* Right side - About Ruky + image */}
            <div className="flex flex-col gap-8 lg:grid lg:grid-cols-[1fr_auto] lg:items-start">
              {/* About image */}
              <div className="order-1 lg:order-2 lg:max-w-[240px]">
                <div className="overflow-hidden rounded-[2rem]">
                  <img
                    src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=85"
                    alt="Rukyscravings food being prepared"
                    className="h-[280px] w-full object-cover transition-transform duration-700 hover:scale-105 lg:h-[320px]"
                  />
                </div>
              </div>

              {/* About text */}
              <div className="order-2 lg:order-1">
                <h2 className="text-3xl font-black leading-tight tracking-tight md:text-4xl">
                  About Ruky
                </h2>

                <p className="mt-1 max-w-md text-sm leading-6 text-brown/70 md:text-base">
                  Hi, I'm Ruky! I started Rukyscravings with a passion for good
                  food and a love for people. Every dish is made with care,
                  because every meal deserves nothing but the best.
                </p>

                <a
                  href="#about"
                  className="mt-7 inline-block rounded-full bg-orange px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-105"
                >
                  Learn More
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Footer */}
      <footer className="bg-dark-brown px-6 py-14 text-cream md:px-12 md:py-16">
        <div className="mx-auto max-w-7xl">
          {/* Main footer content */}
          <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr_1fr]">
            {/* Brand */}
            <div className="max-w-sm">
              <a href="#home" className="text-2xl font-black tracking-tight">
                Ruky<span className="text-orange">s</span>cravings
              </a>

              <p className="mt-4 text-sm leading-6 text-cream/65">
                Delicious everyday meals and beautifully catered events, made
                with care and served with love.
              </p>

              <a
                href="#order"
                className="mt-6 inline-block rounded-full bg-orange px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-105"
              >
                Order Now
              </a>
            </div>

            {/* Quick links */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-light-orange">
                Explore
              </h3>

              <div className="mt-5 flex gap-3 text-sm text-cream/70">
                <a href="#home" className="transition-colors hover:text-orange">
                  Home
                </a>

                <a href="#menu" className="transition-colors hover:text-orange">
                  Menu
                </a>

                <a
                  href="#catering"
                  className="transition-colors hover:text-orange"
                >
                  Catering
                </a>

                <a
                  href="#about"
                  className="transition-colors hover:text-orange"
                >
                  About
                </a>
              </div>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-light-orange">
                Get in touch
              </h3>

              <div className="mt-5 flex flex-col gap-3 text-sm text-cream/70">
                <a
                  href="tel:+2340000000000"
                  className="transition-colors hover:text-orange"
                >
                  +234 000 000 0000
                </a>

                <a
                  href="mailto:hello@rukyscravings.com"
                  className="transition-colors hover:text-orange"
                >
                  hello@rukyscravings.com
                </a>

                <a
                  href="#order"
                  className="transition-colors hover:text-orange"
                >
                  Place an Order →
                </a>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="my-10 h-px bg-cream/10" />

          {/* Bottom footer */}
          <div className="flex flex-col gap-4 text-sm text-cream/50 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} Rukyscravings. All rights reserved.
            </p>

            <div className="flex gap-5">
              <a
                href="https://www.instagram.com/rukyscravings"
                className="transition-colors hover:text-orange"
              >
                Instagram
              </a>

              <a href="#" className="transition-colors hover:text-orange">
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}

export default App;
