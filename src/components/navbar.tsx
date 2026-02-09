import { Link } from "react-router-dom";

const navItems: { label: string; path: string }[] = [
  { label: "Events", path: "/events" },
  { label: "Registrations", path: "/register" },
  { label: "Sponsors", path: "/sponsors" },
  { label: "Team", path: "/team" },
  { label: "Rulebook", path: "/rulebook" },
];

const Navbar = () => {
  return (
    <nav className="fixed top-2 left-0 w-full z-100">
      <div className="bg-foreground mx-auto w-[98%] px-10 h-16 flex items-center justify-between backdrop-blur-md rounded-lg">
        <Link to="/" className="text-xl font-bold tracking-widest text-white">
          KAALRAV
        </Link>

        <ul className="flex gap-8 text-sm tracking-wide text-white">
          {navItems.map(({ label, path }) => (
            <li key={label}>
              <Link
                to={path}
                className="cursor-pointer hover:text-yellow-400 transition-colors"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
