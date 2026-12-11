import Avatar from "./Avatar";

export default function StoryItem({ story }) {
  return (
    <div className="flex w-[92px] shrink-0 flex-col items-center">
      <Avatar
        src={story.image}
        alt={`Foto de perfil de ${story.name}`}
        size="lg"
        ring="story"
        className="!h-20 !w-20"
      />

      <span className="mt-1 w-full truncate text-center text-xs">
        {story.name}
      </span>
    </div>
  );
}
