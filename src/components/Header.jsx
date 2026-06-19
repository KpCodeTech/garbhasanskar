import { Link, useLocation } from "react-router";

export default function Header({ user, onLogout }) {
  const location = useLocation();
  const currentPath = location.pathname;

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Dashboard", path: "/dashboard" },
    { label: "Journey", path: "/journey" },
    { label: "Library", path: "/library" },
    { label: "Experts", path: "/experts" },
    { label: "Pricing", path: "/pricing" }
  ];

  return (
    <header class="sticky top-0 z-50 backdrop-blur-xl bg-surface/80 shadow-sm shadow-primary/10 border-b border-outline-variant/10">
      <div class="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-4 max-w-container-max mx-auto">
        <Link to="/" class="flex items-center gap-2 group">
          <span class="material-symbols-outlined text-primary text-3xl group-hover:rotate-12 transition-transform" style={{ fontVariationSettings: "'FILL' 1" }}>spa</span>
          <span class="font-headline-md text-headline-md font-bold text-primary">GarbhAI</span>
        </Link>
        
        <nav class="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = currentPath === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                class={`font-label-md text-label-md pb-1 transition-all hover:text-primary ${
                  isActive
                    ? "text-primary border-b-2 border-primary font-semibold"
                    : "text-on-surface-variant hover:border-b-2 hover:border-primary/30"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        
        <div class="flex items-center gap-4">
          <button class="material-symbols-outlined p-2 text-on-surface-variant hover:bg-surface-variant/50 rounded-full transition-all relative">
            notifications
            <span class="absolute top-1 right-1 w-2.5 h-2.5 bg-primary rounded-full ring-2 ring-surface"></span>
          </button>
          
          {user ? (
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full border-2 border-primary-container p-0.5 overflow-hidden">
                <img
                  class="w-full h-full object-cover rounded-full"
                  src={user.avatar || "https://lh3.googleusercontent.com/aida-public/AB6AXuBrMta7Dw9h4JeX1hY6bOELUzJXOsT8NSeCOEHkPp855Fw_CoA7qdFSjUpd-nancjuOL9Fwpt2_RuuQIogJD1RHzdRnDAFQn5MYSRVHZ7mjdPjJOB5-hmsoasKfYBPiRzc8ZIMAHkwxsE0IK10Qc8zBHkqcgpw8hldP2_ikLw7oaDHZBynVmTkiEtpNbgLx2TEGw5tXiO4xnU_-Vv4cfPx6H0TDmYB28IzmI5aypXztAlq6rpYYhq2z3op94nb0PatNGMAA2YO5QukT"}
                  alt={user.name}
                />
              </div>
              <button 
                onClick={onLogout}
                class="hidden sm:block font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/join"
              class="bg-primary text-on-primary font-label-md text-label-md px-6 py-2.5 rounded-full shadow-md hover:scale-[0.98] hover:shadow-lg transition-all active:scale-95 cursor-pointer"
            >
              Get Started
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
