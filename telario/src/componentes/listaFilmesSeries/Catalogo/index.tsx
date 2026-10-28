import axios from "axios";
import { useEffect, useState } from "react";
import type { Filme, Serie } from "../../../modelo/tipos";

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
      <ul className="border border-success p-2 m-2">
        {filmes.map((filme) => (
          <li key={filme.id} className="border border-success p-2 m-2">
            <p>{filme.title}</p>
            <p>{filme.overview}</p>
            <p>Data de lançamento: {filme.release_date}</p>
            <img
              src={`https://image.tmdb.org/t/p/w500/${filme.poster_path}`}
              alt="poster do filme"
            />
            <p>{filme.vote_average.toFixed(2)}</p>
            
          </li>
        ))}
      </ul>
      <ul className="border border-danger p-2 m-2">
        {series.map((serie) => (
          <li key={serie.id} className="border border-danger p-2 m-2">
            <p>{serie.name}</p>
            <p>{serie.overview}</p>
            <p>Data da primeira exibição: {serie.first_air_date}</p>
            <img
              src={`https://image.tmdb.org/t/p/w500/${serie.poster_path}`}
              alt="poster da série"
            />
            <p>{serie.vote_average.toFixed(2)}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Catalogo;
