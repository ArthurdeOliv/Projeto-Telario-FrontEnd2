import type { FilmeSerie } from "../../modelo"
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
                {/* <Coluna tamanho={4} titulo="Quero assistir" filmesSeries={filmesSeries} />
                <Coluna tamanho={4} titulo="Assistindo" filmesSeries={filmesSeries} />
                <Coluna tamanho={4} titulo="Visto" filmesSeries={filmesSeries} />    não vai ficar assim, é só um exemplo com base no que o professor fez   */}
            </div>
        </main>
    )
}

export default Principal