const ServiceHighlights = () => {
  return (
    <section className=" hidden md:block mx-auto max-w-[1400px] px-4 py-5 md:px-6 md:py-7">
      <div className="grid divide-y divide-border border-y border-border md:grid-cols-3 md:divide-x md:divide-y-0">
        <div className="px-4 py-4 md:px-7 md:py-5">
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-orange">
            Everyday Meals
          </p>
          <p className="mt-2 text-sm leading-6 text-brown/70">
            Comforting meals prepared fresh and ready for your everyday
            cravings.
          </p>
        </div>

        <div className="px-4 py-4 md:px-7 md:py-5">
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-orange">
            Event Catering
          </p>
          <p className="mt-2 text-sm leading-6 text-brown/70">
            Thoughtfully prepared food for celebrations, gatherings and special
            occasions.
          </p>
        </div>

        <div className="px-4 py-4 md:px-7 md:py-5">
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-orange">
            Made With Care
          </p>
          <p className="mt-2 text-sm leading-6 text-brown/70">
            Nigerian-inspired flavours made with quality ingredients and plenty
            of love.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ServiceHighlights;
