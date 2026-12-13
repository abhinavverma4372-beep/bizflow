import { FormEvent, useState } from "react";
import { FlaskConical } from "lucide-react";

interface LoginScreenProps {
  onEnterDemo: () => void;
  onLogin: (email: string) => void;
}

export function LoginScreen({ onEnterDemo, onLogin }: LoginScreenProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Enter your email and password, or click Try Live Demo.");
      return;
    }
    setError("");
    onLogin(email.trim());
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-brand">BF</div>
        <p className="login-subtitle">Welcome back · BizFlow Business Management</p>

        <form onSubmit={handleSubmit}>
          <label className="field-label" htmlFor="bf-email">
            Email *
          </label>
          <input
            id="bf-email"
            type="email"
            className="field-input"
            placeholder="admin@bizflow.app"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label className="field-label" htmlFor="bf-pass">
            Password *
          </label>
          <input
            id="bf-pass"
            type="password"
            className="field-input"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && (
            <p style={{ color: "#fca5a5", fontSize: 12.5, margin: "0 0 12px" }}>{error}</p>
          )}

          <button type="submit" className="btn-primary">
            Login
          </button>
        </form>

        <div className="login-divider">or</div>

        <button type="button" className="btn-demo" onClick={onEnterDemo}>
          <FlaskConical size={16} />
          Try Live Demo
        </button>
        <p className="demo-hint">No account needed. Explore with sample data.</p>
      </div>
    </div>
  );
}
