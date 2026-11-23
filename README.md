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
- Optamos pelo TMDB (The Movie Database), que é um catálogo de filmes e séries mantido pela comunidade. A API é gratuita para uso não comercial, desde que o TMDB seja creditado como fonte. Com cerca de 150 endpoints, a API devolve em JSON dados como título, sinopse, gêneros, nota, elenco e caminhos de imagens. Ela fornece o catálogo, e o usuário acrescenta status e nota, ligados ao filme pelo id. A API também sustenta a busca, a listagem e a página de detalhes. A chave da API do TMDB não será enviada ao repositório. Ela ficará em um arquivo .env local, que estará no .gitignore para evitar que seja versionado. Também teremos um arquivo .env.example mostrando qual variável precisa ser configurada, sem incluir o valor real da chave.

- Sobre:
 https://developer.themoviedb.org

## Justificativa
Escolhemos esse tema porque gostamos da ideia de criar uma aplicação para organizar filmes e séries de uma forma simples e prática. Além de ser um projeto que pode ser útil no dia a dia, ele permite que nós dois coloquemos em prática o que sabemos até agora.

Pretendemos aplicar os requisitos técnicos da seguinte forma:

- React e TypeScript: usar React para dividir a interface em componentes e TypeScript para definir os tipos de dados e ajudar a evitar erros no código.
- Vite e tipagem estrita: utilizar Vite no ambiente de desenvolvimento e configurar o tsconfig.json com tipagem estrita, conforme solicitado na disciplina.
- Componentização e estilos: organizar a interface em componentes reutilizáveis e utilizar uma biblioteca ou framework de estilos para manter um visual consistente.
- Gerenciamento de estado: lista, status, notas e tema são usados em várias telas, então o estado será compartilhado entre elas.
- Hooks personalizados: criar hooks para reutilizar lógicas da aplicação, como o acesso e o gerenciamento dos dados salvos no navegador.
- Navegação entre páginas: teremos páginas separadas para o catálogo/busca, os detalhes de um título, a lista pessoal e o perfil, com rotas entre elas.
- Consumo de API externa: a busca, a listagem e os detalhes dos títulos vêm da API do TMDB.
- Usar a biblioteca Axios para fazer as requisições HTTP à API do TMDB, que retorna os dados em JSON.
- Testes unitários: escrever testes para verificar se funções e componentes importantes estão funcionando como esperado.
- Persistência no navegador: lista, status, notas, tema e perfil local são guardados no localStorage do navegador, como explicado anteriormente.
- Feedback de carregamento, sucesso, vazio e erro: cada ação importante vai mostrar para o usuário o que está acontecendo, porque lidar com esses casos é necessário para proporcionar uma boa experiência.
- Responsividade: planejar a interface para se adaptar a diferentes tamanhos de tela, entre 320 px e 1920 px, funcionando bem tanto em dispositivos móveis quanto em computadores.

Também teremos os scripts dev, build, test, lint e format no package.json, para iniciar o ambiente de desenvolvimento, gerar a versão de produção, executar os testes, verificar a qualidade do código e formatar os arquivos.

