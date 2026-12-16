// Dados mockados para os dois posts do feed.
// Os caminhos das imagens partem da pasta public.
export const posts = [
  {
    id: "post-mica-rio",
    user: {
      username: "mica.galvao",
      displayName: "Mica Galvão",
      avatar: "/images/stories/story-02.png",
      verified: false,
    },
    headerPlacement: "outside",
    createdAt: "2026-12-03T08:00:00-03:00",
    location: "Praia de Ipanema, Rio de Janeiro",
    media: {
      type: "image",
      src: "/images/posts/mica-rio-selfie.png",
      alt: "Selfie de Mica Galvão na praia de Ipanema, com o mar e as montanhas do Rio ao fundo.",
    },
    counts: {
      likes: 9900,
      comments: 74,
      reposts: 239,
      shares: 4500,
      saves: 320,
    },
    caption:
      "Um fim de tarde no Rio para recarregar as energias antes do próximo treino. É sempre assim que me energizo! Não falha nunca, me deixa sempre em um estado de paz e pronto pra dar tudo no tatame! 🌊☀️",
    comments: [
      {
        id: "comment-mica-1",
        username: "ana.silva",
        text: "Que lugar lindo!",
        createdAt: "2026-12-03T09:10:00-03:00",
      },
      {
        id: "comment-mica-2",
        username: "joao.lima",
        text: "Energia boa antes do treino!",
        createdAt: "2026-12-03T09:25:00-03:00",
      },
    ],
  },
  {
    id: "post-kyra-paris",
    user: {
      username: "kyra.gracie",
      displayName: "Kyra Gracie",
      avatar: "/images/stories/story-03.png",
      verified: true,
    },
    headerPlacement: "overlay",
    createdAt: "2026-12-01T08:00:00-03:00",
    location: "Champs-Élysées, Paris",
    media: {
      type: "image",
      src: "/images/posts/kyra-paris.png",
      alt: "Kyra Gracie caminha pela Champs-Élysées em um dia frio, com o Arco do Triunfo ao fundo.",
    },
    counts: {
      likes: 12800,
      comments: 204,
      reposts: 88,
      shares: 730,
      saves: 2160,
    },
    caption:
      "Paris com 0 °C e o Arco do Triunfo ao fundo. Valeu cada camada de roupa! 🥶🇫🇷",
    comments: [
      {
        id: "comment-kyra-1",
        username: "marina.rj",
        text: "Paris fica ainda mais bonita no inverno!",
        createdAt: "2026-12-01T09:15:00-03:00",
      },
      {
        id: "comment-kyra-2",
        username: "paula.gracie",
        text: "Adorei o passeio!",
        createdAt: "2026-12-01T09:30:00-03:00",
      },
      {
        id: "comment-kyra-3",
        username: "leo.bjj",
        text: "Que vista incrível.",
        createdAt: "2026-12-01T09:45:00-03:00",
      },
      {
        id: "comment-kyra-4",
        username: "bia.martins",
        text: "Esse casaco parece bem quentinho!",
        createdAt: "2026-12-01T10:00:00-03:00",
      },
      {
        id: "comment-kyra-5",
        username: "rafael.souza",
        text: "Saudades de Paris.",
        createdAt: "2026-12-01T10:15:00-03:00",
      },
      {
        id: "comment-kyra-6",
        username: "clara.pereira",
        text: "Aproveita muito a viagem!",
        createdAt: "2026-12-01T10:30:00-03:00",
      },
    ],
  },
];
