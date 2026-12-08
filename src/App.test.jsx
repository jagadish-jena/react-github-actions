
import { render, screen, cleanup } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import "@testing-library/jest-dom/vitest";
import App from "./App";

afterEach(() => {
  cleanup();
});

test("renders the main heading", () => {
  render(<App />);

  const heading = screen.getByRole("heading", {
    level: 1,
    name: /good morning, lets start the meeting/i,
  });

  expect(heading).toBeInTheDocument();
});

test("renders the subheading", () => {
  render(<App />);

  const subheading = screen.getByRole("heading", {
    level: 2,
    name: /i am jagadish jena/i,
  });

  expect(subheading).toBeInTheDocument();
});
