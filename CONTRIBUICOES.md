# Contribuições


## Entrega intermediária 1


### Arthur de Oliveira

#### Commit de 20/10/2026
- Estrutura basica inicial do projeto: criação das pastas componentes e paginas, como apresentado em aula.
- Atualização do package.json com os scripts test e format exigidos.
- Configuração de tipagem estrita no tsconfig.json
- Movimentação do .gitignore para a raiz do repositório para cobrir todo o projeto, incluindo .env para impedir de a chave da API ser versionada no projeto
- Ajuste do nome e linguagem no index.
- Diagrama UML da estrutura incial e atualizacao do README.

#### Commit de 22/10/2026
- Criação de novas pastas da estrutura do projeto
- Ajuste de alguns nomes de pastas e arquivos
- Adição do .env.example, para indicar qual configuração o projeto precisa sem versionar a chave real da API. Quem clonar o repositório deverá seguir esse exemplo, criando um .env onde será colocada a chave da API
- Atualização do diagrama UML no README com a estrutura das três telas definidas até o momento

#### Commit de 22/10/2026
- Implementacao basica nas paginas e componentes vazios para uuma vizualizacao inicial
- Atualização do diagrama UML no README

#### Commit de 23/10/2026
- Adicionando um destaque visual com border para os componentes e paginas
- Removendo arquivos nao utilizados 


### Nicolas Cardoso da Silva

#### Commit de 20/10/2026
- Commit inicial inicializando o projeto com o vite
  
#### Commits de 21/10/2026
- Criação do diretório modelo, incluindo os tipos FilmeSerie e Status para representar os filmes e séries e seus status.
- Criação do componentes ListaFilmesSeries e para organizar os títulos.
- Adição da página coluna para que as páginas sejam organizadas no futuro. 
- Criação da estrutura inicial da página Principal e atualização da Home para utilizar as páginas Header, Principal e Footer.
- Ajuste de diretório das páginas Header e footer.
- Criação das páginas Conta e Biblioteca, porém sem nenhuma implementação.

#### Commits de 22/10/2026
- Separação dos tipos Filme e Serie no modelo, incluindo a quantidade de episódios para séries.
- Criação dos componentes ListaFilmes e ListaSeries com exportações nomeadas para uso independente.
- Inclusão da pasta pesquisa para estrutura do projeto.
- Importação do bootstrap para estilização.
- Ajuste de pastas para cards e listas.
- Atualização do diagrama incluindo novas estruturas definidas.


## Entrega intermediária 2


### Arthur de Oliveira

#### Commit de 26/10/2026
- Atualizando Conta para PerfilLocal como requisitado
- Excluindo README do diretório executavel do projeto
- Atualizando UML do projeto
- Movendo Avaliar, Biblioteca e PerfilLocal (antiga conta) para a pasta componentes 
- Adicionando instrucoes iniciais de instalacao e execução no README
- Adicionando a Issue de correcao da Entrega intermediaria 1 no GitHub

#### Commit de 28/10/2026
- Atualizacao do diagrama UML no README
- Atualizacao de pequenos erros no codigo onde o codigo requisitava um item e API retornava outro
- Alteracao do ListaFilmes para catalogo para melhor organizacao, visto q existiam dois ListaFilmes distindo no projeto
- Inclusao da logica para Series no catalogo usando a mesma logica dos filmes\
- Implementacao dos componentes CardFilme e CardSerie para exibir deles
- Integracao dos card no catalogo removendo a logicca do card doi catalogo para dessa forma puxar do componente
- Atualizacao dos componentes ListaFilmes e ListaSeries para utilizar os cards implementados
- Adicao de episodios para tipo serie e status para ambos os tipos
- Ajuste no principal para receber os dados dos filmes e series

#### Commit de 29/10/2026
- Implementacao da pesquisa de filmes e series por titulo busccando diretamente da API
- Remocao das listas de exemplo do principal para utilizar os dados carregados pela API

#### Commit de 31/10/2026
- Removendo o componente biblioteca, visto q o mesmo nao faz mais sentido no projeto pois sua logica é equivalente ao catalogo
- Criacao do formulario de avaliacao, com botoes para selecionar notas de 1 a 5 e definir o status do titulo
- Implementando uma estrutura inicial visual da pagina avaliar
- Adicionando o conteudo presente da antiga bibloteca no PerfiLocal
- Atualizacao do diagrama UML no README

#### Commit de 31/10/2026
- Implementando a navegacao entre paginas da NavBar usando Link
- Implementando a navegacao entre paginas dos filmes e series tanto no catalogo quando no perfil para assim ter acesso a pagina avaliar temporaria
- Adicionando ao README as funcionalidades ja implementadas no projeto

