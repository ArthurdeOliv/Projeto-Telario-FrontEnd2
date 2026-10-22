import { ListaFilmes, ListaSeries } from "../../componentes/listaFilmesSeries"
import type { Filme, Serie, Status } from "../../modelo/interface"

interface ColunaProps {
    tamanho?: number,
    titulo: Status,
    filmes: Filme[],
    series: Serie[]
}

const Coluna = ({ tamanho, titulo, filmes, series }: ColunaProps) => {

    const listaFilmes = filmes.filter(filme => filme.status === titulo)
    const listaSeries = series.filter(serie => serie.status === titulo)

    return (
        <div className={`col${tamanho ? `-${tamanho}` : ''}`}>
            <h2>{titulo}</h2>
            <ListaFilmes titulo="ListaFilmes" lista={listaFilmes} />
            <ListaSeries titulo="ListaSeries" lista={listaSeries} />
        </div>
    )
}

export default Coluna
