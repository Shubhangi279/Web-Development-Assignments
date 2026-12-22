import { Link } from "react-router-dom";
import StateMessage from "../components/StateMessage";

export default function NotFoundPage() {
  return (
    <main className="container">
      <StateMessage title="404 – Page not found" message="That page doesn't exist." />
      <p style={{ textAlign: "center" }}>
        <Link to="/" className="btn">Go home</Link>
      </p>
    </main>
  );
}