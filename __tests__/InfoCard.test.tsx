import { render, screen } from "@testing-library/react";
import InfoCard from "@/components/InfoCard";

describe("InfoCard", () => {
  it("explains what the site lets visitors do", () => {
    render(<InfoCard />);

    expect(screen.getByText(/what you can do here/i)).toBeInTheDocument();
    expect(screen.getByText("Connect")).toBeInTheDocument();
    expect(screen.getByText("View")).toBeInTheDocument();
    expect(screen.getByText("Send")).toBeInTheDocument();
  });
});
