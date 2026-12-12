import { listaStatus } from "../../modelo/tipos";
import useTitulos from "../../hooks/useTitulos";
import Coluna from "../Seção";

const PerfilLocal = () => {
  const { filmes, series } = useTitulos();

  return (
    <main className="p-2 m-2">
      <h3>Perfil</h3>

      <div>
        {listaStatus.map((status) => (
          <Coluna
            key={status}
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
