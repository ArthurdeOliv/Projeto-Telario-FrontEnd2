# Avaliação

Avaliação do projeto da disciplina Programação Frontend II.

**Equipe:** 8  
**Integrantes:** Arthur de Oliveira e Nicolas Cardoso da Silva  
**Repositório:** `fe2-2026-2-projeto-equipe-8`  
**Projeto:** Telário  
**Nota final:** Arthur 8,4; Nicolas 8,4

| etapa            | commit    | data       | entrega    | peso |      nota |
| ---------------- | --------- | ---------- | ---------- | ---: | --------: |
| proposta         | `1faf1c9` | 14/10/2026 | 22/10/2026 |    — | corrigida |
| entrega 1        | `589247d` | 25/10/2026 | 23/10/2026 |  7,5 |         9 |
| recuperação 1    | `a9b50fd` | 01/11/2026 | 26/10/2026 |  7,5 |         9 |
| entrega 2        | `3c9fc15` | 01/11/2026 | 01/11/2026 |  7,5 |       6,5 |
| recuperação 2    | `2e261c0` | 08/11/2026 | 08/11/2026 |  7,5 |       8,5 |
| entrega 3        | `2e261c0` | 08/11/2026 | 08/11/2026 |  7,5 |       4,7 |
| recuperação 3    | `cce54f8` | 15/11/2026 | 15/11/2026 |  7,5 |       9,5 |
| entrega 4        | `cce54f8` | 15/11/2026 | 15/11/2026 |  7,5 |       9,3 |
| recuperação 4    | `10f8d51` | 25/11/2026 | 20/11/2026 |  7,5 |        10 |
| entrega final    | `b761d76` | 25/11/2026 | 25/11/2026 |   40 |         9 |
| apresentação     | —         | 27/11/2026 | 27/11/2026 |   10 |        10 |
| defesa — Arthur  | —         | 04/12/2026 | 04/12/2026 |   20 |         5 |
| defesa — Nicolas | —         | 04/12/2026 | 04/12/2026 |   20 |         5 |

## Proposta

**Resultado:** APROVADA COM RESSALVAS  
**Prazo para correção:** 18/10/2026  
**Escopo:** ADEQUADO

### Avaliação

- A proposta era coesa, mas não detalhava persistência, feedback e requisitos técnicos.

### Correções exigidas

- Corrigir o README e a modalidade.
- Definir persistência local.
- Incluir feedback visual.
- Completar o planejamento técnico.
- Tratar conta como perfil local e proteger a chave da TMDB.

### Correção da proposta

**Resultado:** CORRIGIDA

- O README declara a modalidade correta.
- Persistência, feedback, perfil local e proteção da chave da TMDB foram definidos.
- A justificativa técnica foi ampliada.

## Entrega 1

**Prazo da entrega:** 25/10/2026  
**Data da entrega:** 23/10/2026  
**Commit avaliado:** `589247d`  
**Nota:** 8,5

### Rubrica aplicada

| critério                                    | pontos possíveis | pontos obtidos |
| ------------------------------------------- | ---------------: | -------------: |
| correção da proposta                        |              2,0 |            2,0 |
| estrutura inicial de páginas e componentes  |              4,5 |            4,0 |
| documentação do planejamento no README      |              2,5 |            2,0 |
| configuração mínima e organização da equipe |              1,0 |            1,0 |
| **Total**                                   |         **10,0** |        **9,0** |

### Requisitos da etapa

- Páginas e componentes estão presentes e implementados.
- A documentação do planejamento está completa.
- Tipagem estrita e `CONTRIBUICOES.md` estão presentes.
- O `telario/README.md`, no diretório executável do projeto, permanece com o conteúdo padrão do template do Vite.
- Os elementos `Avaliar`, `Biblioteca` e `Conta` deveriam estar em componentes.

### Recuperação

