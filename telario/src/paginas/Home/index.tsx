import Header from "../Header"
import Footer from "../Footer"
import Principal from "../Principal"

const Home = () => {

    return (
        <div className="home">
            <Header titulo="Telário"/>
            <Principal/>
            <Footer/>
        </div>
    )

}

export default Home