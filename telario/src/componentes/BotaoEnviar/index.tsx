import type { Filme, Serie } from "../../modelo/tipos";
import { Plus } from "../Icones";

const salvarFilme = (filme: Filme) => {
  localStorage.setItem("filmes", JSON.stringify(filme));
};

const salvarSerie = (serie: Serie) => {
  localStorage.setItem("series", JSON.stringify(serie));
};

type Props = {
  filme?: Filme;
  serie?: Serie;
};

const BotaoEnviar = ({ filme, serie }: Props) => {
  return (
    <form
      onSubmit={(enviarForm) => {
        enviarForm.preventDefault()
        if (filme) salvarFilme(filme)
        if (serie) salvarSerie(serie)
      }}
    >
      <button className= "rounded btn btn-dark border-secondary" type="submit" title="Adicionar a lista">
        <Plus/>
      </button>
    </form>
  )
}

export default BotaoEnviar;
