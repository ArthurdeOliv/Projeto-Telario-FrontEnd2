import { Search } from "../Icones"
import { useRef } from "react"

const Pesquisa = ({ buscarTitulo }: { buscarTitulo: (titulo: string) => void }) => {
  const campoPesquisa = useRef<HTMLInputElement>(null)

  return (
    <form
      className="m-1"
      onSubmit={(enviarForm) => {
        enviarForm.preventDefault()

        if (campoPesquisa.current != null) {
          buscarTitulo(campoPesquisa.current.value)
        } else {
          buscarTitulo("")
        }
      }}
    >
     <div className="input-group input-group-lg">
        <span className="input-group-text bg-black text-white border-secondary">
          <Search />
        </span>
        <button className="btn btn-outline-secondary bg-black" type="submit">
          Pesquisar
        </button>
        <input 
          type="text" 
          className="form-control text-white bg-black border-secondary shadow-none"
          ref={campoPesquisa} 
        />
      </div>
    </form>
  )
}

export default Pesquisa
