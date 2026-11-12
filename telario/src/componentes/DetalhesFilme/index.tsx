import type { Filme, Serie } from "../../modelo/tipos"

const DetalhesFilme = ({ titulo }: { titulo?: Filme | Serie }) => {
    if (!titulo) {
        return <p>Selecione um filme ou série para avaliar.</p>
    }

    const nome = "title" in titulo ? titulo.title : titulo.name

    return (
        <div className="row">
            <div className="col-4 col-md-3 col-lg-2 mb-3">
                <img
                    src={`https://image.tmdb.org/t/p/w500/${titulo.poster_path}`}
                    alt={`Pôster de ${nome}`}
                    className="img-fluid rounded"
                />
            </div>
            <div className="col-8 col-md-9 col-lg-10">
                <h4 className="pb-3">{nome}</h4>
                <h5 className="pb-2">Sinopse:</h5>
                <p>{titulo.overview || "Sinopse não disponível."}</p>
            </div>
        </div>
    )
}
export default DetalhesFilme