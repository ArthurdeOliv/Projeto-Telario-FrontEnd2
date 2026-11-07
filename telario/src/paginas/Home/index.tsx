import Header from "../../componentes/Header"
import Footer from "../../componentes/Footer"
import Principal from "../Principal"
import PerfilLocal from "../../componentes/PerfilLocal"

const Home = () => {

    return (
        <div className="bg-black text-white font-monospace min-vh-100">
            <div className="p-4">
                <div className="border rounded d-flex justify-content-between align-items-center ms-3 me-3">
                    <Header titulo="TELÁRIO" />
                </div>
                <Principal />
                <PerfilLocal/>
            </div>
            <Footer />
        </div>
    )

}

export default Home