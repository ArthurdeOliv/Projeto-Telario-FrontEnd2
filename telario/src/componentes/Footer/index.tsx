import { Email, Instagram, Whatsapp } from "../Icones";
import Linha from "../Linha";

const Footer = () => {
  return (
    <footer className="bg-dark p-1 text-white ">
      <Linha texto=" © 2026 Telário - Todos os direitos reservados" />
      <Linha icone={<Whatsapp />} texto="(48) 9876-5432" />
      <Linha icone={<Email />} texto="telario@gmail.com" />
      <Linha icone={<Instagram />} texto="@telario.ofc" />
    </footer>
  );
};

export default Footer;
