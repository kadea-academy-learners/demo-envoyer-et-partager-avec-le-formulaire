export default function Chargement({ message = "Chargement…" }) {
  return (
    <p className="chargement" role="status">
      <span className="rond" aria-hidden="true" />
      {message}
    </p>
  );
}
