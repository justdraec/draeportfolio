import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import iconnbg from "@/assets/iconnbg.png";

const ResetPassword = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [isRecovery, setIsRecovery] = useState(false);
  const [checking, setChecking] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Check hash params (Supabase default)
    const hashParams = new URLSearchParams(window.location.hash.substring(1));
    if (hashParams.get("type") === "recovery") {
      setIsRecovery(true);
      setChecking(false);
    }

    // Check query params (fallback)
    const queryParams = new URLSearchParams(window.location.search);
    if (queryParams.get("type") === "recovery") {
      setIsRecovery(true);
      setChecking(false);
    }

    // Listen for PASSWORD_RECOVERY event from Supabase auth
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") {
        setIsRecovery(true);
        setChecking(false);
      }
    });

    // Give a few seconds for the auth event to fire before showing "invalid link"
    const timeout = setTimeout(() => setChecking(false), 3000);

    return () => {
      subscription.unsubscribe();
      clearTimeout(timeout);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setSubmitting(true);
    const { error: updateError } = await supabase.auth.updateUser({ password });

    if (updateError) {
      setError(updateError.message);
      setSubmitting(false);
    } else {
      setSuccess(true);
      setTimeout(() => navigate("/admin", { replace: true }), 2000);
    }
  };

  if (checking) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4" style={{ cursor: "auto" }}>
        <div className="w-full max-w-sm text-center">
          <div className="bg-card border border-border rounded-2xl p-8 space-y-4">
            <img src={iconnbg} alt="Logo" className="h-12 w-auto mx-auto" />
            <p className="text-muted-foreground text-sm">Verifying reset link...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!isRecovery) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4" style={{ cursor: "auto" }}>
        <div className="w-full max-w-sm text-center">
          <div className="bg-card border border-border rounded-2xl p-8 space-y-4">
            <img src={iconnbg} alt="Logo" className="h-12 w-auto mx-auto" />
            <p className="text-muted-foreground text-sm">
              Invalid or expired reset link. Please request a new one.
            </p>
            <button
              onClick={() => navigate("/admin/login")}
              className="w-full bg-primary text-primary-foreground py-3 rounded-xl text-sm font-semibold uppercase tracking-[1px] hover:bg-[hsl(var(--neon-hover))] transition-all duration-300"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              Back to Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4" style={{ cursor: "auto" }}>
      <div className="w-full max-w-sm">
        <div className="bg-card border border-border rounded-2xl p-8">
          <div className="flex justify-center mb-6">
            <img src={iconnbg} alt="Logo" className="h-12 w-auto" />
          </div>
          <h1
            className="text-center text-xl tracking-[2px] uppercase text-primary mb-6"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            Set New Password
          </h1>

          {success ? (
            <div className="text-center space-y-2">
              <p className="text-emerald-400 text-sm font-medium">Password updated successfully!</p>
              <p className="text-muted-foreground text-xs">Redirecting to dashboard...</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="password"
                placeholder="New password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-card border border-border rounded-xl px-5 py-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-all duration-300"
                required
              />
              <input
                type="password"
                placeholder="Confirm new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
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
                {submitting ? "UPDATING..." : "UPDATE PASSWORD"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
