import type { FilmeSerie } from "../../modelo/interface"

const ListaFilmesSeries = ({ lista }: { lista: FilmeSerie[] }) => {

    return (
        <ul>
            {lista.map(filmeSerie => (
                <li key={filmeSerie.id}>{filmeSerie.titulo}</li>
            ))}
        </ul>
    )
}

export default ListaFilmesSeries