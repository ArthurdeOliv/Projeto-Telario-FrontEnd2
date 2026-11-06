import axios from "axios"
import { useEffect, useState } from "react"
import type { Filme, Serie } from "../../../modelo/tipos"
import CardTitulo from "../CardTitulo"
import BotaoEnviar from "../../BotaoEnviar"

const Catalogo = ({ tituloBuscado }: { tituloBuscado: string }) => {
  const [filmes, setFilmes] = useState<Filme[]>([]);
  const [series, setSeries] = useState<Serie[]>([]);
  const getMovies = () => {
    const endereco = tituloBuscado ? "https://api.themoviedb.org/3/search/movie" : "https://api.themoviedb.org/3/movie/popular"
    axios
      .get<{ results: Filme[] }>(endereco, {
        params: {
          api_key: import.meta.env.VITE_TMDB_API_KEY,
          language: "pt-BR", 
          query: tituloBuscado
        }
      })
      .then((resposta) => {
        setFilmes(resposta.data.results);
      })
  }

  const getSeries = () => {
    const endereco = tituloBuscado ? "https://api.themoviedb.org/3/search/tv" : "https://api.themoviedb.org/3/tv/popular"
    axios
      .get<{ results: Serie[] }>(endereco, {
        params: {
          api_key: import.meta.env.VITE_TMDB_API_KEY,
          language: "pt-BR", 
          query: tituloBuscado
        }
      })
      .then((resposta) => {
        setSeries(resposta.data.results);
      })
  }
  useEffect(() => {
    getMovies()
    getSeries()
  }, [tituloBuscado])

  return (
    <div className="">
      <ul className="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-5 g-3 list-unstyled w-100 m-0 p-0 mb-4">
        {filmes.map((filme) => (
          <CardTitulo key={filme.id} filme={filme} acao={<BotaoEnviar filme={filme} />}/>
        ))}
      </ul>

      <ul className="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-5 g-3 list-unstyled w-100 m-0 p-0 mb-4">
        {series.map((serie) => (
          <CardTitulo key={serie.id} serie={serie} acao={<BotaoEnviar serie={serie} />}/>
        ))}
      </ul>
    </div>
  )
}
export default Catalogo