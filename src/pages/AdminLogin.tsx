import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import iconnbg from "@/assets/iconnbg.png";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const [sendingReset, setSendingReset] = useState(false);
  const navigate = useNavigate();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && user) {
      navigate("/admin", { replace: true });
    }
  }, [user, loading, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    const { error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError) {
      setError("Invalid credentials. Access denied.");
      setSubmitting(false);
    } else {
      navigate("/admin", { replace: true });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4" style={{ cursor: "auto" }}>
      <div className="w-full max-w-sm">
        <div className="bg-card border border-border rounded-2xl p-8">
          <div className="flex justify-center mb-8">
            <img src={iconnbg} alt="Logo" className="h-12 w-auto" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-card border border-border rounded-xl px-5 py-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-all duration-300"
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-card border border-border rounded-xl px-5 py-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-all duration-300"
              required
            />

            {error && (
              <p className="text-destructive text-sm text-center">{error}</p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-primary text-primary-foreground py-4 rounded-xl text-lg font-bold uppercase tracking-[2px] hover:bg-[hsl(var(--neon-hover))] hover:shadow-[0_12px_32px_hsl(var(--primary)/0.35)] transition-all duration-300 disabled:opacity-50"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              {submitting ? "LOGGING IN..." : "LOGIN"}
            </button>
          </form>

          <div className="mt-4 text-center">
            {resetSent ? (
              <p className="text-emerald-400 text-xs">Reset link sent! Check your inbox.</p>
            ) : (
              <button
                onClick={async () => {
                  if (!email) {
                    setError("Enter your email first.");
                    return;
                  }
                  setSendingReset(true);
                  setError("");
                  const { error } = await supabase.auth.resetPasswordForEmail(email, {
                    redirectTo: `https://draeportfolio.lovable.app/reset-password`,
                  });
                  setSendingReset(false);
                  if (error) {
                    setError(error.message);
                  } else {
                    setResetSent(true);
                  }
                }}
                disabled={sendingReset}
                className="text-xs text-muted-foreground hover:text-primary transition-colors"
              >
                {sendingReset ? "Sending..." : "Forgot password?"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
