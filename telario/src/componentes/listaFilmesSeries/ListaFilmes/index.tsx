import axios from "axios";
import { useEffect, useState } from "react";
import type { Filme } from "../../../modelo/tipos";

const ListaFilmes = () => {
  const [filmes, setFilmes] = useState<Filme[]>([]);

  useEffect(() => {
    getMovies();
  }, []);

  const getMovies = () => {
    axios
      .get<{ results: Filme[] }>("https://api.themoviedb.org/3/movie/popular", {
        params: {
          api_key: import.meta.env.VITE_TMDB_API_KEY,
          language: "pt-BR",
        },
      })
      .then((resposta) => {
        setFilmes(resposta.data.results);
      });
  };

  return (
    <ul className="border border-warning p-2 m-2">
      {filmes.map((filme) => (
        <li className="border border-succes p-2 m-2">{filme.titulo}</li>
      ))}
    </ul>
  );
};

export default ListaFilmes;
