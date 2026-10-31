import imagemTeste from "../../assets/teste.jpg"

const DetalhesFilme = () => {

    return (
        <div className="row border p-3 m-1 rounded">
            <div className="col-12 col-md-4 mb-3">
                <img src={imagemTeste} alt="Imagem de teste do filme" className="w-100 rounded" />
            </div>
            <div className="col-12 col-md-8">
                <h4>Título do filme</h4>
                <h6>Sinopse</h6>
                <p>sinopse sinopse sinopse sinopse sinopse sinopse sinopse sinopse sinopse sinopse sinopse sinopse sinopse sinopse sinopse sinopse sinopse sinopse sinopse sinopse sinopse sinopse sinopse sinopse sinopse sinopse sinopse sinopse sinopse sinopse sinopse sinopse sinopse sinopse sinopse sinopse sinopse sinopse sinopse </p>
            </div>
        </div>
    )
}
export default DetalhesFilme