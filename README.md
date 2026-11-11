# Projeto Telário

## Integrantes
- Arthur de Oliveira
- Nicolas Cardoso da Silva

## Título provisório
- Telário

## Modalidade
- Aplicação web tradicional

## Descrição da aplicação
- O Telário é uma biblioteca/catálogo pessoal de filmes e séries. No catálogo, usuário busca títulos no catálogo, adiciona à sua lista para acompanhar cada um deles. Ademais, ao clicar no poster, o usuário pode avaliar o título em outra tela e classificar como "Quero ver", "Assistindo" ou "Visto", e dar uma nota sobre o que já assistiu. Além disso, a aplicação terá função de remoção de itens da lista.
Na área de perfil, não vai ter login, cadastro nem senha, porque autenticação de verdade está fora do escopo do projeto. Ademais, não vamos ter back-end, então tudo que o usuário faz fica salvo no localStorage do navegador, como a lista de títulos, o status de cada um e a avaliação. Assim, quando a página é recarregada ou fechada e aberta de novo, os dados continuam lá, mas como fica salvo só naquele navegador, os dados não passam de um dispositivo para outro.

## API externa pretendida
- Optamos pelo TMDB (The Movie Database), que é um catálogo de filmes e séries mantido pela comunidade. A API é gratuita para uso não comercial, desde que o TMDB seja creditado como fonte. Com cerca de 150 endpoints, a API devolve em JSON dados como título, sinopse, gêneros, nota, elenco e caminhos de imagens. Ela fornece o catálogo, e o usuário acrescenta status, nota e resenha, ligados ao filme pelo id. A API também sustenta a busca, a listagem e a página de detalhes. A chave da API do TMDB não será enviada ao repositório. Ela ficará em um arquivo .env local, que estará no .gitignore para evitar que seja versionado. Também teremos um arquivo .env.example mostrando qual variável precisa ser configurada, sem incluir o valor real da chave.

- Sobre:
 https://developer.themoviedb.org

## Justificativa
Escolhemos esse tema porque gostamos da ideia de criar uma aplicação para organizar filmes e séries de uma forma simples e prática. Além de ser um projeto que pode ser útil no dia a dia, ele permite que nós dois coloquemos em prática o que sabemos até agora.

Pretendemos aplicar os requisitos técnicos da seguinte forma:

- React e TypeScript: usar React para dividir a interface em componentes e TypeScript para definir os tipos de dados e ajudar a evitar erros no código.
- Vite e tipagem estrita: utilizar Vite no ambiente de desenvolvimento e configurar o tsconfig.json com tipagem estrita, conforme solicitado na disciplina.
- Componentização e estilos: organizar a interface em componentes reutilizáveis e utilizar uma biblioteca ou framework de estilos para manter um visual consistente.
- Gerenciamento de estado: lista, status, notas, resenhas, filtros e tema são usados em várias telas, então o estado será compartilhado entre elas.
- Hooks personalizados: criar hooks para reutilizar lógicas da aplicação, como o acesso e o gerenciamento dos dados salvos no navegador.
- Navegação entre páginas: teremos páginas separadas para o catálogo/busca, os detalhes de um título, a lista pessoal e o perfil, com rotas entre elas.
- Consumo de API externa: a busca, a listagem e os detalhes dos títulos vêm da API do TMDB.
- Usar a biblioteca Axios para fazer as requisições HTTP à API do TMDB, que retorna os dados em JSON.
- Testes unitários: escrever testes para verificar se funções e componentes importantes estão funcionando como esperado.
- Persistência no navegador: lista, status, notas, resenhas, tema e perfil local são guardados no localStorage do navegador, como explicado anteriormente.
- Feedback de carregamento, sucesso, vazio e erro: cada ação importante vai mostrar para o usuário o que está acontecendo, porque lidar com esses casos é necessário para proporcionar uma boa experiência.
- Filtros, avaliações e resenhas: é onde a gente vai treinar formulários, listas e manipulação de dados no front-end, permitindo também adicionar, editar e remover títulos.
- Responsividade: planejar a interface para se adaptar a diferentes tamanhos de tela, entre 320 px e 1920 px, funcionando bem tanto em dispositivos móveis quanto em computadores.

