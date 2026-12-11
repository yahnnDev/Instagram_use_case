import Avatar from "./Avatar";

import {
  RiHome4Fill,
  RiSearchLine,
  RiVideoLine,
  RiSendPlaneLine,
} from "react-icons/ri";

export default function MobileNavigation({ loggedUser }) {
  return (
    <nav
      aria-label="Navegação inferior"
      className="fixed bottom-0 left-0 z-40 flex h-16 w-full items-center justify-around border-t border-zinc-200 bg-white md:hidden"
    >
      <button
        type="button"
        aria-label="Página inicial"
        className="flex h-12 w-12 items-center justify-center"
      >
        <RiHome4Fill size={24} />
      </button>
      <button
        type="button"
        aria-label="Pesquisar"
        className="flex h-12 w-12 items-center justify-center"
      >
        <RiSearchLine size={24} />
      </button>
      <button
        type="button"
        aria-label="Reels"
        className="flex h-12 w-12 items-center justify-center"
      >
        <RiVideoLine size={24} />
      </button>
      <button
        type="button"
        aria-label="Mensagens"
        className="flex h-12 w-12 items-center justify-center"
      >
        <RiSendPlaneLine size={24} />
      </button>
      <button
        type="button"
        aria-label={`Perfil de ${loggedUser.name}`}
        className="flex h-12 w-12 items-center justify-center"
      >
        {/* carrega a imagem do usuário que fez o post */}
        <Avatar src={loggedUser.avatar} alt="" size="sm" />
      </button>
    </nav>
  );
}
