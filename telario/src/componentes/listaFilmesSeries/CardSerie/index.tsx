import type { Serie } from "../../../modelo/tipos";

const CardSerie = ({ serie }: { serie: Serie }) => {
  return (
    <div className="card">
      <img
        src={`https://image.tmdb.org/t/p/w500${serie.poster_path}`}
        alt={serie.name}
        className="card-img-top"
      />

      <div className="card-body">
        <h5>{serie.name}</h5>
        <p>Data: {serie.first_air_date}</p>
        <p>Nota: {serie.vote_average}</p>
      </div>
    </div>
  );
};

export default CardSerie;