Também teremos os scripts dev, build, test, lint e format no package.json, para iniciar o ambiente de desenvolvimento, gerar a versão de produção, executar os testes, verificar a qualidade do código e formatar os arquivos.

## Estrutura do projeto
```mermaid
classDiagram
direction TB

    class App {
        <<componente>>
    }
    class Home {
        <<componente>>
    }
    class Header {
        <<componente>>
    }
    class NavBar {
        <<componente>>
    }
    class Footer {
        <<componente>>
    }
    class Principal {
        <<componente>>
    }
    class Catalogo {
        <<componente>>
    }
    class Pesquisa {
        <<componente>>
    }
    class Coluna {
        <<componente>>
    }
    class ListaFilmes {
        <<componente>>
    }
    class ListaSeries {
        <<componente>>
    }
    class CardFilme {
        <<componente>>
    }
    class CardSerie {
        <<componente>>
    }
    class PerfilLocal {
        <<componente>>
    }
    class Avaliar {
        <<componente>>
    }
    class DetalhesFilme {
        <<componente>>
    }
    class FormularioAvaliar {
        <<componente>>
    }

    class tmdb {
        <<servico>>
    }
    class Armazenamento {
        <<servico>>
    }

    class useTitulos {
        <<hook>>
    }
    class useTitulos {
        <<hook>>
    }

    class TitulosContext {
        <<contexto>>
    }
    class TitulosProvider {
        <<contexto>>
    }

    App --> Home
    Home *-- Header
    Home *-- NavBar
    Home --> Principal
    Home *-- Footer
    Home --> PerfilLocal
    Home --> Avaliar
    Principal *-- Catalogo
    Principal *-- Pesquisa
    PerfilLocal *-- Coluna
    Coluna *-- ListaFilmes
    Coluna *-- ListaSeries
    ListaFilmes *-- CardFilme
    ListaSeries *-- CardSerie
    Avaliar *-- DetalhesFilme
    Avaliar *-- FormularioAvaliar

    Principal ..> useTitulos
    useTitulos ..> tmdb

    PerfilLocal ..> useTitulos
    Avaliar ..> useTitulos

    useTitulos ..> TitulosContext
    App ..> TitulosProvider
    TitulosProvider ..> TitulosContext
    TitulosProvider ..> Armazenamento
    ```
    
## Tecnologias utilizadas
- React e TypeScript
- React Icons
- Vite
- Bootstrap
- Vitest
- ESLint
- Axios
- Prettier
- API do TMDB

## Funcionalidades implementadas
- Exibição de filmes e séries populares utilizando a API do TMDB
- Busca de filmes e séries pelo nome, utilizando os endpoints de pesquisa do TMDB
- Exibição de posters, títulos e notas disponibilizadas pela API
- Possibilidade de adicionar filmes e séries à lista pessoal e remover títulos que já foram adicionados.
- Utilização do localStorage para guardar os filmes e séries adicionados, mantendo os dados salvos no navegador
- Navegação entre o catálogo e o perfil pela NavBar, assim como é possível acessar a página de avaliação clicando no pôster de qualquer filme ou série

## Instruções para instalar, executar, testar e gerar a versão de produção
- Pré-requisito: Node.js e npm instalados e chave da api TMDB.
- Caso não tenha instalado o node, baixe no site https://nodejs.org/pt-br/download
- Caso não tenha a chave da api TMDB siga o seguinte processo:
1. Entre no site https://www.themoviedb.org/?language=pt-BR e entre na sua conta (crie uma caso não tenha)
2. Clique no ícone de perfil e acessa as suas configurações.
3. Clique em API
4. Clique em solicitar chave da API
5. Diga que "sim" é para o uso pessoal e aceite os termos
6. Preencha o formulário e em seguida sua chave da API ja estará disponível 

### Instalação e execução

- Depois de clonar o repositório, entre na pasta do projeto e instale as dependências:

```
cd telario
npm i
npm run dev
```

- http://localhost:5173 sera mostrado no terminal para acessar a pagina do projeto

- O usuario devera criar um arquivo .env dentro do diretório executável do projeto e dentro desse arquivo colocar o mesmo conteudo citado no .env.example seguido da chave da API
