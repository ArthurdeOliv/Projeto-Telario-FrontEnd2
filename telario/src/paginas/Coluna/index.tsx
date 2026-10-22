import ListaFilmesSeries from "../../componentes/ListaFilmes"
import type { FilmeSerie, Status } from "../../modelo/interface"

interface ColunaProps {
    tamanho?: number,
    titulo: Status,
    filmesSeries: FilmeSerie[]
}

const Coluna = ({ tamanho, titulo, filmesSeries }: ColunaProps) => {

    const listaFilmesSeries = filmesSeries.filter(filmeSerie => filmeSerie.status === titulo)

    return (
        <div className={`col${tamanho ? `-${tamanho}` : ''}`}>
            <h2>{titulo}</h2>
            <ListaFilmesSeries lista={listaFilmesSeries} />
        </div>
    )
}

export default Coluna