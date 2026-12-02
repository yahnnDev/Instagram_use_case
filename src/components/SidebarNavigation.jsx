import { useState } from "react";

// Renderiza um botão do menu.
// isActive e onClick são opcionais: "Criar" e "Mais" não representam páginas.
function MenuItem({ item, isActive = false, onClick }) {
  return (
    <button
      type="button"
      aria-label={item.label}
      aria-pressed={isActive}
      onClick={onClick}
      className={`flex h-12 w-full shrink-0 cursor-pointer items-center rounded-lg px-3 text-left transition-colors hover:bg-zinc-100 ${
        isActive ? "bg-zinc-100 font-bold" : "font-normal"
      }`}
    >
      <span
        className={`flex w-10 shrink-0 items-center justify-center ${
          isActive ? "text-black" : "text-slate-900"
        }`}
      >
        {isActive && item.activeIcon ? item.activeIcon : item.icon}
      </span>

      <span className="ml-3 whitespace-nowrap opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
        {item.label}
      </span>
    </button>
  );
}

export default function SidebarNavigation({
  brandIcon,
  items,
  createItem,
  moreItem,
}) {
  // Começa com "Página inicial" selecionada.
  const [activeItem, setActiveItem] = useState("home");

  return (
    <nav
      aria-label="Navegação principal"
      className="group sticky top-0 flex h-screen w-[72px] flex-col overflow-x-hidden bg-white py-6 transition-[width] duration-200 hover:w-[240px] focus-within:w-[240px] max-md:hidden"
    >
      <a
        href="/"
        aria-label="Instagram - página inicial"
        className="mb-28 flex h-12 shrink-0 items-center px-3"
      >
        <span className="flex w-10 shrink-0 items-center justify-center">
          {brandIcon}
        </span>
      </a>

      <div className="flex flex-col gap-3">
        {items.map((item) => (
          <MenuItem
            key={item.id}
            item={item}
            isActive={activeItem === item.id}
            onClick={() => setActiveItem(item.id)}
          />
        ))}
      </div>

      <div className="mt-14">
        <MenuItem item={createItem} />
      </div>

      <div className="mt-auto">
        <MenuItem item={moreItem} />
      </div>
    </nav>
  );
}
