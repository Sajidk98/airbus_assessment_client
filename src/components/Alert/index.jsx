import "./index.css";

function Alert({ type = "success", message, onClose }) {
  if (!message) return null;

  return (
    <div className={`alert ${type}`}>
      <span>{message}</span>
      <button onClick={onClose}>×</button>
    </div>
  );
}

export default Alert;