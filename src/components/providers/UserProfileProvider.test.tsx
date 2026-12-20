// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { UserProfileProvider, useUserProfile } from "./UserProfileProvider";

const ROLE_KEY = "mavie.profile.role";

function Harness() {
  const { role, setRole } = useUserProfile();
  return (
    <div>
      <span data-testid="role">{role}</span>
      <button onClick={() => setRole("طالب طب الأسنان – السنة السادسة")}>set</button>
      <button onClick={() => setRole("")}>clear</button>
    </div>
  );
}

beforeEach(() => {
  cleanup();
  localStorage.clear();
});

describe("UserProfileProvider role", () => {
  it("defaults to empty so consumers fall back to the localized default", () => {
    render(
      <UserProfileProvider>
        <Harness />
      </UserProfileProvider>,
    );
    expect(screen.getByTestId("role").textContent).toBe("");
  });

  it("persists a custom role to localStorage and exposes it", async () => {
    const user = userEvent.setup();
    render(
      <UserProfileProvider>
        <Harness />
      </UserProfileProvider>,
    );
    await user.click(screen.getByText("set"));
    expect(screen.getByTestId("role").textContent).toBe("طالب طب الأسنان – السنة السادسة");
    expect(localStorage.getItem(ROLE_KEY)).toBe("طالب طب الأسنان – السنة السادسة");
  });

  it("loads a stored role on mount (survives reload / re-login)", () => {
    localStorage.setItem(ROLE_KEY, "طالب طب الأسنان – السنة السادسة");
    render(
      <UserProfileProvider>
        <Harness />
      </UserProfileProvider>,
    );
    expect(screen.getByTestId("role").textContent).toBe("طالب طب الأسنان – السنة السادسة");
  });

  it("clearing the role removes it from storage (reverts to localized default)", async () => {
    localStorage.setItem(ROLE_KEY, "X");
    const user = userEvent.setup();
    render(
      <UserProfileProvider>
        <Harness />
      </UserProfileProvider>,
    );
    await user.click(screen.getByText("clear"));
    expect(localStorage.getItem(ROLE_KEY)).toBeNull();
    expect(screen.getByTestId("role").textContent).toBe("");
  });
});
