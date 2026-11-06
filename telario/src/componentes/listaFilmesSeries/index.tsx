import type { Filme, Serie } from "../../modelo/tipos";
import CardTitulo from "./CardTitulo";

interface Props {
  titulo: string
  filmes?: Filme[]
  series?: Serie[]
}

const ListaTitulos = ({ titulo, filmes = [], series = [] }: Props) => {
  return (
    <div>
      <p>{titulo}</p>
      {filmes.map((filme) => (
        <div key={filme.id} className="mb-2">
          <CardTitulo filme={filme} />
        </div>
      ))}
      {series.map((serie) => (
        <div key={serie.id} className="mb-2">
          <CardTitulo serie={serie} />
        </div>
      ))}
    </div>
  )
}

export default ListaTitulos