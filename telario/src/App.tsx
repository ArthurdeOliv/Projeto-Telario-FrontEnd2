import { Routes, Route } from 'react-router-dom'
import PerfilLocal from './componentes/PerfilLocal'
import Header from './componentes/Header'
import Footer from './componentes/Footer'
import NavBar from './componentes/NavBar'
import Principal from './paginas/Principal'
import Avaliar from './componentes/Avaliar'

function App() {

  return (
        <div className="bg-black text-white font-monospace min-vh-100">
            <div className="p-4">
                <div className="border border-danger rounded d-flex justify-content-between align-items-center ms-3 me-3">
                    <Header titulo="TELÁRIO" />
                    <NavBar />
                </div>

                <Routes>
                    <Route path="/" element={<Principal />} />
                    <Route path="/perfil" element={<PerfilLocal />} />
                    <Route path="/avaliar" element={<Avaliar />} />
                </Routes>
            </div>

            <Footer />
        </div>
  )
}

export default App