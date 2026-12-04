import { NavLink } from "react-router-dom";

function BottomMobileNav() {
  const navItems = [
    { label: "Home", path: "/" },
    { label: "Menu", path: "/menu" },
    { label: "Catering", path: "/catering" },
    { label: "Orders", path: "/orders" },
    { label: "Cart", path: "/cart" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-cream md:hidden">
      <div className="mx-auto flex max-w-md items-center justify-around px-2 py-3">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex flex-1 flex-col items-center gap-1 text-xs font-medium transition-colors ${
                isActive ? "text-orange" : "text-brown hover:text-orange"
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

export default BottomMobileNav;
