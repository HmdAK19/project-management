import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";

import "../i18n/config";
import { NotFoundPage } from "./NotFoundPage";

describe("NotFoundPage", () => {
  it("offers a way back to the project list", () => {
    render(
      <MemoryRouter initialEntries={["/missing-page"]}>
        <Routes>
          <Route path="*" element={<NotFoundPage />} />
          <Route path="/projects/all" element={<div>Project list</div>} />
        </Routes>
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", {
        name: "این صفحه در فضای کاری پیدا نشد",
      }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "بازگشت به پروژه‌ها" }));

    expect(screen.getByText("Project list")).toBeInTheDocument();
  });
});
