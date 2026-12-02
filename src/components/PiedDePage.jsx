const annee = new Date().getFullYear();

export default function PiedDePage() {
  return (
    <footer className="pied">
      <p>Kin Resto · Les bonnes tables de Kinshasa · {annee}</p>
    </footer>
  );
}
