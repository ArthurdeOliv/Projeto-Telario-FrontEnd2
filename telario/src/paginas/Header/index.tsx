import { Movie } from "../../componentes/Icones"

const Header = ({ titulo }: { titulo: string }) => {

    return (
        <header className="p-3" >
            <h3 className="d-flex align-items-center justify-content-center gap-2 m-0">
                <Movie />
                {titulo}
            </h3>
        </header>
    )
}

export default Header