import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import type { Project } from "@features/projects/types";

import { CollapsedProjectSwitcher } from "./CollapsedProjectSwitcher";

const projects: Project[] = [
  {
    id: "project-1",
    name: "Website redesign",
    key: "WEB",
    category: "Product",
    rgb: "#635BFF",
  },
  {
    id: "project-2",
    name: "Mobile application",
    key: "APP",
    category: "Product",
    rgb: "#0F9D8A",
  },
];

describe("CollapsedProjectSwitcher", () => {
  it("shows the active project identity and selects a project from the menu", async () => {
    const user = userEvent.setup();
    const onSelectProject = vi.fn();
    const onAfterSelect = vi.fn();

    render(
      <CollapsedProjectSwitcher
        isRtl={false}
        projects={projects}
        activeProject={projects[0] ?? null}
        activeProjectLabel="Active project"
        onSelectProject={onSelectProject}
        onAfterSelect={onAfterSelect}
      />,
    );

    await user.click(
      screen.getByRole("button", {
        name: "Active project: Website redesign",
      }),
    );
    await user.click(screen.getByRole("menuitem", { name: /Mobile application/ }));

    expect(onSelectProject).toHaveBeenCalledWith("project-2");
    expect(onAfterSelect).toHaveBeenCalledOnce();
  });
});
