import { useContext } from "react";

import { Button } from "@mui/material";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { ToastContext } from "./ToastContext";
import { ToastProvider } from "./ToastProvider";

const TEST_NOTIFICATION_ID = "test-notification";

interface NotificationHarnessProps {
  onAction?: () => void;
  onDismiss?: () => void;
}

const NotificationHarness = ({
  onAction = () => {},
  onDismiss = () => {},
}: NotificationHarnessProps) => {
  const { dismiss, notify } = useContext(ToastContext);

  return (
    <>
      <Button
        onClick={() =>
          notify({
            id: TEST_NOTIFICATION_ID,
            message: "First message",
            duration: null,
            action: { label: "Update now", onClick: onAction },
            onDismiss,
          })
        }
      >
        Show notification
      </Button>
      <Button
        onClick={() =>
          notify({
            id: TEST_NOTIFICATION_ID,
            message: "Updated message",
            duration: null,
          })
        }
      >
        Replace notification
      </Button>
      <Button onClick={() => dismiss(TEST_NOTIFICATION_ID)}>
        Dismiss notification
      </Button>
    </>
  );
};

describe("ToastProvider", () => {
  it("replaces a notification with the same id instead of duplicating it", () => {
    render(
      <ToastProvider>
        <NotificationHarness />
      </ToastProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Show notification" }));
    fireEvent.click(
      screen.getByRole("button", { name: "Replace notification" }),
    );

    expect(screen.queryByText("First message")).not.toBeInTheDocument();
    expect(screen.getByText("Updated message")).toBeInTheDocument();
    expect(screen.getAllByRole("status")).toHaveLength(1);
  });

  it("runs an action and dismisses its notification", async () => {
    const user = userEvent.setup();
    const onAction = vi.fn();
    const onDismiss = vi.fn();
    render(
      <ToastProvider>
        <NotificationHarness onAction={onAction} onDismiss={onDismiss} />
      </ToastProvider>,
    );

    await user.click(
      screen.getByRole("button", { name: "Show notification" }),
    );
    await user.click(screen.getByRole("button", { name: "Update now" }));

    expect(onAction).toHaveBeenCalledOnce();
    expect(onDismiss).toHaveBeenCalledOnce();
    await waitFor(() =>
      expect(screen.queryByText("First message")).not.toBeInTheDocument(),
    );
  });

  it("supports programmatic dismissal", async () => {
    render(
      <ToastProvider>
        <NotificationHarness />
      </ToastProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Show notification" }));
    fireEvent.click(
      screen.getByRole("button", { name: "Dismiss notification" }),
    );

    await waitFor(() =>
      expect(screen.queryByText("First message")).not.toBeInTheDocument(),
    );
  });
});
