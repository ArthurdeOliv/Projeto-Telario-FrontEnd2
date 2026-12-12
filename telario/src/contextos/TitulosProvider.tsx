import { useState, type ReactNode } from "react";
import type { Filme, Serie } from "../modelo/tipos";
import {
  listarSalvos,
  removerTitulo,
  salvarTitulo,
} from "../servicos/armazenamento";
import { TitulosContext } from "./TitulosContext";

const TitulosProvider = ({ children }: { children: ReactNode }) => {
  const [filmes, setFilmes] = useState(() => listarSalvos<Filme>("filmes"));
  const [series, setSeries] = useState(() => listarSalvos<Serie>("series"));

  const adicionarFilme = (filme: Filme) => {
    const adicionado = salvarTitulo(
      { ...filme, status: "Quero assistir" },
      "filmes",
    );
    setFilmes(listarSalvos<Filme>("filmes"));
    return adicionado;
  };

  const adicionarSerie = (serie: Serie) => {
    const adicionado = salvarTitulo(
      { ...serie, status: "Quero assistir" },
      "series",
    );
    setSeries(listarSalvos<Serie>("series"));
    return adicionado;
  };

  const remover = (titulo: Filme | Serie) => {
    if ("title" in titulo) {
      removerTitulo(titulo, "filmes");
      setFilmes(listarSalvos<Filme>("filmes"));
    } else {
      removerTitulo(titulo, "series");
      setSeries(listarSalvos<Serie>("series"));
    }
  };

  const salvarAvaliacao = (titulo: Filme | Serie) => {
    if ("title" in titulo) {
      removerTitulo(titulo, "filmes");
      salvarTitulo(titulo, "filmes");
      setFilmes(listarSalvos<Filme>("filmes"));
    } else {
      removerTitulo(titulo, "series");
      salvarTitulo(titulo, "series");
      setSeries(listarSalvos<Serie>("series"));
    }
  };

  return (
    <TitulosContext.Provider
      value={{
        filmes,
        series,
        adicionarFilme,
        adicionarSerie,
        removerTitulo: remover,
        salvarAvaliacao,
      }}
    >
      {children}
    </TitulosContext.Provider>
  );
};

export default TitulosProvider;
