import { NavLink } from 'react-router-dom'

const NavBar = () => {
    return (
        <nav className="p-3 m-1 rounded d-flex justify-content-center gap-4">
            <NavLink
                to="/"
                className={({ isActive }) =>
                    `text-decoration-none pb-1 ${isActive ? 'border-bottom border-2 border-danger text-danger' : 'text-light link-danger'
                    }`
                }
            >
                <p className="m-0">CATÁLOGO</p>
            </NavLink>
            <NavLink
                to="/perfil"
                className={({ isActive }) =>
                    `text-decoration-none pb-1 ${isActive ? 'border-bottom border-2 border-danger text-danger' : 'text-light link-danger'
                    }`
                }
            >
                <p className="m-0">PERFIL</p>
            </NavLink>
        </nav>
    )
}

export default NavBar