type Filme = {
    id: number
    title: string
    overview: string,
    vote_average: number,
    release_date: string,
    poster_path: string
}

type Serie = {
    id: number
    name: string
    overview: string,
    poster_path: string,
    vote_average: number,
    first_air_date: string
}

type Status = "Quero assistir" | "Assistindo" | "Visto"

export {type Filme, type Serie, type Status}