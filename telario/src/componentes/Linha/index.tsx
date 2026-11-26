import type { ReactNode } from "react";

interface Props {
  icone?: ReactNode;
  texto: string;
  link?: string;
}

const Linha = ({ icone, texto, link }: Props) => {
  return (
    <p className="m-1">
      {link ? (
        <a
          className="text-decoration-none text-light"
          href={link}
          target="_blank"
        >
          {icone} {texto}
        </a>
      ) : (
        <>
          {icone} {texto}
        </>
      )}
    </p>
  );
};

export default Linha;
