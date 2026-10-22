import type { Filme, Serie } from "../../modelo/interface"
import CardFilme from "./CardFilme"
import CardSerie from "./CardSerie"

const ListaFilmes = ({ titulo, lista }: { titulo: string, lista: Filme[] }) => {

    return (
        <>
            <p>{titulo}</p>
            <ul>
                {lista.map(filmeSerie => (
                    <li key={filmeSerie.id}>{filmeSerie.titulo}</li>
                ))}
            </ul>
            <CardFilme />
        </>
    )
}


const ListaSeries = ({ titulo, lista }: { titulo: string, lista: Serie[] }) => {

    return (
        <>
            <p>{titulo}</p>
            <ul>
                {lista.map(filmeSerie => (
                    <li key={filmeSerie.id}>{filmeSerie.titulo}</li>
                ))}
            </ul>
            <CardSerie />
        </>
    )
}

export { ListaSeries, ListaFilmes }