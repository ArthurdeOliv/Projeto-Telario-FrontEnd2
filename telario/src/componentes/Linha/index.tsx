import type { ReactNode } from "react";

interface Props {
  icone?: ReactNode;
  texto: string;
}

const Linha = ({ icone, texto }: Props) => {
  return (
    <p className="m-1">
      {icone} {texto}
    </p>
  );
};

export default Linha;
