import { Link } from 'react-router-dom'

const NavBar = () => {
    return (
        <nav className="p-3 m-1 rounded d-flex justify-content-center gap-4">
            <Link to="/" className="text-white text-decoration-none">
                <p className="m-0">Catálogo</p>
            </Link>
            <Link to="/perfil" className="text-white text-decoration-none">
                <p className="m-0">Perfil</p>
            </Link>
        </nav>
    )
}

export default NavBar