import {
  createFileRoute,
  useLocation,
  useNavigate,
  useSearch,
} from "@tanstack/react-router";
import * as React from "react";

export const Route = createFileRoute("/")({
  component: HomeComponent,
});

function HomeComponent() {
  const search = useSearch({ strict: false });
  const locationSearch = useLocation({
    select(state) {
      return state.search;
    },
  });
  const navigate = useNavigate();
  // @ts-expect-error: untyped
  const valueFromSearch = search.value;
  // @ts-expect-error: untyped
  const valueFromLocationSearch = locationSearch.value;

  const handleChange = (value: string) => {
    // @ts-expect-error: untyped
    navigate({ search: { value } });
  };

  return (
    <div
      className="p-2"
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "8px",
        width: "500px",
      }}
    >
      <h3>Cursor jumps when using useSearch</h3>
      <label>
        useSearch - Cursor jump:
        <br />
        <input
          style={{ border: "1px solid red" }}
          value={valueFromSearch}
          onChange={(e) => handleChange(e.target.value)}
        />
      </label>
      <label>
        useLocation select Search - Stable cursor:
        <br />
        <input
          style={{ border: "1px solid green" }}
          value={valueFromLocationSearch}
          onChange={(e) => handleChange(e.target.value)}
        />
      </label>
    </div>
  );
}
