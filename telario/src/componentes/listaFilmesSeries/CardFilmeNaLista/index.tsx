import { Link } from "react-router-dom"
import type { Filme } from "../../../modelo/tipos";
import BotaoRemover from "../../BotaoRemover";

interface Props {
  filme: Filme;
}

const CardFilmeNaLista = (props: Props) => {
  const filme = props.filme;
  return (
    <li className="col  p-2 d-flex flex-column h-100">
      <div className="w-100 h-100 rounded-3 overflow-hidden">
        <div className="poster-filme position-relative">
          <Link to="/avaliar" className="d-block">
            <img
              src={`https://image.tmdb.org/t/p/w500/${filme.poster_path}`}
              alt={filme.title}
              className="w-100 h-100 object-fit-cover"
            />
          </Link>  
          <div className="position-absolute bottom-0 end-0 p-2 ">
            <BotaoRemover filme={filme} />
          </div>
        </div>
        <div className="filme-info ">
          <h5>{filme.title}</h5>
          <p>Nota TMDB: {filme.vote_average.toFixed(2)}</p>
        </div>
      </div>
    </li>
  )
}

export default CardFilmeNaLista;
