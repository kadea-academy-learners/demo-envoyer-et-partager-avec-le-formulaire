import { Link, useSearchParams } from "react-router";

export default function Merci() {
  const [searchParams] = useSearchParams();
  const numero = searchParams.get("numero");
  return (
    <section className="detail">
      <h1>Merci, ta table est réservée !</h1>
      {numero && <p>Numéro de réservation : <strong>{numero}</strong></p>}
      <p>Le restaurant te confirmera ta réservation par SMS.</p>
      <Link to="/" className="bouton">
        Retour aux restaurants
      </Link>
    </section>
  );
}
