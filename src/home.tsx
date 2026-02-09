const Home = () => {
  return (
    <section className="min-h-screen bg-[#0b0b0b] text-white px-10 pt-32">

      {/* HERO */}
      <div className="text-center mt-24">
        <h1 className="text-[84px] font-extrabold tracking-[0.35em]">
          KAALRAV
        </h1>

        <p className="mt-4 text-lg opacity-80">
          A Symphony of Asian Cultures
        </p>
      </div>

      {/* ABOUT */}
      <div className="mt-40 max-w-xl">
        <h2 className="text-3xl font-semibold mb-4 text-yellow-400">
          ABOUT KAALRAV
        </h2>

        <p className="text-sm leading-7 opacity-90">
          Kaalrav is the annual cultural fest celebrating the diversity of Asian
          traditions. It brings together music, dance, art, and heritage on one
          grand stage.
        </p>
      </div>

    </section>
  );
};

export default Home;
