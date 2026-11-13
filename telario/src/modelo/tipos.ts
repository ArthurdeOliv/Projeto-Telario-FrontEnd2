type Filme = {
    id: number
    title: string
    overview: string,
    vote_average: number,
    release_date: string,
    poster_path: string,
    status?: Status,
    notaUsuario?: number
}

type Serie = {
    id: number
    name: string
    overview: string,
    poster_path: string,
    vote_average: number,
    first_air_date: string,
    status?: Status,
    episodios?: number,
    notaUsuario?: number
}

type Status = "Quero assistir" | "Assistindo" | "Visto"

const listaStatus: Status[] = ["Quero assistir", "Assistindo", "Visto"]

export { listaStatus, type Filme, type Serie, type Status }