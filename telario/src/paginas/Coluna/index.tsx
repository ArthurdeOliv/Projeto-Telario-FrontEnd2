import ListaFilmesSeries from "../../componentes/listaFilmesSeries"
import type { FilmeSerie, Status } from "../../modelo"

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