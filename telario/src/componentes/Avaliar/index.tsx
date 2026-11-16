import { Link, useParams } from "react-router-dom";
import DetalhesFilme from "../DetalhesFilme";

const Avaliar = () => {
  const { tipo, id } = useParams();
  const idNum = Number(id);
  const tituloValido =
    (tipo === "movie" || tipo === "tv") && Number.isInteger(idNum);

  return (
    <main className="p-2 m-2">
      <h3 className="pb-3 ps-2">Avaliar</h3>
      {tituloValido ? (
        <DetalhesFilme key={`${tipo}-${id}`} tipo={tipo} id={idNum} />
      ) : (
        <p role="alert">
          Título inválido. <Link to="/">Voltar ao catálogo</Link>
        </p>
      )}
    </main>
  );
};

export default Avaliar;
