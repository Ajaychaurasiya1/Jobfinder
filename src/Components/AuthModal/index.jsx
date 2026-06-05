import { useState, useEffect } from "react";
import Modal from "../Modal/index";
import { useAuth } from "../../context/AuthContext";

const inputClass =
  "w-full py-2.5 px-4 bg-slate-800/80 text-slate-200 text-sm rounded-lg border border-slate-700 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-colors";

const AuthModal = ({ open, onClose, initialMode = "signin", onSuccess }) => {
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = useState(initialMode);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (open) setMode(initialMode);
  }, [open, initialMode]);

  const resetForm = () => {
    setForm({ name: "", email: "", password: "", confirmPassword: "" });
    setError("");
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (mode === "signup") {
      if (!form.name.trim()) {
        setError("Please enter your full name.");
        return;
      }
      if (form.password.length < 6) {
        setError("Password must be at least 6 characters.");
        return;
      }
      if (form.password !== form.confirmPassword) {
        setError("Passwords do not match.");
        return;
      }
    }

    setLoading(true);
    try {
      if (mode === "signup") {
        await signUp(form.name.trim(), form.email.trim(), form.password);
      } else {
        await signIn(form.email.trim(), form.password);
      }
      resetForm();
      onSuccess?.();
      onClose();
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setError("");
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title={mode === "signup" ? "Create Account" : "Sign In"}
    >
      <p className="text-sm text-slate-400 mb-5">
        {mode === "signup"
          ? "Create a local account to post jobs. Data is saved in your browser."
          : "Sign in with your local email and password."}
      </p>

      <div className="flex gap-2 p-1 mb-5 bg-slate-800/60 rounded-lg border border-slate-700">
        <button
          type="button"
          onClick={() => switchMode("signin")}
          className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${
            mode === "signin"
              ? "bg-violet-600 text-white"
              : "text-slate-400 hover:text-white"
          }`}
        >
          Sign In
        </button>
        <button
          type="button"
          onClick={() => switchMode("signup")}
          className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${
            mode === "signup"
              ? "bg-violet-600 text-white"
              : "text-slate-400 hover:text-white"
          }`}
        >
          Sign Up
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {mode === "signup" && (
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">
              Full Name
            </label>
            <input
              type="text"
              className={inputClass}
              placeholder="John Doe"
              value={form.name}
              onChange={handleChange("name")}
              required
            />
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1.5">
            Email
          </label>
          <input
            type="email"
            className={inputClass}
            placeholder="you@company.com"
            value={form.email}
            onChange={handleChange("email")}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1.5">
            Password
          </label>
          <input
            type="password"
            className={inputClass}
            placeholder="••••••••"
            value={form.password}
            onChange={handleChange("password")}
            required
            minLength={6}
          />
        </div>

        {mode === "signup" && (
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">
              Confirm Password
            </label>
            <input
              type="password"
              className={inputClass}
              placeholder="••••••••"
              value={form.confirmPassword}
              onChange={handleChange("confirmPassword")}
              required
              minLength={6}
            />
          </div>
        )}

        {error && (
          <p className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-violet-600 hover:bg-violet-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition-colors"
        >
          {loading
            ? "Please wait..."
            : mode === "signup"
              ? "Create Account"
              : "Sign In"}
        </button>
      </form>
    </Modal>
  );
};

export default AuthModal;
