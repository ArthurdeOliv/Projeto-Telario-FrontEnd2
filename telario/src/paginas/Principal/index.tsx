import type { Filme, Serie } from "../../modelo/tipos";
import Coluna from "../Coluna";
import Pesquisa from "../../componentes/Pesquisa";
import Filtro from "../../componentes/Filtro";
import ListaFilmes from "../../componentes/listaFilmesSeries/ListaFilmes";

const Principal = () => {
  const filmes: Filme[] = [
    {
      id: 1,
      titulo: "Exemplo de filme",
      status: "Quero assistir",
    },
  ];

  const series: Serie[] = [
    {
      id: 2,
      titulo: "Exemplo de série",
      status: "Quero assistir",
      episodios: 10,
    },
  ];

  return (
    <main className="h-100 border border-danger p-2 m-2">
      <p>Principal</p>
      <Pesquisa />
      <Filtro />
      <ListaFilmes />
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

export default Principal;
