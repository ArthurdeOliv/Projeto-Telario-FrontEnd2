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
      <div className="row">
        {filmes.map((filme) => (
          <div key={filme.id} className="col-md-4 mb-3">
            <CardFilme filme={filme} />
          </div>
        ))}
      </div>

      <div className="row">
        {series.map((serie) => (
          <div key={serie.id} className="col-md-4 mb-3">
            <CardSerie serie={serie} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Catalogo;
