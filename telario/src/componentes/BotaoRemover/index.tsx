import type { Filme, Serie } from "../../modelo/tipos"
import { Minus } from "../Icones"
import { removerTitulo } from "../../servicos/armazenamento"

type Props = {
  filme?: Filme
  serie?: Serie
  aoRemover?: () => void
}

const BotaoRemover = ({ filme, serie, aoRemover }: Props) => {
  return (
    <form
      onSubmit={(enviarForm) => {
        enviarForm.preventDefault()
        if (filme) removerTitulo(filme, "filmes")
        if (serie) removerTitulo(serie, "series")
        aoRemover?.()
      }}
    >
      <button className= "rounded btn btn-dark border-secondary" type="submit" title="Remover da lista">
        <Minus/>
      </button>
    </form>
  )
}
export default BotaoRemover