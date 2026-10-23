import type { Filme, Serie } from "../../modelo/interface"
import CardFilme from "./CardFilme"
import CardSerie from "./CardSerie"

const ListaFilmes = ({ titulo, lista }: { titulo: string, lista: Filme[] }) => {

    return (
        <div className="border border-success p-2 m-2">
            <p>{titulo}</p>
            <ul>
                {lista.map(filmeSerie => (
                    <li key={filmeSerie.id}>{filmeSerie.titulo}</li>
                ))}
            </ul>
            <CardFilme />
        </div>
    )
}


const ListaSeries = ({ titulo, lista }: { titulo: string, lista: Serie[] }) => {

    return (
        <div className="border border-danger p-2 m-2">
            <p>{titulo}</p>
            <ul>
                {lista.map(filmeSerie => (
                    <li key={filmeSerie.id}>{filmeSerie.titulo}</li>
                ))}
            </ul>
            <CardSerie />
        </div>
    )
}

export { ListaSeries, ListaFilmes }