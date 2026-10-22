interface Filme {
    id: number
    titulo: string
    descricao?: string,
    status: Status
}

interface Serie {
    id: number
    titulo: string
    descricao?: string,
    status: Status,
    episodios: number
}

type Status = "Quero assistir" | "Assistindo" | "Visto"

export {type Filme, type Serie, type Status}