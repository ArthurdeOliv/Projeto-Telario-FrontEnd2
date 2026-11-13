import { useLocation } from "react-router-dom"
import type { Filme, Serie } from "../../modelo/tipos"
import DetalhesFilme from "../DetalhesFilme"
import FormularioAvaliar from "../FormularioAvaliar"

const Avaliar = () => {
    const location = useLocation()
    const titulo = (location.state as { titulo?: Filme | Serie } | null)?.titulo

    return (
        <main className="p-2 m-2">
            <h3 className="pb-3 ps-2" >Avaliar</h3>
            <DetalhesFilme titulo={titulo} />
            {titulo && <FormularioAvaliar titulo={titulo} />}
        </main>
    )
}

export default Avaliar
