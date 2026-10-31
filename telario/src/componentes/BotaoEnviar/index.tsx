import type { Filme, Serie } from "../../modelo/tipos"
import { Plus } from "../Icones"

const salvarFilme = (filme: Filme) => {
  const filmesAtuais: Filme[] = JSON.parse(localStorage.getItem("filmes") || "[]");

  const jaExiste = filmesAtuais.some((f) => f.id === filme.id);

  const novosFilmes = jaExiste ? filmesAtuais : [...filmesAtuais, filme];

  localStorage.setItem("filmes", JSON.stringify(novosFilmes))
}

const salvarSerie = (serie: Serie) => {
  const seriesAtuais: Serie[] = JSON.parse(localStorage.getItem("series") || "[]");

  const jaExiste = seriesAtuais.some((s) => s.id === serie.id);

  const novasSeries = jaExiste ? seriesAtuais : [...seriesAtuais, serie];

  localStorage.setItem("series", JSON.stringify(novasSeries))
}

type Props = {
  filme?: Filme
  serie?: Serie
}

const BotaoEnviar = ({ filme, serie }: Props) => {
  return (
    <form
      onSubmit={(enviarForm) => {
        enviarForm.preventDefault()
        if (filme) salvarFilme(filme)
        if (serie) salvarSerie(serie)
      }}
    >
      <button className= "rounded btn btn-dark border-secondary" type="submit" title="Adicionar à lista">
        <Plus/>
      </button>
    </form>
  )
}

export default BotaoEnviar;
