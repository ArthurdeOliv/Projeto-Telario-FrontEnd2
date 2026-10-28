import type { Filme } from "../../../modelo/tipos";

interface Props {
  filme: Filme;
}

const CardFilme = (props: Props) => {
  const filme = props.filme;
  return (
    <li className="col border border-success p-2 d-flex flex-column h-100">
      <div className="w-100 h-100 rounded-3 overflow-hidden">
        <div className="poster-filme">
          <img
            src={`https://image.tmdb.org/t/p/w500/${filme.poster_path}`}
            alt={filme.title}
            className="w-100 h-100 object-fit-cover"
          />
        </div>
        <div className="filme-info ">
          <h5>{filme.title}</h5>
            <p>{filme.overview}</p>
            <p>Data: {filme.release_date}</p>
            <p>{filme.vote_average.toFixed(2)}</p>
        </div>
      </div>
    </li>
  );
};

export default CardFilme;
