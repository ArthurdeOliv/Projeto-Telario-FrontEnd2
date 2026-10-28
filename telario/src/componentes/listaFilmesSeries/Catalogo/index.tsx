import axios from "axios";
import { useEffect, useState } from "react";
import type { Filme, Serie } from "../../../modelo/tipos";
import CardFilme from "../CardFilme";
import CardSerie from "../CardSerie";

const Catalogo = () => {
  const [filmes, setFilmes] = useState<Filme[]>([]);
  const [series, setSeries] = useState<Serie[]>([]);
  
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

  const getSeries = () => {
    axios
      .get<{ results: Serie[] }>("https://api.themoviedb.org/3/tv/popular", {
        params: {
          api_key: import.meta.env.VITE_TMDB_API_KEY,
          language: "pt-BR",
        },
      })
      .then((resposta) => {
        setSeries(resposta.data.results);
      });
  };
  
  useEffect(() => {
    getMovies();
    getSeries();
  }, []);

  return (
    <div className="border border-warning p-2 m-2">
      <ul className="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-5 g-3 list-unstyled w-100 m-0 p-0 mb-4 border border-success p-2">
        {filmes.map((filme) => (
          <CardFilme key={filme.id} filme={filme} />
        ))}
      </ul>

      <ul className="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-5 g-3 list-unstyled w-100 m-0 p-0 mb-4 border border-danger p-2">
        {series.map((serie) => (
          <CardSerie key={serie.id} serie={serie} />
        ))}
      </ul>
    </div>
  );
};
export default Catalogo;