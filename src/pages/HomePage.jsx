// #region IMPORTS
import { useState } from "react";
// import dos icones da sidebar
import { FiInstagram, FiPlusSquare, FiMenu } from "react-icons/fi";
import {
  RiHome4Line,
  RiVideoLine,
  RiSendPlaneLine,
  RiSearchLine,
  RiHeartLine,
  RiUserLine,
  RiHome4Fill,
  RiVideoFill,
  RiSendPlaneFill,
  RiSearchFill,
  RiHeartFill,
  RiUserFill,
} from "react-icons/ri";
// importação do componente da sidebar
import SidebarNavigation from "../components/SidebarNavigation";
// importação dos dados e do componente dos stories
import { stories } from "../data/stories";
import StoriesBar from "../components/StoriesBar";
// importação dos dados e do componente de posts
import { posts } from "../data/posts";
import PostList from "../components/PostsList";
// importação dos dados de usuários: usujário logado e sugeridos
import { users } from "../data/users";
import UsersList from "../components/UsersList";
// importação para os dados e componentes de menssagens
import { messages } from "../data/messages";
import MessagesButton from "../components/MessagesButton";
// importação do menu mobile
import MobileNavigation from "../components/MobileNavigation";
// importação das funções de alteração dos estados dos likes e saves
import { toggleLike, toggleSave } from "../utils/posts";

// #endregion IMPORTS

// #region CONSTANTS
const mainMenuItems = [
  {
    id: "home",
    label: "Página inicial",
    icon: <RiHome4Line size={24} />,
    activeIcon: <RiHome4Fill size={24} />,
  },
  {
    id: "reels",
    label: "Reels",
    icon: <RiVideoLine size={24} />,
    activeIcon: <RiVideoFill size={24} />,
  },
  {
    id: "messages",
    label: "Mensagens",
    icon: <RiSendPlaneLine size={24} />,
    activeIcon: <RiSendPlaneFill size={24} />,
  },
  {
    id: "search",
    label: "Pesquisa",
    icon: <RiSearchLine size={24} />,
    activeIcon: <RiSearchFill size={24} />,
  },
  {
    id: "notifications",
    label: "Notificações",
    icon: <RiHeartLine size={24} />,
    activeIcon: <RiHeartFill size={24} />,
  },
  {
    id: "profile",
    label: "Perfil",
    icon: <RiUserLine size={24} />,
    activeIcon: <RiUserFill size={24} />,
  },
];

// ícone de criação de novo post/storie , etc
const createMenuItem = {
  id: "create",
  label: "Criar publicação",
  icon: <FiPlusSquare size={24} />,
};

// ícone do menu, mais
const moreMenuItem = {
  id: "more",
  label: "Mais",
  icon: <FiMenu size={24} />,
};

// #endregion CONSTANTS

export default function HomePage() {
  const [feed, setFeed] = useState(posts);

  function handleLike(id) {
    setFeed((currentFeed) =>
      currentFeed.map((post) => (post.id === id ? toggleLike(post) : post)),
    );
  }

  function handleSave(id) {
    setFeed((currentFeed) =>
      currentFeed.map((post) => (post.id === id ? toggleSave(post) : post)),
    );
  }

  //* conta a quantidade de posts salvos para exibir no botão de mensagens */
  const savedCount = feed.filter((post) => post.saved).length;

  return (
    <div className="homepage-layout grid min-h-screen grid-cols-1 bg-white text-slate-900 md:grid-cols-[minmax(240px,1fr)_minmax(0,1000px)_minmax(240px,1fr)]">
      {/* carrega o menu lateral de navegação da página do instagram */}
      <SidebarNavigation
        brandIcon={<FiInstagram size={28} />}
        items={mainMenuItems}
        createItem={createMenuItem}
        moreItem={moreMenuItem}
      />

      <div
        className="
        homepage-columns
        mx-auto grid w-full max-w-[1000px]
        grid-cols-1 gap-0 px-0 py-0
        md:grid-cols-[minmax(0,4fr)_minmax(0,2fr)]
        md:gap-8 md:pr-6 md:py-6
        "
      >
        {/* conteúdo principal da página: stories e posts, separados por um espço horizontal: tailwind - space-y-6 */}
        <main className="space-y-6">
          {/* div para centralizar os stories e os posts*/}
          <div className="homepage-feed mx-auto w-full max-w-[600px] space-y-6">
            {/* chama o primeiro componente do stories, que monta a barra, passando os dados mocados carregafos no arquivo js stories.js: <stroriesBar /> */}
            <section aria-label="Stories">
              <StoriesBar stories={stories} />
            </section>

            {/* chama o primeiro componente dos posts, que recebe os dados mocados */}
            <section aria-label="Feed de publicações">
              <PostList posts={feed} onLike={handleLike} onSave={handleSave} />
            </section>
          </div>
        </main>

        {/* Aside para os usários: usuário logado e sugestões00 */}
        <aside className="hidden w-full max-w-[320px] pt-2 md:block">
          <section aria-label="Perfil logado">
            <UsersList users={users} savedCount={savedCount} type="logged" />
          </section>

          <section aria-label="Sugestões de usuários" className="mt-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-zinc-500">
                Sugestões para você
              </h2>

              <button
                type="button"
                className="text-xs font-semibold text-zinc-900"
              >
                Ver tudo
              </button>
            </div>

            <UsersList users={users} type="suggestion" />
          </section>
        </aside>
      </div>

      {/* chamada para o conmponente de menssagens da página  */}
      <MessagesButton messages={messages} />

      <MobileNavigation
        loggedUser={users.find((user) => user.type === "logged")}
      />

      <div aria-hidden="true" />
    </div>
  );
}
