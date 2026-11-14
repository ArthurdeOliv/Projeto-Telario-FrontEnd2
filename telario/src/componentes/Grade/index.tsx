import type { ReactNode } from "react";

interface Props {
  card: ReactNode;
}

const Grade = ({ card }: Props) => {
  return (
    <ul className="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-5 g-3 list-unstyled w-100 m-0 p-0 mb-4">
      {card}
    </ul>
  );
};

export default Grade;
