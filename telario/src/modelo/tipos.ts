type Filme = {
    id?: number
    title?: string
    descricao?: string,
    status?: Status
}

type Serie = {
    id?: number
    name?: string
    descricao?: string,
    status?: Status,
    episodios?: number
}

type Status = "Quero assistir" | "Assistindo" | "Visto"

export {type Filme, type Serie, type Status}