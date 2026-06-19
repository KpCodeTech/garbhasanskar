import { Link, useLocation } from "react-router";

export default function MobileNav() {
  const location = useLocation();
  const currentPath = location.pathname;

  const items = [
    { label: "Home", path: "/", icon: "home" },
    { label: "Journey", path: "/journey", icon: "spa" },
    { label: "Library", path: "/library", icon: "auto_stories" },
    { label: "Experts", path: "/experts", icon: "medical_services" }
  ];

  return (
    <nav class="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-3 md:hidden backdrop-blur-xl bg-surface/80 border-t border-outline-variant/20 rounded-t-2xl shadow-[0_-10px_30px_rgba(248,165,194,0.1)]">
      {items.map((item) => {
        const isActive = currentPath === item.path;
        return (
          <Link
            key={item.path}
            to={item.path}
            class={`flex flex-col items-center justify-center px-4 py-1.5 rounded-2xl transition-all duration-300 ${
              isActive
                ? "bg-primary-container text-on-primary-container scale-95 shadow-inner"
                : "text-on-surface-variant hover:bg-surface-variant/50"
            }`}
          >
            <span 
              class="material-symbols-outlined" 
              style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
            >
              {item.icon}
            </span>
            <span class="font-label-md text-[10px] mt-1">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
