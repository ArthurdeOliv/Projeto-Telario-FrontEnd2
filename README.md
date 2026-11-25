# Projeto Telário

## Integrantes
- Arthur de Oliveira
- Nicolas Cardoso da Silva

## Título do projeto
- Telário

## Modalidade
- Aplicação web tradicional

## Descrição da aplicação
- O Telário é uma biblioteca e catálogo pessoal de filmes e séries. No catálogo, é possível buscar títulos, adicioná-los à lista pessoal e removê-los. Ao selecionar um pôster, o usuário acessa os detalhes do título e pode avaliá-lo, dando uma nota de 1 a 10 e escolhendo entre os status "Quero assistir", "Assistindo" e "Visto".
- A aplicação não possui login, cadastro ou back-end. A lista de filmes e séries, seus status e as avaliações são salvos no `localStorage` do navegador. Os dados permanecem após recarregar ou reabrir a página, mas ficam disponíveis apenas naquele navegador e dispositivo.

## API externa utilizada
- A aplicação usa a API do TMDB (The Movie Database) para buscar e exibir filmes e séries populares e carregar os detalhes de cada título. A API fornece dados como título, sinopse, nota e caminho do pôster; o usuário mantém seu status e sua avaliação localmente, associados ao identificador do título. O uso não comercial requer atribuição ao TMDB. A chave é configurada localmente na variável `VITE_TMDB_API_KEY`, em um arquivo `.env` ignorado pelo Git. O arquivo `.env.example` indica essa variável sem incluir uma chave real.

- Sobre:
 https://developer.themoviedb.org

## Justificativa
Escolhemos esse tema porque gostamos da ideia de criar uma aplicação para organizar filmes e séries de uma forma simples e prática. Além de ser um projeto que pode ser útil no dia a dia, ele permite que nós dois coloquemos em prática o que sabemos até agora.

Os requisitos técnicos estão aplicados da seguinte forma:

- React e TypeScript: a interface é dividida em componentes React e os tipos de dados são definidos com TypeScript.
- Vite e tipagem estrita: o Vite é usado no ambiente de desenvolvimento e o TypeScript está configurado com verificação estrita.
- Componentização e estilos: a interface usa componentes reutilizáveis e Bootstrap para os estilos.
- Gerenciamento de estado: o estado compartilhado contém a lista de filmes e séries, seus status e avaliações, usando Context API.
- Hooks personalizados: hooks reutilizam a lógica de acesso à lista pessoal e de carregamento do catálogo.
- Navegação entre páginas: React Router permite acessar o catálogo, o perfil com a lista pessoal e a página de avaliação de cada título.
- Consumo de API externa: a busca, os títulos populares e os detalhes são carregados pela API do TMDB.
- Requisições HTTP: Axios é usado para consultar a API do TMDB.
- Testes: Vitest executa testes dos componentes Grade, Linha e Pesquisa.
- Persistência no navegador: os títulos salvos, seus status e suas avaliações são mantidos no `localStorage`.
- Feedback: a interface informa estados de carregamento, erro e busca sem resultados, além de confirmar quando uma avaliação é salva.
- Responsividade: classes do Bootstrap adaptam a interface a diferentes tamanhos de tela.

O `package.json` contém os scripts `dev`, `build`, `test`, `lint` e `format` para iniciar o ambiente de desenvolvimento, gerar a versão de produção, executar os testes, verificar o código e formatar os arquivos.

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