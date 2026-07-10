import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "../app/page";

describe("Home page", () => {
  it("renders initial school system screen", () => {
    render(<Home />);

    expect(screen.getByRole("heading", { name: "Sistema Escolar" })).toBeInTheDocument();
    expect(screen.getByText("Proyecto inicializado correctamente")).toBeInTheDocument();
    expect(screen.getByText("NestJS")).toBeInTheDocument();
    expect(screen.getByText("Next.js")).toBeInTheDocument();
    expect(screen.getByText("PostgreSQL")).toBeInTheDocument();
    expect(screen.getByText("Prisma")).toBeInTheDocument();
    expect(screen.getByText("Siguiente fase: autenticación")).toBeInTheDocument();
  });
});

