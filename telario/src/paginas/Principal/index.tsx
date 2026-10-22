import type { FilmeSerie } from "../../modelo/interface"
import Coluna from "../Coluna"

const Principal = () => {

    const filmesSeries: FilmeSerie[] = [
        {
            id: 1,
            titulo: "Exemplo de filme",
            status: "Quero assistir"
        },
        {
            id: 2,
            titulo: "Exemplo de série",
            status: "Quero assistir"
        }
    ]

    return (
        <main className="h-100">
            <div className="row">
                <Coluna tamanho={4} titulo="Quero assistir" filmesSeries={filmesSeries} />
                <Coluna tamanho={4} titulo="Assistindo" filmesSeries={filmesSeries} />
                <Coluna tamanho={4} titulo="Visto" filmesSeries={filmesSeries} />
            </div>
        </main>
    )
}

export default Principal