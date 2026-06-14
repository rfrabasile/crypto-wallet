import { truncateAddress } from "@/lib/format";

describe("truncateAddress", () => {
  it("shortens a long address to the first and last characters", () => {
    expect(truncateAddress("0x1234567890abcdef1234567890abcdef12345678")).toBe(
      "0x1234…5678"
    );
  });

  it("returns short values unchanged", () => {
    expect(truncateAddress("0x1234")).toBe("0x1234");
  });

  it("returns an empty string for empty input", () => {
    expect(truncateAddress("")).toBe("");
  });

  it("supports a custom number of visible characters", () => {
    expect(truncateAddress("0x1234567890abcdef1234567890abcdef12345678", 6)).toBe(
      "0x123456…345678"
    );
  });
});