#### Commit de 05/11/2026
- Ajustando a navegacao entre telas
- Corrigindo erros de imports
- Unificando CardFilme e CardSerie em um único componente CardTitulo
- Substituindo CardFilmeNaLista e CardSerieNaLista pelo CardTitulo
- Unificando ListaFilmes e ListaSeries em um único componente ListaTitulos
- Movendo Coluna, Header, Footer e NavBar de paginas para componentes
- Agora NavBar é um componente do header
- Adicionando Label e placeholder a pesquisa
- Modificando o botao de pesquisa para a lupa inves de um botao de texto
- Removendo bordas iniciais do projeto

### Nicolas Cardoso da Silva

#### Commit de 26/10/2026 
- Complementando as informações de tecnologias utilizadas e instruções

#### Commits de 27/10/2026
- Criação da ListaFilmes para listagem dos filmes.
- Implementação inicial e básica da listagem de filmes consumindo a API do TMDB com Axios.
- Edição da variável de ambiente VITE_TMDB_API_KEY e "importação" do arquivo .env para acessar a chave da API do TMDB.
- Exibição dos títulos dos filmes com ferramentas do React.
- Adição inicial da NavBar em páginas para navegação entre as telas.
- Correção do README com as novas tecnologias que estão sendo utilizadas.
- Alteração do modelo interface.

#### Commits de 28/10/2026
- Correção dos tipos de filmes e séries de acordo com o retorno da API do TMDB, para que possam ser acessadas e exibidos corretamente na tela.
- Adição da exibição da descição, data, nota e outros dados dos filmes e séries na tela. 
- Organização dos cards de filmes e séries em uma grade no catálogo.
- Ajustes nos cards para usar itens de lista, preencher melhor o espaço disponível e exibir as notas com duas casas decimais.
- Alteração do layout dos cards para que fiquem com altura uniforme e preencham melhor o espaço disponível.

#### Commit de 29/10/2026
- Criação do componente de ícones reutilizáveis para busca, filtro, marca do Telário e redes sociais.
- Atualização do cabeçalho com ícones e centralização do título.
- Reformulação da página inicial com fundo escuro, texto claro e fonte.
- Organização da navegação entre Catálogo, Biblioteca e Perfil.
- Implementação do rodapé com direitos reservados e informações de contato.
- Substituição dos textos provisórios dos componentes de pesquisa e filtro por ícones.
- Ajustes visuais no catálogo e nos cards, removendo bordas de desenvolvimento e identificando as notas como notas do TMDB.
- Simplificação da área principal para exibir pesquisa, filtro e catálogo.

#### Commit de 30/10/2026
- Ajustes visuais no campo de pesquisa utilizando o bootstrap.

#### Commits de 31/10/2026
- Criação do componente BotaoEnviar para adicionar filmes e séries à lista pessoal.
- Implementação da lógica para adicionar filmes e séries à lista pessoal, armazenando os dados no localStorage do navegador.
- Configuração do card de filmes e séries para exibir o botão de adicionar à lista pessoal.
- Adição da biblioteca para exibir os filmes e séries adicionados à lista pessoal, com status, nota e resenha, porem sem implementação real.
- Melhora da lógica para adicionar filmes e séries à lista pessoal, evitando duplicatas e permitindo a adição de novos filmes e sérires sem sobreescrever os dados existentes.
- Corrigindo o footer para que ele ocupe toda a largura da tela.

#### Commit de 02/11/2026
- Incluindo instruções no arquivo README.md para que o usuário consiga a chave da API TMDB

#### Commit de 03/11/2026
- Exibição no Perfil dos filmes e séries salvos no localStorage.
- Criação dos cards de filmes e séries da lista pessoal com o botão de remoção.
- Criação do componente BotaoRemover para remover filmes ou séries da lista salva no localStorage.
- Implementação da lógica básica para remover filmes e séries da lista pessoal, atualizando o localStorage e a exibição na tela.

#### Commit de 04/11/2026
- Mudança na estilização do cabeçalho e da barra de navegação da página.

#### Commit de 05/11/2026
- Atualização da barra de navegação usando NavLink para indicar visualmente a página atual quando o link está ativo.
- Correção da implementação da rota para a página de avaliação, para que o usuário só acesse a página de avaliação depois de adicionar um filme ou série na lista pessoal.

#### Commit de 06/11/2026
- Rotas corrigidas.
- Footer estilizado para fixar no final da página.

#### Commit de 07/11/2026
- Correção dos pontos apontados pelo professor na avaliação da entrega intermediária 2.


## Entrega intermediária 3


