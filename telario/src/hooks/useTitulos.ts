import { useContext } from "react";
import { TitulosContext } from "../contextos/TitulosContext";

const useTitulos = () => {
  const contexto = useContext(TitulosContext);

  if (!contexto) {
    throw new Error("useTitulos deve ser usado dentro de TitulosProvider");
  }

  return contexto;
};

export default useTitulos;
