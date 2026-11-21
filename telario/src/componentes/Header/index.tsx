import { Movie } from "../Icones";
import NavBar from "../NavBar";

const Header = ({ titulo }: { titulo: string }) => {
  return (
    <header className="d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2 p-2 p-sm-3 mx-2 mx-sm-3 border border-secondary rounded">
      <h3 className="d-flex align-items-center gap-2 m-0">
        <Movie />
        {titulo}
      </h3>
      <NavBar />
    </header>
  );
};

export default Header;
