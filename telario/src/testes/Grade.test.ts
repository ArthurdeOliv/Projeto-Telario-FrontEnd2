/** @vitest-environment jsdom */
import { act, createElement, type ReactElement } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, test } from "vitest";
import Grade from "../componentes/Grade";

(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

function renderizarGrade(cards: ReactElement[] = []): HTMLElement {
  document.body.innerHTML = "";
  const container = document.createElement("div");
  document.body.appendChild(container);

  act(() =>
    createRoot(container).render(createElement(Grade, { card: cards })),
  );

  return container;
}

describe("Componente Grade", () => {
  test("Deve renderizar todos os cards recebidos", () => {
    const container = renderizarGrade([
      createElement("li", { key: "1" }, "Matrix"),
      createElement("li", { key: "2" }, "Parasita"),
    ]);

    const itens = container.querySelectorAll("ul > li");

    expect(itens).toHaveLength(2);
    expect(itens[0].textContent).toBe("Matrix");
  });

  test("Deve renderizar a lista vazia quando não houver cards", () => {
    const container = renderizarGrade();

    expect(container.querySelector("ul")).not.toBeNull();
    expect(container.querySelectorAll("li")).toHaveLength(0);
  });
});
