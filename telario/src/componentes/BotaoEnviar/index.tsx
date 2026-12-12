import { useState } from "react";
import type { Filme, Serie } from "../../modelo/tipos";
import { Plus } from "../Icones";
import useTitulos from "../../hooks/useTitulos";

type Props =
  | { filme: Filme; serie?: never }
  | { serie: Serie; filme?: never };

const BotaoEnviar = ({ filme, serie }: Props) => {
  const { adicionarFilme, adicionarSerie } = useTitulos();
  const [mensagem, setMensagem] = useState("");

  return (
    <div className="position-relative">
      <form
        onSubmit={(enviarForm) => {
          enviarForm.preventDefault();
          const tipo = filme ? "Filme" : "Série";
          const adicionado = filme
            ? adicionarFilme(filme)
            : adicionarSerie(serie);
          setMensagem(
            adicionado
              ? `${tipo} adicionado à lista.`
              : `${filme ? "O filme" : "A série"} já está na lista.`,
          );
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
      {mensagem && (
        <p
          className="position-absolute bottom-100 end-0 small text-white bg-dark rounded p-1 mb-1 text-center"
          style={{ width: "max-content", maxWidth: "200px" }}
          role="status"
        >
          {mensagem}
        </p>
      )}
    </div>
  );
};
export default BotaoEnviar;
