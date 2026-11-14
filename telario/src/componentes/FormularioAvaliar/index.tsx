import { useState } from "react";
import {
  listaStatus,
  type Filme,
  type Serie,
  type Status,
} from "../../modelo/tipos";
import useTitulos from "../../hooks/useTitulos";

const notas = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const classeDoBotao = (selecionado: boolean) =>
  `btn ${selecionado ? "btn-light" : "btn-outline-light"}`;

const FormularioAvaliar = ({ titulo }: { titulo: Filme | Serie }) => {
  const { filmes, series, salvarAvaliacao } = useTitulos();
  const salvo =
    "title" in titulo
      ? filmes.find((filme) => filme.id === titulo.id)
      : series.find((serie) => serie.id === titulo.id);

  const [nota, setNota] = useState(salvo?.notaUsuario);
  const [status, setStatus] = useState<Status>(
    salvo?.status ?? "Quero assistir",
  );
  const [salvou, setSalvou] = useState(false);

  const salvar = () => {
    const avaliado = { ...titulo, notaUsuario: nota, status };
    salvarAvaliacao(avaliado);
    setSalvou(true);
  };

  return (
    <div>
      <p>Sua nota:</p>
      <div className="d-flex flex-wrap gap-2 mb-3">
        {notas.map((valor) => (
          <button
            key={valor}
            className={classeDoBotao(valor === nota)}
            onClick={() => setNota(valor)}
          >
            {valor}
          </button>
        ))}
      </div>

      <p>Status:</p>
      <div className="d-flex flex-wrap gap-2 mb-3">
        {listaStatus.map((item) => (
          <button
            key={item}
            className={classeDoBotao(item === status)}
            onClick={() => setStatus(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <button className="btn btn-outline-light" onClick={salvar}>
        Salvar avaliação
      </button>
      {salvou && (
        <p className="pt-3 text-success" role="status">
          Avaliação salva! Veja no seu perfil.
        </p>
      )}
    </div>
  );
};
export default FormularioAvaliar;
