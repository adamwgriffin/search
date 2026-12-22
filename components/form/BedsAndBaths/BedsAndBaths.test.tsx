import { render, screen, within } from "@testing-library/react";
import BedsAndBaths from "./BedsAndBaths";
import { BedBathValues } from "./BedsAndBaths";

// Return the same objects on every render, like Next.js does. A new
// URLSearchParams each time would re-run useSearchState's effect in a loop.
const mockRouter = { push: jest.fn(), replace: jest.fn() };
const mockSearchParams = new URLSearchParams();

jest.mock("next/navigation", () => ({
  useRouter: () => mockRouter,
  useSearchParams: () => mockSearchParams
}));

describe("BedsAndBaths", () => {
  it("Renders a group for each type of data", () => {
    render(<BedsAndBaths />);
    ["Beds", "Baths"].forEach((groupName) => {
      const group = screen.getByRole("group", { name: groupName });
      BedBathValues.forEach((value) => {
        expect(
          within(group).getByRole("radio", {
            name: value === 0 ? "Any" : `${value}+`
          })
        ).toBeInTheDocument();
      });
    });
  });
});
