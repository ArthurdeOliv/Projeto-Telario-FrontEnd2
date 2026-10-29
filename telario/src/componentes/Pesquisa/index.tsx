import { Search } from "../Icones"
import { useRef } from "react"

const Pesquisa = ({ buscarTitulo }: { buscarTitulo: (titulo: string) => void }) => {
  const campoPesquisa = useRef<HTMLInputElement>(null)

  return (
    <form
      className="border p-3 m-1 rounded"
      onSubmit={(enviarForm) => {
        enviarForm.preventDefault()

        if (campoPesquisa.current != null) {
          buscarTitulo(campoPesquisa.current.value)
        } else {
          buscarTitulo("")
        }
      }}
    >
      <Search />
      <input ref={campoPesquisa} />
      <button>Pesquisar</button>
    </form>
  )
}

export default Pesquisa
