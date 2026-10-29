import { Email, Instagram, Whatsapp } from "../../componentes/Icones"

const Footer = () => {

    return (
        <footer className="bg-dark p-1 text-white ">
            <p className="m-1">&copy; 2026 Telário - Todos os direitos reservados</p>
            <p className="m-1"> <Whatsapp/> (48) 9876-5432 </p>
            <p className="m-1"> <Email/> telario@gmail.com</p>
            <p className="m-1"> <Instagram/> @telario.ofc</p>

        </footer>
    )
}

export default Footer