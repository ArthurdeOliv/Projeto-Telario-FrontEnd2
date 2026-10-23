import Coluna from "../Coluna"

const Conta = () => {

    return (
        <main className="border border-info p-2 m-2">
            <p>Conta</p>
            <div className="row">
                <Coluna tamanho={4} titulo="Quero assistir" filmes={[]} series={[]} />
                <Coluna tamanho={4} titulo="Assistindo" filmes={[]} series={[]} />
                <Coluna tamanho={4} titulo="Visto" filmes={[]} series={[]} />
            </div>
        </main>
    )
}

export default Conta
