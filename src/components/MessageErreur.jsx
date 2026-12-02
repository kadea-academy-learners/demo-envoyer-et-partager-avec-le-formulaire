export default function MessageErreur({ message, onReessayer }) {
  return (
    <div className="erreur" role="alert">
      <p>{message}</p>
      {onReessayer && (
        <button type="button" className="bouton" onClick={onReessayer}>
          Réessayer
        </button>
      )}
    </div>
  );
}