**Prazo da recuperação:** 01/11/2026
**Data da entrega da recuperação:** 26/10/2026
**Issue:** [#1 — Recuperação — entrega intermediária 1](https://github.com/IFSC-FE2/fe2-2026-2-projeto-equipe-8/issues/1)
**Commit avaliado:** `a9b50fd`
**Nota após recuperação:** 9,0

O README padrão foi removido, `strict` e `CONTRIBUICOES.md` estão presentes, e os elementos foram reorganizados como componentes. A documentação ainda precisa detalhar melhor funcionalidades e comandos; a implementação funcional será verificada nas etapas seguintes.

| critério                                    | pontos possíveis | pontos obtidos |
| ------------------------------------------- | ---------------: | -------------: |
| correção da proposta                        |              2,0 |            2,0 |
| estrutura inicial de páginas e componentes  |              4,5 |            4,0 |
| documentação do planejamento no README      |              2,5 |            2,0 |
| configuração mínima e organização da equipe |              1,0 |            1,0 |
| **Total**                                   |         **10,0** |        **9,0** |

## Entrega 2

**Prazo da entrega:** 01/11/2026  
**Data da entrega:** 31/10/2026  
**Commit avaliado:** `3c9fc15`  
**Nota:** 6,5

### Rubrica aplicada

| critério                               | pontos possíveis | pontos obtidos |
| -------------------------------------- | ---------------: | -------------: |
| telas principais previstas na proposta |              4,0 |            2,0 |
| navegação entre as telas               |              1,5 |            1,5 |
| componentização da interface           |              1,5 |            1,0 |
| estilo com biblioteca e responsividade |              1,5 |            1,0 |
| README e `CONTRIBUICOES.md`            |              1,5 |            1,0 |
| **Total**                              |         **10,0** |        **6,5** |

### Requisitos da etapa

- Só a tela de catálogo é exibida; `PerfilLocal` e `Avaliar` são importados, mas não são usados.
- Sem chave da TMDB (`.env`), a lista não foi exibida e a falha da requisição não é tratada; os cards foram avaliados pelo código.
- A interface se adapta de 320px a 1920px, mas ainda há bordas de desenvolvimento e área de filtro vazia.
- A seção “Funcionalidades implementadas” do README está vazia.

### Pontos a corrigir

- Cuide com a componentização:
  - `CardFilme` e `CardSerie` são quase iguais; unifique-os em um componente que receba os dados por props.
  - `ListaFilmes` e `ListaSeries` também são quase iguais; unifique-as em um único componente de lista.
  - `Catalogo` repete a mesma grade (`ul`) para filmes e séries; extraia um componente de grade.
  - `BotaoEnviar` mistura interface e `localStorage`, com `salvarFilme` e `salvarSerie` quase iguais; mova a persistência para um serviço.
  - `getMovies` e `getSeries` em `Catalogo` também são quase iguais; mova as requisições para um serviço ou hook personalizado.
  - `PerfilLocal`, em `componentes/`, depende de `paginas/Coluna`; `Coluna`, `Header`, `Footer` e `NavBar` não são páginas e deveriam estar em `componentes/`.
  - `Catalogo` é importado como `ListaFilmes`, nome de outro componente; use o mesmo nome.
  - Gere os botões de `FormularioAvaliar` com `map`.
  - `DetalhesFilme`, `Filtro` e `FormularioAvaliar` repetem a caixa (`border p-3 m-1 rounded`); extraia um componente de painel.
  - As linhas de contato em `Footer` mudam apenas o ícone e o texto; extraia um componente para a linha.
- Cuide com as boas práticas:
  - Inclua as dependências do `useEffect` de `Catalogo`.
  - Os itens de `NavBar` são títulos `h2`; use links ou botões.
  - `NavBar` é um componente de `Header`.
  - O campo de `Pesquisa` não tem rótulo nem `placeholder`.

### Recuperação 2

**Prazo da recuperação:** 08/11/2026
**Data da entrega recuperação:** 08/11/2026
**Issue:** [#2 — Recuperação da Entrega 2](https://github.com/IFSC-FE2/fe2-2026-2-projeto-equipe-8/issues/2)
**Commit avaliado:** `2e261c0`
**Nota:** 8,5

| critério                               | pontos possíveis | pontos obtidos |
| -------------------------------------- | ---------------: | -------------: |
| telas principais previstas na proposta |              4,0 |            3,0 |
| navegação entre as telas               |              1,5 |            1,5 |
| componentização da interface           |              1,5 |            1,5 |
| estilo com biblioteca e responsividade |              1,5 |            1,5 |
| README e `CONTRIBUICOES.md`            |              1,5 |            1,0 |
| **Total**                              |         **10,0** |        **8,5** |

### Comentários

- A recuperação corrigiu rotas, navegação, cards, listas, grades, documentação e responsividade, mas manteve a persistência dentro do componente `BotaoEnviar` e as requisições dentro de `Catalogo`, sem a separação em serviço ou hook indicada na issue.
- Separar a persistência da interface, extraindo-a para um serviço reutilizável.
- Separar as requisições do componente `Catalogo`, usando um serviço ou componente apropriado.
- Completar as telas principais que ainda permaneceram parciais e atualizar a documentação da etapa.

## Entrega 3

**Prazo da entrega:** 08/11/2026
**Commit avaliado:** `2e261c0`
**Nota:** 4,8

E3 integrou a TMDB para catálogo e pesquisa, além de listas e navegação; detalhes, avaliações, status, feedbacks e atualização imediata das listas permaneceram incompletos.

### Rubrica aplicada

| critério                                                             | pontos possíveis | pontos obtidos |
| -------------------------------------------------------------------- | ---------------: | -------------: |
| funcionalidades principais da modalidade implementadas e funcionando |              3,0 |            1,7 |
| roteamento e navegação entre páginas                                 |              2,0 |            1,6 |
| gerenciamento de estado local e via contexto                         |              2,5 |            1,0 |
| hooks personalizados                                                 |              2,0 |            0,0 |
| README e `CONTRIBUICOES.md`                                          |              0,5 |            0,4 |
| **Total**                                                            |         **10,0** |        **4,7** |

### Conferência das contribuições

Não há seção de E3 em `CONTRIBUICOES.md`. O commit `2e261c0` altera somente o README; a implementação de catálogo, listas e navegação está em commits anteriores, sem descrição das contribuições da etapa.

### Pontos a corrigir

- E3 integrou a TMDB para catálogo e pesquisa, mas não possui hook personalizado nem Context API. A tela de avaliação não altera estado, os detalhes não são dinâmicos e as listas não são atualizadas imediatamente após inclusão ou remoção.
- Criar a rota dinâmica e a tela de detalhes de filmes e séries.
- Implementar Context API e hooks personalizados para listas, perfil e avaliações.
- Fazer a avaliação alterar estado, persistir nota, status e resenha e atualizar as listas imediatamente.
- Adicionar estados visuais de carregamento e erro nas telas que consomem dados.
- Registrar os commits e as contribuições individuais da E3.

### Recuperação 3

**Prazo da recuperação:** 15/11/2026  
**Data da entrega recuperação:** 15/11/2026  
**Issue:** [#3 — Recuperação — entrega intermediária 3](https://github.com/IFSC-FE2/fe2-2026-2-projeto-equipe-8/issues/3)  
**Commit avaliado:** `cce54f8`  
**Nota:** 9,5

| critério                                                             | pontos possíveis | pontos obtidos |
| -------------------------------------------------------------------- | ---------------: | -------------: |
| funcionalidades principais da modalidade implementadas e funcionando |              3,0 |            3,0 |
| roteamento e navegação entre páginas                                 |              2,0 |            2,0 |
| gerenciamento de estado local e via contexto                         |              2,5 |            2,5 |
| hooks personalizados                                                 |              2,0 |            1,5 |
| README e `CONTRIBUICOES.md`                                          |              0,5 |            0,5 |
| **Total**                                                            |         **10,0** |        **9,5** |

- `TitulosContext` e `TitulosProvider` compartilham as listas e as ações, e a avaliação passou a salvar nota e status, com persistência e atualização imediata das listas.
- A rota dinâmica leva à página de avaliação, que busca os detalhes do título na API.
- `CONTRIBUICOES.md` foi organizado por entrega.
- O único hook personalizado é `useTitulos`, que apenas acessa o contexto.

## Entrega 4

**Prazo da entrega:** 15/11/2026  
**Data da entrega:** 15/11/2026  
**Commit avaliado:** `cce54f8`  
**Nota:** 9,3

E4 consolidou catálogo, busca, avaliação e lista pessoal com a TMDB e o `localStorage`.

Testes unitários, tratamento visual de carregamento e erro e validação em tempo de execução dos dados recebidos da API foram transferidos para a entrega final. A nota é o total obtido sobre 7,0, convertido para 10 e arredondado para cima.

### Rubrica aplicada

| critério                                                            | pontos possíveis | pontos obtidos |
| ------------------------------------------------------------------- | ---------------: | -------------: |
| conclusão das funcionalidades mínimas da modalidade                 |              2,0 |            2,0 |
| consumo da API externa, com tipagem e validação dos dados recebidos |              2,0 |            2,0 |
| persistência de dados após recarregar a página                      |              1,0 |            1,0 |
| qualidade do código: scripts `lint` e `format` sem erros            |              1,5 |            1,5 |
| README e `CONTRIBUICOES.md`                                         |              0,5 |            0,0 |
| **Total**                                                           |          **7,0** |        **6,5** |
| **Nota (total ÷ 7 × 10)**                                           |         **10,0** |        **9,3** |

- `listarTitulos` e `buscarDetalhes` tipam a resposta pelos genéricos do axios.
- Títulos, status e nota ficam no `localStorage`, lidos com `JSON.parse` sem validação.
- `npm run lint` e `prettier --check .` passam.
- `CONTRIBUICOES.md` não tem seção para a Entrega 4.

### Conferência das contribuições

Os commits da etapa são de Arthur (7) e Nicolas (4).

### Pontos a corrigir

- Validar os dados lidos do `localStorage`.
- Registrar as contribuições da Entrega 4 em `CONTRIBUICOES.md`.

### Recuperação 4

**Prazo da recuperação:** 25/11/2026  
**Data da entrega recuperação:** 20/11/2026  
**Issue:** [#4 — Recuperação — entrega intermediária 4](https://github.com/IFSC-FE2/fe2-2026-2-projeto-equipe-8/issues/4)  
**Commit avaliado:** `10f8d51`  
**Nota:** 10,0

| critério                                                            | pontos possíveis | pontos obtidos |
| ------------------------------------------------------------------- | ---------------: | -------------: |
| conclusão das funcionalidades mínimas da modalidade                 |              2,0 |            2,0 |
| consumo da API externa, com tipagem e validação dos dados recebidos |              2,0 |            2,0 |
| persistência de dados após recarregar a página                      |              1,0 |            1,0 |
| qualidade do código: scripts `lint` e `format` sem erros            |              1,5 |            1,5 |
| README e `CONTRIBUICOES.md`                                         |              0,5 |            0,5 |
| **Total**                                                           |          **7,0** |        **7,0** |
| **Nota (total ÷ 7 × 10)**                                           |         **10,0** |       **10,0** |

- `armazenamento.ts` valida cada título lido do `localStorage` e descarta os inválidos.
- `CONTRIBUICOES.md` tem a seção da Entrega 4 com as contribuições de Arthur e Nicolas.
- `npm run build`, `npm run lint` e `prettier --check .` passam.

#### Pontos a corrigir

- Adicionar `dist` ao `.gitignore` ou ao `.prettierignore`, para que `prettier --check .` não acuse a versão de produção.

## Entrega final

**Prazo da entrega:** 25/11/2026  
**Data da entrega:** 25/11/2026  
**Commit avaliado:** `b761d76`  
**Nota:** 9

A entrega final adicionou os testes, ajustes de responsividade e os créditos da TMDB. O commit `f89443b`, enviado em 26/11, após o prazo, não foi avaliado. `npm run build`, `npm run lint` e `prettier --check .` passam, mas 2 dos 5 testes falham.

### Rubrica aplicada

| critério                                                            | pontos possíveis | pontos obtidos |
| ------------------------------------------------------------------- | ---------------: | -------------: |
| funcionamento completo da aplicação e coerência com o tema aprovado |                3 |              3 |
| atendimento aos requisitos técnicos do projeto                      |              2,5 |              2 |
| atendimento às funcionalidades mínimas da modalidade escolhida      |                2 |              2 |
| qualidade do código                                                 |                2 |            1,5 |
| README completo e `CONTRIBUICOES.md`                                |              0,5 |            0,5 |
| **Total**                                                           |           **10** |          **9** |

### Requisitos da etapa

- O catálogo lista filmes e séries populares, com busca e página de detalhes.
- A lista pessoal permite adicionar títulos, alterar o status, avaliar e remover.
- Os títulos salvos são validados ao serem lidos do `localStorage`, e o catálogo exibe carregamento e erro.
- O README traz estrutura, tecnologias, funcionalidades e instruções para obter a chave da TMDB, instalar, executar, testar e gerar a versão de produção.

A TMDB exige uma chave, que não é versionada; o README explica como obtê-la. Sem a chave, o catálogo exibe a mensagem de erro. As páginas foram conferidas em 320px e 1920px, sem rolagem horizontal.

### Pontos a corrigir

- **Testes (−0,3):** os dois testes de `Linha.test.ts` falham: eles esperam um `<p>` com o texto, mas `Linha` passou a envolver o texto em um link.
- **API (−0,2):** `buscarDetalhes` não valida a resposta, e `ehTitulo` da listagem não confere `overview`, `poster_path` e as datas usadas pelos componentes.
- **Qualidade do código (−0,5):**
  - Em uma nova busca, `useCatalogo` não volta `carregando` para `true`, não limpa o `erro` anterior e não cancela a requisição em andamento.
  - `armazenamento.ts` mantém `console.error` e `console.warn`.

### Conferência das contribuições

Os commits da etapa são de Arthur (6) e Nicolas (9, como `Ncs02`, `NicolasCardosodaSilva` e “Nícolas Cardoso da Silva”), compatíveis com a seção da entrega final de `CONTRIBUICOES.md`.

## Apresentação

- **Data:** 27/11/2026
- **Nota:** 10

## Defesa do projeto

### Arthur

  - **Pergunta 1:** Descreva o que você sabe sobre Testes em React e apresente um exemplo no seu projeto.
  - **Resposta esperada:** Testes automatizados verificam que o código se comporta como esperado e avisam quando uma mudança quebra algo. Testes unitários verificam uma função ou componente isolado; testes de integração verificam partes trabalhando juntas; testes de ponta a ponta usam a aplicação no navegador. Com o Vitest, os testes são organizados em `describe` e `test`, seguem o padrão preparar, agir e verificar, e usam `expect` para comparar o resultado; `vi.fn()` cria funções simuladas para verificar chamadas. Para componentes, o resultado pode ser verificado pelo HTML gerado (`renderToStaticMarkup`, sem DOM nem interação) ou renderizando em um DOM simulado (jsdom), em que é possível clicar e digitar, de preferência com o Testing Library (`render`, `screen`, `fireEvent`). No projeto, `src/testes/Grade.test.ts` gera o HTML da `Grade` com `renderToStaticMarkup(createElement(Grade, { card: cards }))` e verifica que todos os cards recebidos aparecem (`<li>Matrix</li>`, `<li>Parasita</li>`) e que, sem cards, há o `<ul>` sem nenhum `<li>`. O script `test:1` do `package.json` roda só esse arquivo com o Vitest.
  - **Nota:** 2

  - **Pergunta 2:** O `CardTitulo` recebe `filme` ou `serie`, ambos opcionais. O que acontece se nenhum vier? Para que serve a prop `acao`, do tipo `ReactNode`?
  - **Resposta esperada:** O componente calcula `item = filme ?? serie` e, se nenhum vier, retorna `null`, sem renderizar nada. `acao` é um espaço para o elemento que quem usa o card quiser colocar sobre o pôster, como o botão de adicionar no catálogo ou o de remover no perfil; como é `ReactNode`, aceita qualquer JSX, e o card não precisa saber que ação é essa.
  - **Nota:** 8

### Nicolas

  - **Pergunta 1:** Descreva o que você sabe sobre Roteamento em React e apresente um exemplo no seu projeto.
  - **Resposta esperada:** Em uma SPA, o servidor entrega uma única página, e o roteamento associa cada URL a um componente no próprio navegador, sem recarregar a página. Com o React Router, o `BrowserRouter` acompanha a URL, o `Routes` escolhe a `Route` correspondente e renderiza o seu `element`; a rota `*` atende os endereços que não correspondem a nenhuma outra. Parâmetros de rota (`:id`) são lidos com `useParams` e chegam como texto; `Link` e `NavLink` navegam quando o usuário clica, e o `NavLink` informa se está ativo; `useNavigate` navega por código. Cada tela ganha um endereço, que funciona com Voltar, recarregamento e links diretos. No projeto, `App.tsx` define a rota `index` (`Home`), `perfil` (`PerfilLocal`), `titulo/:tipo/:id` (`Avaliar`) e `*`, com a mensagem de página não encontrada. O `NavBar` usa `NavLink` com `className` em função de `isActive` para destacar Catálogo ou Perfil; o `CardTitulo` usa `Link` para `/titulo/${tipo}/${item.id}`; e `Avaliar` lê `tipo` e `id` com `useParams`, converte o `id` com `Number` e mostra “Título inválido” quando o tipo não é `movie` ou `tv` ou o id não é inteiro.
  - **Nota:** 5

  - **Pergunta 2:** Por que `useTitulos` lança um erro quando não há provider? O que o `useState(() => listarSalvos(...))` evita em relação a `useState(listarSalvos(...))`?
  - **Resposta esperada:** Sem provider, `useContext` devolve o valor padrão (`undefined`), e o componente falharia mais adiante, com um erro confuso como “cannot read properties of undefined”. O erro explícito aponta logo a causa e, depois do `if`, o TypeScript sabe que o contexto existe. `useState(() => listarSalvos(...))` passa uma função, que o React executa só na primeira renderização; `useState(listarSalvos(...))` executaria a leitura e o `JSON.parse` do `localStorage` em toda renderização, descartando o resultado.
  - **Nota:** 5
