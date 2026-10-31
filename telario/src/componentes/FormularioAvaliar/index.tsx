const FormularioAvaliar = () => {

    return (
        <div className="border p-3 m-1 rounded">
            <p>Sua nota:</p>
            <div className="d-flex gap-2 mb-3">
                <button type="button" className="btn btn-outline-light">1</button>
                <button type="button" className="btn btn-outline-light">2</button>
                <button type="button" className="btn btn-outline-light">3</button>
                <button type="button" className="btn btn-outline-light">4</button>
                <button type="button" className="btn btn-outline-light">5</button>
            </div>
            
            <p>Status:</p>
            <div className="d-flex gap-2 mb-3">
                <button type="button" className="btn btn-outline-light">Quero assistir</button>
                <button type="button" className="btn btn-outline-light">Assistindo</button>
                <button type="button" className="btn btn-outline-light">Visto</button>
            </div>
        </div>
    )
}
export default FormularioAvaliar