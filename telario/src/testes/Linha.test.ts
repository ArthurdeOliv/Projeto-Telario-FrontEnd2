import { createElement, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, test } from "vitest";
import Linha from "../componentes/Linha";

const renderizarLinha = (texto: string, icone?: ReactNode) =>
  renderToStaticMarkup(createElement(Linha, { texto, icone }));

describe("Componente Linha", () => {
  test("renderiza o texto sem ícone", () => {
    expect(renderizarLinha("Telefone")).toBe(
      '<p class="m-1"> Telefone</p>',
    );
  });

  test("renderiza o ícone junto com o texto", () => {
    const icone = createElement("span", null, "★");

    expect(renderizarLinha("Telefone", icone)).toBe(
      '<p class="m-1"><span>★</span> Telefone</p>',
    );
  });
});
