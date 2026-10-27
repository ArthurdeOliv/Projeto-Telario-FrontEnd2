import Header from "../Header"
import Footer from "../Footer"
import Principal from "../Principal"
import NavBar from "../NavBar"

const Home = () => {

    return (
        <div className="home border border-dark p-2">
            <Header titulo="Telário"/>
            <NavBar/>
            <Principal/>
            <Footer/>
        </div>
    )

}

export default Home