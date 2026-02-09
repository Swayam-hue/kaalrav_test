const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-10 h-[72px] flex items-center justify-between">

        <h1 className="text-xl font-bold tracking-widest text-white">
          KAALRAV
        </h1>

        <ul className="flex gap-8 text-sm tracking-wide text-white">
          {["Events", "Registrations", "Sponsors", "Team", "Rulebook"].map(
            (item) => (
              <li
                key={item}
                className="cursor-pointer hover:text-yellow-400 transition-colors"
              >
                {item}
              </li>
            )
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
