const paths = {
  right: "M3.5 12h17M13 4.5l7.5 7.5-7.5 7.5",
  left: "M20.5 12h-17M11 4.5 3.5 12l7.5 7.5",
  up: "M12 20.5v-17M4.5 11 12 3.5l7.5 7.5",
  down: "M12 3.5v17M4.5 13l7.5 7.5 7.5-7.5",
  external: "M5 19 19 5M6 5h13v13",
};

export default function Arrow({ direction = "external" }) {
  return (
    <svg
      className={"arrow arrow-" + direction}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[direction]} />
    </svg>
  );
}
