# Projeto Telário

## Integrantes
- Arthur de Oliveira
- Nicolas Cardoso da Silva

## Título provisório
- Telário

## Modalidade
- Aplicação web tradicional

## Descrição da aplicação
- O Telário é uma biblioteca/catálogo pessoal de filmes e séries, onde o usuário busca títulos no catálogo, adiciona à sua lista e acompanha o seus títulos, podendo classifica-los como (Quero ver, Assistindo ou Visto), além de conseguir dar nota e escrever resenhas próprias sobre o título assistido. Além de funcionalidades básicas como remoção de itens, filtragem por categoria, data de adição, ou nota do usuário, edição de dados da conta, catálogo detalhado com dados do TMDB sobre o título e tema claro/escuro.

## API externa pretendida
- Optamos pelo TMDB (The Movie Database), que é um catálogo de filmes e séries mantido pela comunidade. A API é gratuita para uso não comercial, desde que o TMDB seja creditado como fonte. Com cerca de 150 endpoints, a API devolve em JSON dados como título, sinopse, gêneros, nota, elenco e caminhos de imagens. Ela fornece o catálogo, e o usuário acrescenta status, nota e resenha, ligados ao filme pelo id. A API também sustenta a busca, a listagem e a página de detalhes. A chave da API do TMDB não será enviada ao repositório. Ela ficará em um arquivo .env local, que estará no .gitignore para evitar que seja versionado. Também teremos um arquivo .env.example mostrando qual variável precisa ser configurada, sem incluir o valor real da chave.

- Sobre:
 https://developer.themoviedb.org

## Justificativa
- Escolhemos esse tema porque gostamos da ideia de criar uma aplicação para organizar filmes e séries de uma forma simples e prática. Além de ser um projeto que pode ser útil no dia a dia, ele permite que nós dois coloquemos em prática o que sabemos até agora. 

-- Pretendemos aplicar os requisitos técnicos da seguinte forma:
-- React e TypeScript: usar React para dividir a interface em componentes e TypeScript para definir os tipos de dados e ajudar a evitar erros no código.
-- Vite e tipagem estrita: utilizar Vite no ambiente de desenvolvimento e configurar o tsconfig.json com tipagem estrita, conforme solicitado na disciplina.
-- Componentização e estilos: organizar a interface em componentes reutilizáveis e utilizar uma biblioteca ou framework de estilos para manter um visual consistente.
-- Gerenciamento de estado: lista, status, notas, resenhas, filtros e tema são usados em várias telas, então o estado será compartilhado entre elas.
-- Hooks personalizados: criar hooks para reutilizar lógicas da aplicação, como o acesso e o gerenciamento dos dados salvos no navegador.
-- Navegação entre páginas: teremos páginas separadas para o catálogo/busca, os detalhes de um título, a lista pessoal e o perfil, com rotas entre elas.
-- Consumo de API externa: a busca, a listagem e os detalhes dos títulos vêm da API do TMDB.
-- Testes unitários: escrever testes para verificar se funções e componentes importantes estão funcionando como esperado.
-- Persistência no navegador: lista, status, notas, resenhas, tema e perfil local são guardados no localStorage do navegador, como explicado anteriormente.
-- Feedback de carregamento, sucesso, vazio e erro: cada ação importante vai mostrar para o usuário o que está acontecendo, porque lidar com esses casos é necessário para proporcionar uma boa experiência.
-- Filtros, avaliações e resenhas: é onde a gente vai treinar formulários, listas e manipulação de dados no front-end, permitindo também adicionar, editar e remover títulos.
-- Responsividade: planejar a interface para se adaptar a diferentes tamanhos de tela, entre 320 px e 1920 px, funcionando bem tanto em dispositivos móveis quanto em computadores.

Também teremos os scripts dev, build, test, lint e format no package.json, para iniciar o ambiente de desenvolvimento, gerar a versão de produção, executar os testes, verificar a qualidade do código e formatar os arquivos.

