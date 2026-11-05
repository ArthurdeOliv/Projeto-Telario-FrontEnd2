# Avaliação

Avaliação do projeto da disciplina Programação Frontend II.

**Equipe:** 8  
**Integrantes:** Arthur de Oliveira e Nicolas Cardoso da Silva  
**Repositório:** `fe2-2026-2-projeto-equipe-8`  
**Projeto:** Telário  
**Nota provisória:** 7,8

| etapa         | commit    | data       | entrega    | peso |      nota |
| ------------- | --------- | ---------- | ---------- | ---: | --------: |
| proposta      | `1faf1c9` | 14/10/2026 | 22/10/2026 |    — | corrigida |
| entrega 1     | `589247d` | 25/10/2026 | 23/10/2026 |  7,5 |       9,0 |
| recuperação 1 | `a9b50fd` | 01/11/2026 | 26/10/2026 |  7,5 |       9,0 |
| entrega 2     | `3c9fc15` | 01/11/2026 | 31/10/2026 |  7,5 |       6,5 |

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
**Nota:** 9,0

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

| critério                                  | pontos possíveis | pontos obtidos |
| ----------------------------------------- | ---------------: | -------------: |
| telas principais previstas na proposta    |              4,0 |            2,0 |
| navegação entre as telas                  |              1,5 |            1,5 |
| componentização da interface              |              1,5 |            1,0 |
| estilo com biblioteca e responsividade    |              1,5 |            1,0 |
| README e `CONTRIBUICOES.md`               |              1,5 |            1,0 |
| **Total**                                 |         **10,0** |        **6,5** |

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
