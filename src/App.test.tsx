import React from "react";
import { render, screen } from "@testing-library/react";
import App from "./App";

test("affiche le titre principal", () => {
  render(<App />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/Édition/);
});
