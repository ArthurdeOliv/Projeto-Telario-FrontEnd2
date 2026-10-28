import type { Filme } from "../../../modelo/tipos";

const CardFilme = ({ filme }: { filme: Filme }) => {
  return (
    <div className="card">
      <img
        src={`https://image.tmdb.org/t/p/w500${filme.poster_path}`}
        alt={filme.title}
        className="card-img-top"
      />

      <div className="card-body">
        <h5>{filme.title}</h5>
        <p>Data: {filme.release_date}</p>
        <p>Nota: {filme.vote_average}</p>
      </div>
    </div>
  );
};

export default CardFilme;
