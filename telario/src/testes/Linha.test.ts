import { createElement, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, test } from "vitest";
import Linha from "../componentes/Linha";

const renderizarLinha = (texto: string, icone?: ReactNode) =>
  renderToStaticMarkup(createElement(Linha, { texto, icone }));

describe("Componente Linha", () => {
  test("renderiza o texto sem ícone", () => {
    expect(renderizarLinha("Telefone")).toBe('<p class="m-1"> Telefone</p>');
  });

  test("renderiza o ícone junto com o texto", () => {
    const icone = createElement("span", null, "★");

    expect(renderizarLinha("Telefone", icone)).toBe(
      '<p class="m-1"><span>★</span> Telefone</p>',
    );
  });

  test("renderiza o texto como link quando a URL é informada", () => {
    expect(
      renderToStaticMarkup(
        createElement(Linha, {
          texto: "Telefone",
          link: "https://example.com",
        }),
      ),
    ).toBe(
      '<p class="m-1"><a class="text-decoration-none text-light" href="https://example.com" target="_blank"> Telefone</a></p>',
    );
  });
});
