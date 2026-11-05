import { Link } from "react-router-dom"
import type { Serie } from "../../../modelo/tipos"
import BotaoRemover from "../../BotaoRemover"

interface Props {
  serie: Serie
}

const CardSerieNaLista = (props: Props) => {
  const serie = props.serie
  return (
    <li className="col p-2 d-flex flex-column h-100">
      <div className="w-100 h-100 rounded-3 overflow-hidden">
        <div className="poster-serie position-relative">
        <Link to="/avaliar" className="d-block">
          <img
            src={`https://image.tmdb.org/t/p/w500/${serie.poster_path}`}
            alt={serie.name}
            className="w-100 h-100 object-fit-cover"
          />
        </Link>  
        <div className="position-absolute bottom-0 end-0 p-2 ">
            <BotaoRemover serie={serie} />
        </div>
        </div>
        <div className="series-info">
          <h5>{serie.name}</h5>
          <p>Nota TMDB: {serie.vote_average.toFixed(2)}</p>
        </div>
        <Link to="/avaliar"  className="text-danger link-light text-decoration-none">
          <p>Clique para fazer a sua avaliação!</p>
        </Link>
      </div>
    </li>
  )
}

export default CardSerieNaLista