import type { Filme, Serie } from "../../modelo/tipos";
import { Minus } from "../Icones";
import useTitulos from "../../hooks/useTitulos";

type Props = {
  filme?: Filme;
  serie?: Serie;
};

const BotaoRemover = ({ filme, serie }: Props) => {
  const { removerTitulo } = useTitulos();

  return (
    <form
      onSubmit={(enviarForm) => {
        enviarForm.preventDefault();
        if (filme) removerTitulo(filme);
        else if (serie) removerTitulo(serie);
      }}
    >
      <button
        className="rounded btn btn-dark border-secondary"
        type="submit"
        title="Remover da lista"
      >
        <Minus />
      </button>
    </form>
  );
};
export default BotaoRemover;
