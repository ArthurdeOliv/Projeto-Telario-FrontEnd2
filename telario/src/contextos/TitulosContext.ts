import { createContext } from "react";
import type { Filme, Serie } from "../modelo/tipos";

interface TitulosContexto {
  filmes: Filme[];
  series: Serie[];
  adicionarFilme: (filme: Filme) => boolean;
  adicionarSerie: (serie: Serie) => boolean;
  removerTitulo: (titulo: Filme | Serie) => void;
  salvarAvaliacao: (titulo: Filme | Serie) => void;
}

const TitulosContext = createContext<TitulosContexto | undefined>(undefined);

export { TitulosContext, type TitulosContexto };
