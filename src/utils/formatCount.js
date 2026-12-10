export default function formatCount(count) {
  return new Intl.NumberFormat("pt-BR", {
    notation: "compact",
  }).format(count);
}
