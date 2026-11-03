import type { Filme, Serie } from "../../modelo/tipos"
import { Minus } from "../Icones"

type Props = {
  filme?: Filme
  serie?: Serie
}

const removerFilme = (filme: Filme) => {
    const filmesAtuais: Filme[] = JSON.parse(localStorage.getItem("filmes") || "[]");
    const listaAtualizada = filmesAtuais.filter(f => f.id != filme.id)
    localStorage.setItem("filmes", JSON.stringify(listaAtualizada))

}

const removerSerie = (serie: Serie) => {
    const seriesAtuais: Serie[] = JSON.parse(localStorage.getItem("series") || "[]");
    const listaAtualizada = seriesAtuais.filter(s => s.id != serie.id)
    localStorage.setItem("series", JSON.stringify(listaAtualizada))
}

const BotaoRemover = ({ filme, serie }: Props) => {
  return (
    <form
      onSubmit={(enviarForm) => {
        enviarForm.preventDefault()
        if (filme) removerFilme(filme)
        if (serie) removerSerie(serie)
      }}
    >
      <button className= "rounded btn btn-dark border-secondary" type="submit" title="Remover da lista">
        <Minus/>
      </button>
    </form>
  )
}

export default BotaoRemover