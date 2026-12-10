export default function timeAgo(isoDate, now = new Date()) {
  const createdAt = new Date(isoDate);
  const elapsedMs = Math.max(0, now.getTime() - createdAt.getTime());
  const minutes = Math.floor(elapsedMs / 60000);

  if (minutes < 1) {
    return "agora";
  }

  if (minutes < 60) {
    return `há ${minutes} min`;
  }

  const hours = Math.floor(minutes / 60);

  if (hours < 24) {
    return `há ${hours} h`;
  }

  const days = Math.floor(hours / 24);

  if (elapsedMs <= 7 * 24 * 60 * 60 * 1000) {
    return `há ${days} d`;
  }

  return new Intl.DateTimeFormat("pt-BR", {
    day: "numeric",
    month: "short",
  })
    .format(createdAt)
    .replace(" de ", " ")
    .replace(/\.$/, "");
}
