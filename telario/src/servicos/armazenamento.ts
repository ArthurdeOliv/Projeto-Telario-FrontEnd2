import { listaStatus, type Filme, type Serie } from "../modelo/tipos";

type Titulo = Filme | Serie;
type Chave = "filmes" | "series";

const ehTitulo = (valor: unknown, chave: Chave): valor is Titulo =>
  typeof valor === "object" &&
  valor !== null &&
  "id" in valor &&
  typeof valor.id === "number" &&
  "vote_average" in valor &&
  typeof valor.vote_average === "number" &&
  "overview" in valor &&
  typeof valor.overview === "string" &&
  "poster_path" in valor &&
  typeof valor.poster_path === "string" &&
  (!("status" in valor) ||
    valor.status === undefined ||
    listaStatus.some((status) => status === valor.status)) &&
  (!("notaUsuario" in valor) ||
    valor.notaUsuario === undefined ||
    (typeof valor.notaUsuario === "number" &&
      valor.notaUsuario >= 1 &&
      valor.notaUsuario <= 10)) &&
  (chave === "filmes"
    ? "title" in valor &&
      typeof valor.title === "string" &&
      "release_date" in valor &&
      typeof valor.release_date === "string"
    : "name" in valor &&
      typeof valor.name === "string" &&
      "first_air_date" in valor &&
      typeof valor.first_air_date === "string" &&
      (!("episodios" in valor) ||
        valor.episodios === undefined ||
        typeof valor.episodios === "number"));

const listarSalvos = <T extends Titulo>(chave: Chave): T[] => {
  const textoSalvo = localStorage.getItem(chave);
  if (textoSalvo === null) return [];

  let dados: unknown;
  try {
    dados = JSON.parse(textoSalvo);
  } catch {
    localStorage.setItem(chave, "[]");
    return [];
  }

  if (!Array.isArray(dados)) {
    localStorage.setItem(chave, "[]");
    return [];
  }

  const dadosNormalizados = dados.map((item) =>
    typeof item === "object" &&
    item !== null &&
    "status" in item &&
    item.status === "Visto"
      ? { ...item, status: "Assistido" }
      : item,
  );

  const titulosValidos = dadosNormalizados.filter((item): item is T =>
    ehTitulo(item, chave),
  );

  if (
    titulosValidos.length !== dados.length ||
    JSON.stringify(dadosNormalizados) !== JSON.stringify(dados)
  ) {
    localStorage.setItem(chave, JSON.stringify(titulosValidos));
  }

  return titulosValidos;
};

const salvarTitulo = (titulo: Titulo, chave: Chave): boolean => {
  const salvos = listarSalvos(chave);

  if (salvos.some((salvo) => salvo.id === titulo.id)) return false;

  localStorage.setItem(chave, JSON.stringify([...salvos, titulo]));
  return true;
};

const removerTitulo = (titulo: Titulo, chave: Chave) => {
  const restantes = listarSalvos(chave).filter(
    (salvo) => salvo.id !== titulo.id,
  );

  localStorage.setItem(chave, JSON.stringify(restantes));
};

export { listarSalvos, salvarTitulo, removerTitulo };
