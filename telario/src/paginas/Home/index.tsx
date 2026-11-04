import Header from "../Header"
import Footer from "../Footer"
import Principal from "../Principal"
import NavBar from "../NavBar"
import PerfilLocal from "../../componentes/PerfilLocal"
import Avaliar from "../../componentes/Avaliar"

const Home = () => {

    return (
        <div className="bg-black text-white font-monospace min-vh-100">
            <div className="p-4">
                <div className="border border-danger rounded d-flex justify-content-between align-items-center ms-3 me-3">
                    <Header titulo="TELÁRIO" />
                    <NavBar/>
                </div>
                <Principal />
                <PerfilLocal/>
            </div>
            <Footer />
        </div>
    )

}

export default Home