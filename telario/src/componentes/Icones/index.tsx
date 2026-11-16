import { FaWhatsapp } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaInstagram } from "react-icons/fa";
import { FaSearch } from "react-icons/fa";
import { MdMovieFilter } from "react-icons/md";
import { FaPlus } from "react-icons/fa";
import { FaMinus } from "react-icons/fa";

const Movie = () => {
  return <MdMovieFilter />;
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

export { Whatsapp, Email, Instagram, Search, Movie, Plus, Minus };
