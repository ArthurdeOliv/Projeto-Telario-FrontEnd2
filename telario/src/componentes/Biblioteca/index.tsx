import type { Filme, Serie } from "../../modelo/tipos";
import Coluna from "../../paginas/Coluna";

const filmes: Filme[] = [
  {
    id: 1,
    title: "Exemplo de filme",
    overview: "",
    poster_path: "",
    vote_average: 0,
    release_date: "",
    status: "Assistindo",
  },
]

const series: Serie[] = [
  {
    id: 2,
    name: "Exemplo de série",
    overview: "",
    poster_path: "",
    vote_average: 0,
    first_air_date: "",
    status: "Quero assistir",
    episodios: 10,
  },
]

const Biblioteca = () => {
  return (
    <main className="border border-secondary p-2 m-2">
      <h3>Biblioteca</h3>

        <div>
            <h4 className="pt-4 ps-3">Minha Lista</h4>
        </div>

      <div className="row">
        <Coluna
          tamanho={4}
          titulo="Quero assistir"
          filmes={filmes}
          series={series}
        />
        <Coluna
          tamanho={4}
          titulo="Assistindo"
          filmes={filmes}
          series={series}
        />
        <Coluna tamanho={4} titulo="Visto" filmes={filmes} series={series} />
      </div>
    </main>
  );
};

export default Biblioteca;
