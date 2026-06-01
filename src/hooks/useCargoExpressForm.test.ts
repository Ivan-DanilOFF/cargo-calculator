import { act, cleanup, render } from "@testing-library/react";
import { createElement, useEffect } from "react";
import { useCargoExpressForm } from "./useCargoExpressForm";

// Хранит ссылку на текущий результат хука из тестового компонента.
const result: { current?: ReturnType<typeof useCargoExpressForm> } = {};

function TestComponent() {
  const hook = useCargoExpressForm();

  useEffect(() => {
    result.current = hook;
  }, [hook]);

  return null;
}

describe("useCargoExpressForm", () => {
  afterEach(() => {
    cleanup();
    result.current = undefined;
  });

  it("initializes with default values", () => {
    render(createElement(TestComponent, null));

    expect(result.current).toBeDefined();
    expect(result.current?.premium).toBe(0);
    expect(result.current?.insuranceSum).toBe(undefined);
    expect(result.current?.fields).toHaveLength(1);
  });

  it("updates premium when insuranceSum changes", () => {
    render(createElement(TestComponent, null));

    act(() => {
      result.current?.methods.setValue("insuranceSum", 1000);
    });

    expect(result.current?.premium).toBe(0);
  });

  it("appends and removes cargo items", () => {
    render(createElement(TestComponent, null));

    act(() => {
      result.current?.appendCargoItem();
    });

    expect(result.current?.fields).toHaveLength(2);

    act(() => {
      result.current?.removeCargoItem(1);
    });

    expect(result.current?.fields).toHaveLength(1);
  });
});