## Estrutura do projeto
```mermaid
classDiagram
direction TB

    class App {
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
    class Linha {
        <<componente>>
    }
    class Icones {
        <<componente>>
    }
    class Home {
        <<componente>>
    }
    class Catalogo {
        <<componente>>
    }
    class Pesquisa {
        <<componente>>
    }
    class Grade {
        <<componente>>
    }
    class CardTitulo {
        <<componente>>
    }
    class BotaoEnviar {
        <<componente>>
    }
    class BotaoRemover {
        <<componente>>
    }
    class PerfilLocal {
        <<componente>>
    }
    class Coluna {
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

    class useCatalogo {
        <<hook>>
    }

    class TitulosContext {
        <<contexto>>
    }
    class TitulosProvider {
        <<contexto>>
    }

    TitulosProvider --> App
    App *-- Header
    App *-- Footer
    App --> Home
    App --> PerfilLocal
    App --> Avaliar
    Header *-- NavBar
    Footer *-- Linha
    Home *-- Pesquisa
    Home *-- Catalogo
    Catalogo *-- Grade
    Catalogo *-- CardTitulo
    Catalogo *-- BotaoEnviar
    PerfilLocal *-- Coluna
    Coluna *-- CardTitulo
    Coluna *-- BotaoRemover
    Avaliar *-- DetalhesFilme
    DetalhesFilme *-- FormularioAvaliar

    Header ..> Icones
    Footer ..> Icones
    Pesquisa ..> Icones
    BotaoEnviar ..> Icones
    BotaoRemover ..> Icones

    useCatalogo ..> tmdb
    DetalhesFilme ..> tmdb

    BotaoEnviar ..> useTitulos
    BotaoRemover ..> useTitulos
    PerfilLocal ..> useTitulos
    FormularioAvaliar ..> useTitulos

    Catalogo ..> useCatalogo
    
    useTitulos ..> TitulosContext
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
- React Router DOM
- Context API
- jsdom

## Funcionalidades implementadas
- Exibição de filmes e séries populares utilizando a API do TMDB
- Busca de filmes e séries pelo nome, utilizando os endpoints de pesquisa do TMDB
- Exibição de posters, títulos e notas disponibilizadas pela API
- Possibilidade de adicionar filmes e séries à lista pessoal e remover títulos que já foram adicionados.
- Utilização do localStorage para guardar os filmes e séries adicionados, mantendo os dados salvos no navegador
- Navegação entre o catálogo e o perfil pela NavBar, assim como é possível acessar a página de avaliação clicando no pôster de qualquer filme ou série
- Exibicao do poster, titulo e sinopse do filme ou serie selecionado na pagina de avaliacao
- Possibilidade de avaliar cada titulo com uma nota de 1 a 10 e definir o status como "Quero assistir", "Assistindo" ou "Visto"
- Exibicao no perfil dos titulos organizados em colunas de acordo com o status, junto com a nota dada pelo usuario
- Atualizacao imediata das listas ao adicionar, remover ou avaliar um titulo, utilizando Context API para compartilhar o estado entre as telas
- Utilizacao do localStorage tambem para guardar o status e a nota de cada titulo avaliado
- Exibicao de mensagem de erro no catalogo quando a requisicao a API do TMDB falha
- Exibição dos detalhes do título buscados na API pelo id da rota
- Hooks personalizados para acessar a lista pessoal e as requisicoes do catalogo
- Mensagem de erro quando a requisição falha
- Validação dos dados recebidos da API do TMDB antes de exibi-los
- Mensagem quando a busca não encontra nenhum título
- Validação dos dados lidos do localStorage antes de exibi-los


## Instruções para instalar, executar, testar e gerar a versão de produção

### Pre requisitos
- Pré-requisito: Node.js e npm instalados e chave da api TMDB.
- Caso não tenha instalado o node, baixe no site https://nodejs.org/pt-br/download

### Obtendo a chave da API do TMDB
- Caso não tenha a chave da api TMDB siga o seguinte processo:
1. Entre no site https://www.themoviedb.org/?language=pt-BR e entre na sua conta (crie uma caso não tenha)
2. Clique no ícone de perfil e acessa as suas configurações.
3. Clique em API
4. Clique em solicitar chave da API
5. Diga que "sim" é para o uso pessoal e aceite os termos
6. Preencha o formulário e em seguida sua chave da API ja estará disponível

### Configuração da chave
- O usuario devera criar um arquivo .env dentro do diretório executável do projeto e dentro desse arquivo colocar o mesmo conteudo citado no .env.example seguido da chave da API
- Exemplo de como o arquivo .env deve ficar:

```
VITE_TMDB_API_KEY=sua_chave_aqui
```

### Instalação e execução
- Depois de clonar o repositório, entre na pasta do projeto e instale as dependências:

```
cd telario
npm i
npm run dev
```

- http://localhost:5173 sera mostrado no terminal para acessar a pagina do projeto

### Testes
- Para executar os testes:

```
npm run test: "numero do teste a ser executado"
```

### Qualidade do codigo
- Para verificar a qualidade do codigo com o ESLint:

```
npm run lint
```

- Para formatar o codigo com o Prettier:

```
npm run format
```

### Build de producao
- Para gerar a versao de producao, que sera criada na pasta dist:

```
npm run build
```

- Para visualizar a versao de producao localmente:

```
npm run preview
```