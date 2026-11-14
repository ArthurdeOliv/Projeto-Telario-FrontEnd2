import { Movie } from "../Icones";
import NavBar from "../NavBar";

const Header = ({ titulo }: { titulo: string }) => {
  return (
    <header className="d-flex justify-content-between align-items-center p-3 ms-3 me-3 border border-secondary rounded">
      <h3 className="d-flex align-items-center gap-2 m-0">
        <Movie />
        {titulo}
      </h3>
      <NavBar />
    </header>
  );
};

export default Header;
