const H = "#333D79";
const HMUTED = `${H}80`;

export function Footer() {
  return (
    <footer
      className="w-full border-t"
      style={{ backgroundColor: "#FAEBEF", borderColor: `${H}18` }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-center px-6 py-6">
        <p className="text-sm" style={{ color: HMUTED }}>
          Built by{" "}
          <span className="font-semibold" style={{ color: H }}>
            Zyverra Labs
          </span>
        </p>
      </div>
    </footer>
  );
}
