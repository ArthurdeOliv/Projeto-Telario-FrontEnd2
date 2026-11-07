import type { Filme, Serie } from "../../modelo/tipos"
import { Plus } from "../Icones"

const salvar = <T extends Filme | Serie> (item: T, chave: "filmes" | "series") => {
  const atuais = JSON.parse(localStorage.getItem(chave) || "[]") as T[]
  const jaExiste = atuais.some((atual) => atual.id === item.id)
  const novos = jaExiste ? atuais : [...atuais, item]

  localStorage.setItem(chave, JSON.stringify(novos))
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
        if (filme) salvar(filme, "filmes")
        else if (serie) salvar(serie, "series")
      }}
    >
      <button className= "rounded btn btn-dark border-secondary" type="submit" title="Adicionar à lista">
        <Plus/>
      </button>
    </form>
  )
}

export default BotaoEnviar;
