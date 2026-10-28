import type { Serie } from "../../../modelo/tipos";

interface Props {
  serie: Serie;
}

const CardSerie = (props: Props) => {
  const serie = props.serie;
  return (
    <li className="col border border-danger p-2 d-flex flex-column h-100">
      <div className="w-100 h-100 rounded-3 overflow-hidden">
        <div className="poster-serie">
        <img
          src={`https://image.tmdb.org/t/p/w500/${serie.poster_path}`}
          alt={serie.name}
          className="w-100 h-100 object-fit-cover"
        />
        </div>
        <div className="series-info">
          <p>{serie.name}</p>
          <p>{serie.overview}</p>
          <p>Data da primeira exibição: {serie.first_air_date}</p>
          <p>{serie.vote_average.toFixed(2)}</p>
        </div>
      </div>
    </li>
  );
};

export default CardSerie;
