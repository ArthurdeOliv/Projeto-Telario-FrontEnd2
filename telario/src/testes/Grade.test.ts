/** @vitest-environment jsdom */
import { act, createElement, type ReactElement } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, test } from "vitest";
import Grade from "../componentes/Grade";

(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

function renderizarGrade(cards: ReactElement[]): void {
  document.body.innerHTML = "";
  const container = document.createElement("div");
  document.body.appendChild(container);

  act(() =>
    createRoot(container).render(createElement(Grade, { card: cards })),
  );
}

describe("Componente Grade", () => {
  test("Deve renderizar todos os cards recebidos", () => {
    renderizarGrade([
      createElement("li", { key: "1" }, "Matrix"),
      createElement("li", { key: "2" }, "Parasita"),
    ]);

    const itens = document.querySelectorAll("ul > li");

    expect(itens).toHaveLength(2);
    expect(itens[0].textContent).toBe("Matrix");
  });

  test("Deve renderizar a lista vazia quando não houver cards", () => {
    renderizarGrade([]);

    expect(document.querySelector("ul")).not.toBeNull();
    expect(document.querySelectorAll("li")).toHaveLength(0);
  });
});
