import Header from "../Header"
import Footer from "../Footer"
import Principal from "../Principal"
import NavBar from "../NavBar"
import PerfilLocal from "../../componentes/PerfilLocal"
import Avaliar from "../../componentes/Avaliar"

const Home = () => {

    return (
        <div className="bg-black text-white p-4 font-monospace">
            <Header titulo="Telário"/>
            <NavBar/>
            <Principal/>
            <Footer/>
        </div>
    )

}

export default Home