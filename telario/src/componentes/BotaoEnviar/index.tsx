import type { Filme, Serie } from "../../modelo/tipos";
import { Plus } from "../Icones";
import useTitulos from "../../hooks/useTitulos";

type Props = {
  filme?: Filme;
  serie?: Serie;
};

const BotaoEnviar = ({ filme, serie }: Props) => {
  const { adicionarFilme, adicionarSerie } = useTitulos();

  return (
    <form
      onSubmit={(enviarForm) => {
        enviarForm.preventDefault();
        if (filme) adicionarFilme(filme);
        else if (serie) adicionarSerie(serie);
      }}
    >
      <button
        className="rounded btn btn-dark border-secondary"
        type="submit"
        title="Adicionar à lista"
      >
        <Plus />
      </button>
    </form>
  );
};
export default BotaoEnviar;
