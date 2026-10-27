import Coluna from "../../paginas/Coluna"

const PerfilLocal = () => {

    return (
        <main className="border border-info p-2 m-2">
            <p>PerfilLocal</p>
            <div className="row">
                <Coluna tamanho={4} titulo="Quero assistir" filmes={[]} series={[]} />
                <Coluna tamanho={4} titulo="Assistindo" filmes={[]} series={[]} />
                <Coluna tamanho={4} titulo="Visto" filmes={[]} series={[]} />
            </div>
        </main>
    )
}

export default PerfilLocal
