const Navbar = () => {
  return (
    <nav className="fixed top-2 left-0 w-full z-100">
      <div className="bg-foreground mx-auto w-[98%] px-10 h-16 flex items-center justify-between backdrop-blur-md rounded-lg">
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
            ),
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
