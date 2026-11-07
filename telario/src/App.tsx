import { Routes, Route, BrowserRouter } from 'react-router-dom'
import PerfilLocal from './componentes/PerfilLocal'
import Header from './componentes/Header'
import Footer from './componentes/Footer'
import Principal from './paginas/Principal'
import Avaliar from './componentes/Avaliar'

function App() {

  return (
        <div className="bg-black text-white font-monospace min-vh-100 d-flex flex-column">
            <BrowserRouter>
            <div className="p-4 flex-grow-1">
                <Header titulo="TELÁRIO" />
                <Routes>
                    <Route index element={<Principal />} />
                    <Route path="/perfil" element={<PerfilLocal />} />
                    <Route path="/avaliar" element={<Avaliar />} />
                    <Route path='*' element={<h2 className='p-4'>404 - Página não encontrada!</h2>}   />
                </Routes>
            </div>
            <Footer />
           </BrowserRouter>
        </div> 
  )
}

export default App