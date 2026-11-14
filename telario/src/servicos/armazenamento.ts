import type { Filme, Serie } from "../modelo/tipos";

type Titulo = Filme | Serie;
type Chave = "filmes" | "series";

const listarSalvos = <T extends Titulo>(chave: Chave): T[] => {
  const textoSalvo = localStorage.getItem(chave) || "[]";
  return JSON.parse(textoSalvo);
};

const salvarTitulo = (titulo: Titulo, chave: Chave) => {
  const salvos = listarSalvos(chave);

  if (salvos.some((salvo) => salvo.id === titulo.id)) return;

  localStorage.setItem(chave, JSON.stringify([...salvos, titulo]));
};

const removerTitulo = (titulo: Titulo, chave: Chave) => {
  const restantes = listarSalvos(chave).filter(
    (salvo) => salvo.id !== titulo.id,
  );

  localStorage.setItem(chave, JSON.stringify(restantes));
};

export { listarSalvos, salvarTitulo, removerTitulo };
