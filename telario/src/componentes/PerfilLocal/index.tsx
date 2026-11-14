import { listaStatus } from "../../modelo/tipos";
import useTitulos from "../../hooks/useTitulos";
import Coluna from "../Coluna";

const PerfilLocal = () => {
  const { filmes, series } = useTitulos();

  return (
    <main className="p-2 m-2">
      <h3>Perfil</h3>

      <div className="row">
        {listaStatus.map((status) => (
          <Coluna
            key={status}
            tamanho={4}
            titulo={status}
            filmes={filmes}
            series={series}
          />
        ))}
      </div>
    </main>
  );
};

export default PerfilLocal;
