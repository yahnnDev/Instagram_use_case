// Dados mocados do usuário conectado e das sugestões exibidas no aside.
// As imagens correspondem aos arquivos em public/images/users/.
export const users = [
  {
    id: "logged-user",
    name: "Yahnn Is",
    username: "yahnnis",
    avatar: "/images/users/logged_user.jpeg",
    type: "logged",
    mutual_friends: [],
  },
  {
    id: "suggestion-01",
    name: "Bruno Carvalho da Silva",
    username: "bruno.carvalho",
    avatar: "/images/users/sugest_user_01.png",
    type: "suggestion",
    mutual_friends: ["Pedro Alves", "Juliana Freitas"],
  },
  {
    id: "suggestion-02",
    name: "Miguel Ikegiri",
    username: "miguel.ikegiri",
    avatar: "/images/users/sugest_user_02.png",
    type: "suggestion",
    mutual_friends: ["Gabriel Souza", "Ana Ribeiro"],
  },
  {
    id: "suggestion-03",
    name: "Camila Rocha",
    username: "camila.rocha",
    avatar: "/images/users/sugest_user_03.png",
    type: "suggestion",
    mutual_friends: [],
  },
  {
    id: "suggestion-04",
    name: "Rafaela Nunes",
    username: "rafaela.nunes",
    avatar: "/images/users/sugest_user_04.png",
    type: "suggestion",
    mutual_friends: [],
  },
  {
    id: "suggestion-05",
    name: "Igor Martins",
    username: "igor.martins",
    avatar: "/images/users/sugest_user_05.png",
    type: "suggestion",
    mutual_friends: [],
  },
];
