const FormularioAvaliar = () => {
    const notas = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
    const status = ["Quero assistir", "Assistindo", "Visto"]

    return (
        <div className="">
            <p>Sua nota:</p>
            <div className="d-flex gap-2 mb-3">
                {notas.map((nota) => {
                    return <button key={nota} type="button" className="btn btn-outline-light">{nota}</button>
                })}
            </div>
            
            <p>Status:</p>
            <div className="d-flex gap-2 mb-3">
                {status.map((item) => {
                    return <button key={item} type="button" className="btn btn-outline-light">{item}</button>
                })}
            </div>
        </div>
    )
}
export default FormularioAvaliar