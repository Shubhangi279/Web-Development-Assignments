export default function StateMessage({ title, message, onRetry }) {
  return (
    <div className="state" role="status">
      <h2>{title}</h2>
      {message && <p>{message}</p>}
      {onRetry && (
        <button className="btn" onClick={onRetry}>Try again</button>
      )}
    </div>
  );
}