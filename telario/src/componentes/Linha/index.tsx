import type { ReactNode } from "react";

interface Props {
  icone?: ReactNode;
  texto: string;
  link?: string;
}

const Linha = ({ icone, texto, link }: Props) => {
  return (
    <p className="m-1">
      <a
        className="text-decoration-none text-light"
        href={link}
        target="_blank"
      >
        {icone} {texto}
      </a>
    </p>
  );
};

export default Linha;
