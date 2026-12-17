import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, expect, it, vi } from "vitest";
import { api } from "@/api/client";
import { QueryProvider } from "@/shared/providers/query-provider";
import { HealthStatus } from "./health-status";

vi.mock("@/api/client", () => ({ api: { GET: vi.fn() } }));
const get = vi.mocked(api.GET);
const ok = { data: { status: "ok" } } as never;
const down = { error: undefined } as never;

beforeEach(() => {
  get.mockReset();
});

const renderStatus = () => render(<HealthStatus />, { wrapper: QueryProvider });

it("menampilkan status terhubung", async () => {
  get.mockResolvedValue(ok);
  renderStatus();
  expect(await screen.findByText("API terhubung")).toBeInTheDocument();
});

it("menampilkan kegagalan dan bisa dicoba lagi", async () => {
  get.mockResolvedValueOnce(down).mockResolvedValueOnce(ok);
  renderStatus();
  fireEvent.click(await screen.findByRole("button", { name: "Coba lagi" }));
  expect(await screen.findByText("API terhubung")).toBeInTheDocument();
});
