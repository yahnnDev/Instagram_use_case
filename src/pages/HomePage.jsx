// #region IMPORTS
import { useState } from "react";
// Import sidebar icons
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
// Import the sidebar component
import SidebarNavigation from "../components/SidebarNavigation";
// Import story data and the stories component
import { stories } from "../data/stories";
import StoriesBar from "../components/StoriesBar";
// Import post data and the post list component
import { posts } from "../data/posts";
import PostList from "../components/PostsList";
// Import data for the logged-in user and suggested users
import { users } from "../data/users";
import UsersList from "../components/UsersList";
// Import message data and the messages component
import { messages } from "../data/messages";
import MessagesButton from "../components/MessagesButton";
// Import the mobile navigation component
import MobileNavigation from "../components/MobileNavigation";
// Import helpers for toggling likes and saves and adding comments
import { addComment, toggleLike, toggleSave } from "../utils/posts";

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

// Create menu item for posts, stories, and other content
const createMenuItem = {
  id: "create",
  label: "Criar publicação",
  icon: <FiPlusSquare size={24} />,
};

// More menu item
const moreMenuItem = {
  id: "more",
  label: "Mais",
  icon: <FiMenu size={24} />,
};

// #endregion CONSTANTS

export default function HomePage() {
  // State for feed posts, including like and save updates
  const [feed, setFeed] = useState(posts);
  // Find the logged-in user in the users array
  const loggedUser = users.find((user) => user.type === "logged");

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

  function handleComment(postId, text) {
    const newComment = {
      id: crypto.randomUUID(),
      username: loggedUser.username,
      text,
      createdAt: new Date().toISOString(),
    };
    setFeed((currentFeed) =>
      currentFeed.map((post) =>
        post.id === postId ? addComment(post, newComment) : post,
      ),
    );
  }

  // Count saved posts for the messages button
  const savedCount = feed.filter((post) => post.saved).length;

  return (
    <div className="homepage-layout grid min-h-screen grid-cols-1 bg-white text-slate-900 md:grid-cols-[minmax(240px,1fr)_minmax(0,1000px)_minmax(240px,1fr)]">
      {/* Render the Instagram sidebar navigation. */}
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
        {/* Main content: stories and posts, separated with Tailwind space-y-6. */}
        <main className="space-y-6">
          {/* Center the stories and posts. */}
          <div className="homepage-feed mx-auto w-full max-w-[600px] space-y-6">
            {/* Render the stories bar with data from stories.js. */}
            <section aria-label="Stories">
              <StoriesBar stories={stories} />
            </section>

            {/* Render the post list with mock data. */}
            <section aria-label="Feed de publicações">
              <PostList posts={feed} onLike={handleLike} onSave={handleSave} onComment={handleComment} />
            </section>
          </div>
        </main>

        {/* Sidebar with the logged-in user and suggestions. */}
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

      {/* Render the messages button. */}
      <MessagesButton messages={messages} />

      <MobileNavigation
        loggedUser={users.find((user) => user.type === "logged")}
      />

      <div aria-hidden="true" />
    </div>
  );
}
