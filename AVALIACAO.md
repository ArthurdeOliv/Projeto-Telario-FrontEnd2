# Avaliação

Avaliação do projeto da disciplina Programação Frontend II.

**Equipe:** 8  
**Integrantes:** Arthur de Oliveira e Nicolas Cardoso da Silva  
**Repositório:** `fe2-2026-2-projeto-equipe-8`  
**Projeto:** Telário  
**Nota provisória:** 9,3

| etapa         | commit    | data       | entrega    | peso |      nota |
| ------------- | --------- | ---------- | ---------- | ---: | --------: |
| proposta      | `1faf1c9` | 14/10/2026 | 22/10/2026 |    — | corrigida |
| entrega 1     | `589247d` | 25/10/2026 | 23/10/2026 |  7,5 |       9,0 |
| recuperação 1 | `a9b50fd` | 01/11/2026 | 26/10/2026 |  7,5 |       9,0 |
| entrega 2     | `3c9fc15` | 01/11/2026 | 01/11/2026 |  7,5 |       6,5 |
| recuperação 2 | `2e261c0` | 08/11/2026 | 08/11/2026 |  7,5 |       8,5 |
| entrega 3     | `2e261c0` | 08/11/2026 | 08/11/2026 |  7,5 |       4,7 |
| recuperação 3 | `cce54f8` | 15/11/2026 | 15/11/2026 |  7,5 |       9,5 |
| entrega 4     | `cce54f8` | 15/11/2026 | 15/11/2026 |  7,5 |       9,3 |
| recuperação 4 | `10f8d51` | 25/11/2026 | 20/11/2026 |  7,5 |      10,0 |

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
