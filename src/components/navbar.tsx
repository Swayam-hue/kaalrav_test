import { Link } from "react-router-dom";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Events", path: "/events" },
  { label: "Sponsors", path: "/sponsors" },
  { label: "Team", path: "/team" },
  { label: "Register", path: "/register" },
];

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-10 h-[72px] flex items-center justify-between">

        <h1 className="text-xl font-bold tracking-widest text-white">
          KAALRAV
        </h1>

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
