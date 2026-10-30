import { useState } from "react"
import Pesquisa from "../../componentes/Pesquisa"
import Filtro from "../../componentes/Filtro"
import ListaFilmes from "../../componentes/listaFilmesSeries/Catalogo"

const Principal = () => {
  const [tituloBuscado, setTituloBuscado] = useState("")

  return (
    <main className="h-100 p-2 m-2">
      <Pesquisa buscarTitulo={setTituloBuscado} />
      <Filtro />
      <h3 className="pt-4 ps-3">
        Populares
      </h3>
      <ListaFilmes tituloBuscado={tituloBuscado} />
    </main>
  )
}

export default Principal
