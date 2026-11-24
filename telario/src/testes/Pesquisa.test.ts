/** @vitest-environment jsdom */
import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, test, vi } from "vitest";
import Pesquisa from "../componentes/Pesquisa";

(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

describe("Componente Pesquisa", () => {
  test("renderiza o campo e envia o título pesquisado", () => {
    document.body.innerHTML = "";
    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);
    const buscarTitulo = vi.fn();

    act(() => {
      root.render(createElement(Pesquisa, { buscarTitulo }));
    });

    const campo = container.querySelector<HTMLInputElement>(
      'input[aria-label="Pesquisar título"]',
    );
    const botao = container.querySelector<HTMLButtonElement>(
      'button[aria-label="Pesquisar"]',
    );

    expect(campo).not.toBeNull();
    expect(campo?.placeholder).toBe("Digite um título");
    expect(botao).not.toBeNull();
    expect(botao?.type).toBe("submit");
    expect(campo?.className).toContain("form-control");

    if (campo && botao) {
      campo.value = "O Poderoso Chefão";
      act(() => {
        botao.click();
      });
      expect(buscarTitulo).toHaveBeenCalledWith("O Poderoso Chefão");
    }

    act(() => {
      root.unmount();
    });
  });
});
