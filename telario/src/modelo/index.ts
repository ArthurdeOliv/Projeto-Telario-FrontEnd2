interface FilmeSerie {
    id: number
    titulo: string
    descricao?: string,
    status: Status
}

type Status = "Quero assistir" | "Assistindo" | "Visto"

export {type FilmeSerie, type Status}