# Estudo de caso: Instagram

### O que é:

Este projeto emula o interface web do site Instagram

### Por que é útil?

É muito útil para que se possa aplicar e enteder muitas técnicas de programação front-end utilizadas no mercado profissional de desenvolvimento Front-end atual!

### Resultado esperado:

![Visualização desktop](./image.png)
![Visualização mobile](./image_mobile.png)

### O projeto utliza:

- vite como o provededor/servidor da aplicação com o modelo React;
- da mesma forma foi instalado o Tailwind para a formtação das páginas;
- dados mocados em arquivo .js;

para executar o projeto, no powershell (terminal do vs code) deve se estar na pasta onde o vite foi instalado e rodar o comando de exexcução:
"..\projetos\ditech\Nivelamento_Instagram>npm run dev; isso abrirá a aplicação em uma janela do browser, normalmente no endereço: http://localhost:5173/ ou outra porta se a 5173 estiver ocupada;

### Aprendizado e dificulades até o momento:

- Olhar para o designe e exercitar o ato de enxergar em primeiro lugar a estrutura que determinada página irá possuir e escrever a estrutura básica a ser preenchida passo a passo com as informações necessárias;
- Entender quando podemos ter um componente ou quando será realmente uma página... ex:
  - o menu pode ser um componente, pois apesar de que em nosso caso, ele não será reutilizado, ele, por si só expressa uma idéia de todo, ele tem uma funcionalidade que somente ele executará... então, facilita na leitura do código estar em um arquivo exclusivo, compartimentando o código.;
  - os stories, os posts, o usuário logado e as sugestões de usuários serem componentes pois podemos criar um componente apenas e reutilizar o mesmo diversas vezes para cada um desses itens
- Entender justamente a complexidade que essa componentização trás, atá que (eu espero que sim) comecemos a enxergar mais facilmente essa construção, pois essa maior complexidade permite diminuir em muito a escrita de código e o tempo de codificação
- Voltar (no meu caso) a desenvolver a lógica de forma diferente, já que precisamos imaginar os compoentes que precisaremos construir para poder fazer uma página funcionar... antes, utilizava um componente existente, agora, desenveolvo o componente que precisarei utilizar em determinada página
