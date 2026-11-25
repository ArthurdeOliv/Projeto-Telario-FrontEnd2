import { createElement, type ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, test } from "vitest";
import Grade from "../componentes/Grade";

const renderizarGrade = (cards: ReactElement[] = []) =>
  renderToStaticMarkup(createElement(Grade, { card: cards }));

describe("Componente Grade", () => {
  test("renderiza todos os cards recebidos", () => {
    const html = renderizarGrade([
      createElement("li", { key: "1" }, "Matrix"),
      createElement("li", { key: "2" }, "Parasita"),
    ]);

    expect(html).toContain("<li>Matrix</li>");
    expect(html).toContain("<li>Parasita</li>");
  });

  test("renderiza uma lista vazia quando nÃ£o recebe cards", () => {
    const html = renderizarGrade();

    expect(html).toContain("<ul");
    expect(html).not.toContain("<li");
  });
});
