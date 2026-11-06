import type { Filme, Serie } from "../../modelo/tipos"
import Coluna from "../Coluna"
import CardTitulo from "../listaFilmesSeries/CardTitulo"
import BotaoRemover from "../BotaoRemover"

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


const ExibirNaLista = () => {
  const filmes = localStorage.getItem('filmes')
  const series = localStorage.getItem('series')
  if (filmes !== null && series !== null) {
    const objFilmes: Filme[] = JSON.parse(filmes)
    const objSeries: Serie[] = JSON.parse(series)
    return <div>
      <ul className="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-5 g-3 list-unstyled w-100 m-0 p-0 mb-4">
        {objFilmes.map((filme) => (
          <CardTitulo key={filme.id} filme={filme} acao={<BotaoRemover filme={filme} />}/>
        ))}
      </ul>
      <ul className="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-5 g-3 list-unstyled w-100 m-0 p-0 mb-4">
        {objSeries.map((serie) => (
          <CardTitulo key={serie.id} serie={serie} acao={<BotaoRemover serie={serie} />}/>
        ))}
      </ul>
    </div>
  }
}


const PerfilLocal = () => {
  return (
    <main className="border border-secondary p-2 m-2">
      <h3>Perfil</h3>

      <div>
        <h4 className="pt-4 ps-3">Minha Lista</h4>
        <ExibirNaLista />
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

export default PerfilLocal
