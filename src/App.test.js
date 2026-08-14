import { fireEvent, render, screen, within } from "@testing-library/react";
import App from "./App";

beforeEach(() => {
  window.localStorage.clear();
});

afterEach(() => {
  jest.restoreAllMocks();
});

test("renders attendance management screen with quick statistics", () => {
  render(<App />);

  expect(
    screen.getByRole("heading", {
      name: /hệ thống quản lý điểm danh lớp học/i,
    })
  ).toBeInTheDocument();
  expect(screen.getByLabelText("Quick statistics")).toHaveTextContent(
    "Tổng số bản ghi: 10"
  );
  expect(screen.getByLabelText("Quick statistics")).toHaveTextContent(
    "Đang hiển thị: 10"
  );
});

test("deletes an attendance record", () => {
  jest.spyOn(window, "confirm").mockReturnValue(true);

  render(<App />);

  expect(screen.getByText("Đỗ Anh Quân")).toBeInTheDocument();
  fireEvent.click(screen.getAllByRole("button", { name: /xóa/i })[0]);

  expect(screen.queryByText("Đỗ Anh Quân")).not.toBeInTheDocument();
  expect(screen.getByLabelText("Quick statistics")).toHaveTextContent(
    "Tổng số bản ghi: 9"
  );
});

test("clicking a status label switches the attendance status", () => {
  render(<App />);

  const firstRow = screen.getByText("Đỗ Anh Quân").closest("tr");
  expect(within(firstRow).getByText("Có mặt")).toBeInTheDocument();

  fireEvent.click(within(firstRow).getByRole("button", { name: /có mặt/i }));

  expect(within(firstRow).getByText("Vắng mặt")).toBeInTheDocument();
});
