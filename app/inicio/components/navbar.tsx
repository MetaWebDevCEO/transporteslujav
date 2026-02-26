import Link from "next/link";
import { ReactNode } from "react";

export default function Navbar() {
  return (
    <nav className="fixed top-14 left-0 right-0 z-40 flex items-center justify-center px-4 py-4 pointer-events-none">
      <div className="w-full max-w-7xl mx-auto flex items-center justify-between pointer-events-auto">
        {/* Logo */}
        <Link
          href="/"
          className="text-xl font-bold tracking-tight text-black dark:text-white hover:opacity-80 transition-opacity"
        >
          LUJAVMX
        </Link>

        {/* Menú Central (Cápsula Flotante) */}
        <div className="hidden md:flex items-center gap-1 bg-white/70 dark:bg-zinc-900/70 backdrop-blur-xl px-2 py-1 rounded-full border border-white/20 dark:border-white/5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] ring-1 ring-black/5 dark:ring-white/10 h-[42px]">
          <NavLink href="/inicio">Inicio</NavLink>
          
          {/* Dropdown Servicios */}
          <div className="relative group">
            <button className="px-4 py-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors flex items-center gap-1 rounded-full hover:bg-black/5 dark:hover:bg-white/10 h-full">
              Servicios
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-3 h-3 opacity-50 group-hover:rotate-180 transition-transform duration-200"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m19.5 8.25-7.5 7.5-7.5-7.5"
                />
              </svg>
            </button>
            
            <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-56 bg-white dark:bg-zinc-900 rounded-xl shadow-xl border border-black/5 dark:border-white/10 overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top scale-95 group-hover:scale-100">
              <div className="p-1 flex flex-col gap-0.5">
                <DropdownItem href="#">Carga General</DropdownItem>
                <DropdownItem href="#">Carga Especializada</DropdownItem>
                <DropdownItem href="#">Carga Contenerizada</DropdownItem>
                <DropdownItem href="#">Marítimo</DropdownItem>
              </div>
            </div>
          </div>

          <NavLink href="#">Galeria</NavLink>
          
          {/* Dropdown Nosotros */}
          <div className="relative group">
            <button className="px-4 py-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors flex items-center gap-1 rounded-full hover:bg-black/5 dark:hover:bg-white/10 h-full">
              Nosotros
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-3 h-3 opacity-50 group-hover:rotate-180 transition-transform duration-200"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m19.5 8.25-7.5 7.5-7.5-7.5"
                />
              </svg>
            </button>
            
            <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-56 bg-white dark:bg-zinc-900 rounded-xl shadow-xl border border-black/5 dark:border-white/10 overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top scale-95 group-hover:scale-100">
              <div className="p-1 flex flex-col gap-0.5">
                <DropdownItem href="#">Historia</DropdownItem>
                <DropdownItem href="#">Trabajos</DropdownItem>
                <DropdownItem href="#">Puertos</DropdownItem>
              </div>
            </div>
          </div>
        </div>

        {/* Botón Derecha */}
        <div className="flex items-center gap-4">
          <Link
            href="#"
            className="hidden md:flex items-center gap-2 bg-red-600 text-white px-6 rounded-full text-sm font-medium transition-all duration-300 hover:bg-black hover:text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 h-[42px]"
          >
           Contactanos
          </Link>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2 text-zinc-800 dark:text-zinc-200 bg-white/80 dark:bg-black/80 backdrop-blur-md rounded-full border border-black/5 dark:border-white/10 shadow-sm hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}

function NavLink({
  href,
  children,
  hasDropdown,
}: {
  href: string;
  children: ReactNode;
  hasDropdown?: boolean;
}) {
  return (
    <Link
      href={href}
      className="px-4 py-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors flex items-center gap-1 rounded-full hover:bg-black/5 dark:hover:bg-white/10 h-full"
    >
      {children}
      {hasDropdown && (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="w-3 h-3 opacity-50"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m19.5 8.25-7.5 7.5-7.5-7.5"
          />
        </svg>
      )}
    </Link>
  );
}

function DropdownItem({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="block px-4 py-2.5 text-sm text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/5 rounded-lg transition-colors"
    >
      {children}
    </Link>
  );
}
