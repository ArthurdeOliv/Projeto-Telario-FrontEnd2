import type { Filme, Serie } from "../../modelo/tipos";
import Coluna from "../Coluna";
import Pesquisa from "../../componentes/Pesquisa";
import Filtro from "../../componentes/Filtro";
import ListaFilmes from "../../componentes/listaFilmesSeries/Catalogo";

const Principal = () => {
  const filmes: Filme[] = [
    {
      id: 1,
      title: "Exemplo de filme",
      overview: "",
      poster_path: "",
      vote_average: 0,
      release_date: "",
      status: "Quero assistir",
    },
  ];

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
  ];

  return (
    <main className="">
      <Pesquisa />
      <Filtro />
      <ListaFilmes />
    </main>
  );
};

export default Principal;
