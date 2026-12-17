import { describe, expect, it } from "vitest";
import {
  formatDate,
  formatDateTime,
  formatNumber,
  formatRupiah,
} from "./format";

describe("format id-ID", () => {
  it("menulis rupiah dan angka dengan pemisah titik", () => {
    expect(formatRupiah(1500000).replace(/\s/g, " ")).toBe("Rp 1.500.000");
    expect(formatNumber(2500)).toBe("2.500");
  });

  it("mengubah UTC ke tanggal WIB, termasuk saat berganti hari", () => {
    expect(formatDate("2026-12-16T17:30:00Z")).toBe("17/12/2026");
    expect(formatDateTime("2026-12-16T17:30:00Z")).toBe("17/12/2026 00.30 WIB");
  });
});
