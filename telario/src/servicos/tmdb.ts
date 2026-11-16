import axios from "axios";
import type { Filme, Serie } from "../modelo/tipos";

const api = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  params: {
    api_key: import.meta.env.VITE_TMDB_API_KEY,
    language: "pt-BR",
  },
});

const listarTitulos = <TipoDoTitulo extends Filme | Serie>(
  tipo: "movie" | "tv",
  busca: string,
) => {
  const enderecoDaApi = busca ? `/search/${tipo}` : `/${tipo}/popular`;

  return api
    .get<{ results: TipoDoTitulo[] }>(enderecoDaApi, {
      params: { query: busca },
    })
    .then((respostaDaApi) => respostaDaApi.data.results);
};

type TipoTmdb = "movie" | "tv";

const buscarDetalhes = (tipo: TipoTmdb, id: number) =>
  api
    .get<Filme | Serie>(`/${tipo}/${id}`)
    .then((respostaDaApi) => respostaDaApi.data);

export { listarTitulos, buscarDetalhes, type TipoTmdb };
