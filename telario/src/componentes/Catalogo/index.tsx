import Grade from "../Grade";
import CardTitulo from "../CardTitulo";
import BotaoEnviar from "../BotaoEnviar";
import useCatalogo from "../../hooks/useCatalogo";

const Catalogo = ({ tituloBuscado }: { tituloBuscado: string }) => {
  const { filmes, series, carregando, erro } = useCatalogo(tituloBuscado);

  return (
    <div>
      {carregando && <p role="status">Carregando...</p>}
      {erro && (
        <p role="alert">
          Não foi possível carregar os títulos. Tente novamente.
        </p>
      )}
      <Grade
        card={filmes.map((filme) => (
          <CardTitulo
            key={filme.id}
            filme={filme}
            acao={<BotaoEnviar filme={filme} />}
          />
        ))}
      />
      <Grade
        card={series.map((serie) => (
          <CardTitulo
            key={serie.id}
            serie={serie}
            acao={<BotaoEnviar serie={serie} />}
          />
        ))}
      />
    </div>
  );
};
export default Catalogo;
