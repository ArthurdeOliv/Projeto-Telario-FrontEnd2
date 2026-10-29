import { Library, Movie } from "../../componentes/Icones"

const Header = ({ titulo }: { titulo: string }) => {

    return (
        <header className="p-3">
            <h1  className="text-center m-0"> <Movie/> {titulo} <Library/>  </h1>
        </header>
    )
}

export default Header