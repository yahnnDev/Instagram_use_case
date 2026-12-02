import { RiSendPlaneLine } from "react-icons/ri";

export default function MessagesButton({ messages }) {
  const visibleSenders = messages.slice(0, 2);

  return (
    <button
      type="button"
      aria-label="Abrir mensagens"
      className="fixed bottom-6 right-6 z-50 hidden items-center gap-3 rounded-full bg-white px-4 py-3 shadow-lg md:flex"
    >
      <RiSendPlaneLine size={22} />

      <span className="font-semibold max-md:hidden">Mensagens</span>

      {visibleSenders.length > 0 && (
        <div className="flex items-center -space-x-2 max-md:hidden">
          {visibleSenders.map((sender) => (
            <img
              key={sender.id}
              src={sender.avatar}
              alt={sender.name}
              title={sender.name}
              className="h-7 w-7 rounded-full border-2 border-white object-cover"
            />
          ))}
        </div>
      )}
    </button>
  );
}
