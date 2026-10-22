import type { Filme, Serie } from "../../modelo/interface"

const ListaFilmes = ({ lista }: { lista: Filme[] }) => {

    return (
        <ul>
            {lista.map(filmeSerie => (
                <li key={filmeSerie.id}>{filmeSerie.titulo}</li>
            ))}
        </ul>
    )
}


const ListaSeries = ({ lista }: { lista: Serie[] }) => {

    return (
        <ul>
            {lista.map(filmeSerie => (
                <li key={filmeSerie.id}>{filmeSerie.titulo}</li>
            ))}
        </ul>
    )
}

export { ListaSeries, ListaFilmes }
