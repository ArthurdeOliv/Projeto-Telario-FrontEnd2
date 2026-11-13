import type { Filme, Serie } from "../../modelo/tipos"
import { Plus } from "../Icones"
import { salvarTitulo } from "../../servicos/armazenamento"

type Props = {
  filme?: Filme
  serie?: Serie
}

const BotaoEnviar = ({ filme, serie }: Props) => {
  return (
    <form
      onSubmit={(enviarForm) => {
        enviarForm.preventDefault()
        if (filme) salvarTitulo({ ...filme, status: "Quero assistir" }, "filmes")
        else if (serie) salvarTitulo({ ...serie, status: "Quero assistir" }, "series")
      }}
    >
      <button className= "rounded btn btn-dark border-secondary" type="submit" title="Adicionar à lista">
        <Plus/>
      </button>
    </form>
  )
}
export default BotaoEnviar