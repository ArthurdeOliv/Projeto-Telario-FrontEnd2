import { FaWhatsapp } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaInstagram } from "react-icons/fa";
import { FaSearch } from "react-icons/fa";
import { BsFilterLeft } from "react-icons/bs";
import { MdMovieFilter } from "react-icons/md";
import { IoLibraryOutline } from "react-icons/io5";
import { FaPlus } from "react-icons/fa";
import { FaMinus } from "react-icons/fa";
const Library = () => {
  return <IoLibraryOutline />;
};

const Movie = () => {
  return <MdMovieFilter />;
};

const Filter = () => {
  return <BsFilterLeft size="1.8rem" />;
};

const Search = () => {
  return <FaSearch />;
};

const Instagram = () => {
  return <FaInstagram />;
};

const Email = () => {
  return <MdEmail />;
};

const Whatsapp = () => {
  return <FaWhatsapp />;
};

const Plus = () => {
  return <FaPlus />;
};

const Minus = () => {
  return <FaMinus />;
};

export {
  Whatsapp,
  Email,
  Instagram,
  Search,
  Filter,
  Movie,
  Library,
  Plus,
  Minus,
};
