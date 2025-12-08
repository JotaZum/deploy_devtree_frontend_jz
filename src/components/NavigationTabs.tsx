import { Link, useLocation, useNavigate } from "react-router-dom";
import { BookMarked, User, BarChart3 } from "lucide-react";

const tabs = [
  { name: "Links", href: "/admin", icon: BookMarked },
  { name: "Mi Perfil", href: "/admin/profile", icon: User },
  { name: "Visitas", href: "/admin/visitas", icon: BarChart3 },
];

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(" ");
}

export default function NavigationTabs() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    navigate(e.target.value);
  };

  return (
    <div className="mb-5">
      {/* Mobile Dropdown */}
      <div className="sm:hidden">
        <label htmlFor="tabs" className="sr-only">
          Select a tab
        </label>
        <select
          id="tabs"
          name="tabs"
          className="block w-full rounded-lg border-gray-300 shadow-sm 
                     focus:border-blue-600 focus:ring-blue-600"
          onChange={handleChange}
        >
          {tabs.map((tab) => (
            <option key={tab.name} value={tab.href}>
              {tab.name}
            </option>
          ))}
        </select>
      </div>

      {/* Desktop Tabs */}
      <div className="hidden sm:block">
        <div className="border-b border-gray-700/40">
          <nav className="flex space-x-8" aria-label="Tabs">
            {tabs.map((tab) => {
              const active = location.pathname === tab.href;
              const Icon = tab.icon;

              return (
                <Link
                  key={tab.name}
                  to={tab.href}
                  className={classNames(
                    active
                      ? "text-blue-500 border-blue-500"
                      : "text-gray-400 hover:text-gray-200 border-transparent",
                    "group inline-flex items-center border-b-2 py-3 px-1 text-lg transition-all"
                  )}
                >
                  <Icon
                    className={classNames(
                      active
                        ? "text-blue-500"
                        : "text-gray-400 group-hover:text-gray-200",
                      "mr-2 h-6 w-6 transition-colors duration-200"
                    )}
                  />
                  <span>{tab.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );
}