### Arthur de Oliveira

#### Commit de 11/11/2026
- Adicionando servicos, hooks e contextos para a estrutura do projeto
- Atualizacao do diagrama UML no README
- Adicao do servico tmdb para que inves de o componente trabalhe diretamente com a api, o servico faz esse papel e o componente apenas o chama
- Adicao do servico armazenamento para que o localstorage seja trabalhado nele e nao diretamente nos botoes
- Unindo removerfilme e removerserie em uma funcao removertitulo

#### Commit de 12/11/2026
- Corrigindo erro no Readme
- Adicionando aos tipos um campo para guardar a nota digitada do usuario
- Criando o formulario de avaliacao com nota, status e botao salvar
- Fazendo o PerfilLocal atualizar as listas na hora quando um titulo é removido
- Colocando os cards com botao de remover dentro das colunas do perfil
- Fazendo a pagina de avaliar mostrar o formulario funcional
- Tirando os exemplos de filmes e séries do PerfilLocal 
- Movendo CardTitulo e Catalogo para componentes
- Removendo o componente ListaTitulos que deixou de ser usado
- CardTitulo agora exibi a nota do usuario

#### Commit de 15/11/2026
- Criando a rota dinamica para a pagina de avaliar
- Adicionando buscarDetalhes no servico tmdb para buscar o filme ou serie pelo id
- Fazendo o Avaliar pegar o tipo e o id da url e mostrar mensagem quando o titulo for invalido
- Atualizando o CardTitulo para usar a nova rota
- Adicionando mensagem de carregando no Catalogo
- Atualizando UML 

### Nicolas Cardoso da Silva

#### Commit de 12/11/2026
- Adição do tratamento de erro na busca de filmes e séries na API TMDB, exibidindo mensagem no catálogo quando a requisição falha.
- Exibição do título, sinopse e pôster do item selecionado na tela de avaliação.

#### Commit de 14/11/2026
- Adição e implementação dos hooks personalizados e contextos para gerenciar o estado do catálogo e da lista pessoal de filmes e séries.
- Estilização da página avaliar.
- Mudança na estética do footer.


## Entrega intermediária 4


### Arthur de Oliveira

#### Commit de 16/11/2026
- As requisicoes do Catalogo agora estao em um hook
- Deletando arquivos nao utilizados para limpeza do projeto
- Limpando arquivos mortos e formatando codigo
- Refatorando o principal para Home
- Atualizando documentacao
- Atualizando UML

### Nicolas Cardoso da Silva

#### Commit de 20/11/2026
- Adição de mensagem no Catálogo quando a busca não encontra filmes ou séries.
- Validação dos dados recebidos da API TMDB antes de exibi-los.
- Validação dos títulos, status e notas lidos do localStorage, com remoção de dados inválidos.
- Atualização do README com as funcionalidades implementadas na entrega intermediária 4.

## Entrega final

### Arthur de Oliveira

#### Commit de 22/11/2026
- Criacao do teste do componente Grade
- Adicao do script test:1 no package.json para executar o teste do Grade
- Remocao do arquivo exemplo dos testes
- Formatacao do codigo
- Atualizando documentacao

#### Commit de 25/11/2026
- Atualizando o teste da grade para nao depender do DOM do navegador
- Removendo imagens nao utilizadas
- Alterando icone da pagina

#### Commit de 10/12/2026
- Corrigindo os testes do Linha, que quebraram quando o componente passou a usar link, e adicionando um teste para o caso com link
- Melhorando a validação da API: agora confere também sinopse, pôster e datas
- Fazendo o buscarDetalhes validar a resposta da API antes de usar os dados
- Arrumando o useCatalogo: a cada nova busca ele volta a mostrar "carregando" e limpa o erro da busca anterior
- Fazendo o useCatalogo ignorar respostas de buscas antigas, para não sobrescrever o resultado da busca mais nova
- Tirando os console.error e console.warn do armazenamento
- Criando o .prettierignore para o prettier não reclamar da pasta dist
- Rodando o format no código
- Arrumando o README: instruções de teste, funcionalidade repetida e acentos

### Nícolas Cardoso da Silva

### Commit de 21/11/2026
- Adicionando pasta de testes e vitest adicionando como dependencia de desenvolvimento
- Ajustes feitos com bootstrap para tornar o projeto responsivo em diferentes tamanhos de tela.

### Commit de 24/11/2026
- Criação do teste do componente Pesquisa.

### Commit de 25/11/2026
- Adição do teste para o componente.
- Removendo arquivos que não estão sendo utilizados.
- Ajuste do README.md
- Complementação do footer com créditos ao fornecedor da api 
