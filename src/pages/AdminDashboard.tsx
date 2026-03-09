import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import iconnbg from "@/assets/iconnbg.png";
import { Search, Eye, Mail, CheckCheck, Trash2, X, KeyRound } from "lucide-react";
import CMSEditor from "@/components/admin/CMSEditor";
import ThemeToggle from "@/components/ThemeToggle";

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string | null;
  message: string;
  status: string;
  created_at: string;
}

const statusColors: Record<string, string> = {
  new: "bg-primary text-primary-foreground",
  read: "bg-muted text-muted-foreground",
  replied: "bg-emerald-500/20 text-emerald-400",
};

const AdminDashboard = () => {
  const { user, loading, signOut } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [activeTab, setActiveTab] = useState<"leads" | "content">("leads");
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [viewMessage, setViewMessage] = useState<ContactMessage | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && !user) {
      navigate("/admin/login", { replace: true });
    }
  }, [user, loading, navigate]);

  const fetchMessages = useCallback(async () => {
    const { data, error } = await supabase
      .from("contact_messages")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      toast({ title: "Error", description: "Failed to load messages", variant: "destructive" });
    } else {
      setMessages((data as ContactMessage[]) || []);
    }
  }, [toast]);

  useEffect(() => {
    if (user) fetchMessages();
  }, [user, fetchMessages]);

  const updateStatus = async (id: string, status: string) => {
    const { error } = await supabase
      .from("contact_messages")
      .update({ status } as any)
      .eq("id", id);
    if (!error) {
      setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, status } : m)));
      if (viewMessage?.id === id) setViewMessage((prev) => prev ? { ...prev, status } : null);
    }
  };

  const handleView = (msg: ContactMessage) => {
    setViewMessage(msg);
    if (msg.status === "new") updateStatus(msg.id, "read");
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    const { error } = await supabase.from("contact_messages").delete().eq("id", deleteId);
    if (!error) {
      setMessages((prev) => prev.filter((m) => m.id !== deleteId));
      toast({ title: "Deleted", description: "Message removed." });
    }
    setDeleteId(null);
  };

  const handleLogout = async () => {
    await signOut();
    navigate("/admin/login", { replace: true });
  };

  const handleResetPassword = async () => {
    if (!user?.email) return;
    const { error } = await supabase.auth.resetPasswordForEmail(user.email, {
      redirectTo: `https://draeportfolio.lovable.app/reset-password`,
    });
    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Reset email sent", description: "Check your inbox for the password reset link." });
    }
  };

  const filtered = messages.filter((m) => {
    const matchesSearch =
      !search ||
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.email.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || m.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const counts = {
    total: messages.length,
    new: messages.filter((m) => m.status === "new").length,
    read: messages.filter((m) => m.status === "read").length,
    replied: messages.filter((m) => m.status === "replied").length,
  };

  if (loading || !user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background" style={{ cursor: "auto" }}>
      {/* Top Bar */}
      <header className="border-b border-border px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img src={iconnbg} alt="Logo" className="h-8 w-auto" />
          <h1
            className="text-2xl tracking-[3px] uppercase text-primary"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            Admin CRM
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button
            onClick={handleResetPassword}
            title="Reset Password"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors border border-border rounded-lg px-3 py-2 flex items-center gap-2"
          >
            <KeyRound className="h-4 w-4" />
            <span className="hidden sm:inline">Reset Password</span>
          </button>
          <button
            onClick={handleLogout}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors border border-border rounded-lg px-4 py-2"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Tab Navigation */}
      <div className="border-b border-border px-6">
        <div className="flex gap-0">
          {(["leads", "content"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-3 text-sm font-semibold uppercase tracking-wider border-b-2 transition-colors ${
                activeTab === tab
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab === "leads" ? "Leads" : "Content"}
            </button>
          ))}
        </div>
      </div>

      <main className="p-6 max-w-7xl mx-auto space-y-6">
        {activeTab === "content" ? (
          <CMSEditor />
        ) : (
          <>
            {/* Stat Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "Total Messages", value: counts.total },
                { label: "New", value: counts.new },
                { label: "Read", value: counts.read },
                { label: "Replied", value: counts.replied },
              ].map((stat) => (
                <div key={stat.label} className="bg-card border border-border rounded-xl p-5">
                  <p className="text-muted-foreground text-xs uppercase tracking-wider mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold text-foreground" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>{stat.value}</p>
                </div>
              ))}
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  placeholder="Search by name or email..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-card border border-border rounded-xl pl-10 pr-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-all"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-card border border-border rounded-xl px-4 py-3 text-sm text-foreground focus:border-primary focus:outline-none transition-all"
              >
                <option value="all">All</option>
                <option value="new">New</option>
                <option value="read">Read</option>
                <option value="replied">Replied</option>
              </select>
            </div>

            {/* Messages Table */}
            <div className="bg-card border border-border rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border text-left">
                      <th className="px-5 py-3 text-muted-foreground font-medium text-xs uppercase tracking-wider">Name</th>
                      <th className="px-5 py-3 text-muted-foreground font-medium text-xs uppercase tracking-wider">Email</th>
                      <th className="px-5 py-3 text-muted-foreground font-medium text-xs uppercase tracking-wider hidden md:table-cell">Date</th>
                      <th className="px-5 py-3 text-muted-foreground font-medium text-xs uppercase tracking-wider">Status</th>
                      <th className="px-5 py-3 text-muted-foreground font-medium text-xs uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="px-5 py-12 text-center text-muted-foreground">No messages found.</td>
                      </tr>
                    ) : (
                      filtered.map((msg) => (
                        <tr key={msg.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                          <td className="px-5 py-4 font-medium text-foreground">{msg.name}</td>
                          <td className="px-5 py-4 text-muted-foreground">{msg.email}</td>
                          <td className="px-5 py-4 text-muted-foreground hidden md:table-cell">{new Date(msg.created_at).toLocaleDateString()}</td>
                          <td className="px-5 py-4">
                            <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${statusColors[msg.status] || ""}`}>{msg.status}</span>
                          </td>
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-2">
                              <button onClick={() => handleView(msg)} title="View" className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"><Eye className="h-4 w-4" /></button>
                              <a href={`mailto:${msg.email}?subject=Re: ${encodeURIComponent(msg.subject || "Your Inquiry")}`} title="Reply" className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"><Mail className="h-4 w-4" /></a>
                              <button onClick={() => updateStatus(msg.id, "replied")} title="Mark as Replied" className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"><CheckCheck className="h-4 w-4" /></button>
                              <button onClick={() => setDeleteId(msg.id)} title="Delete" className="p-1.5 rounded-lg hover:bg-destructive/20 transition-colors text-muted-foreground hover:text-destructive"><Trash2 className="h-4 w-4" /></button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </main>

      {/* View Modal */}
      {viewMessage && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4" onClick={() => setViewMessage(null)}>
          <div className="bg-card border border-border rounded-2xl w-full max-w-lg p-6 space-y-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-foreground">Message Details</h2>
              <button onClick={() => setViewMessage(null)} className="text-muted-foreground hover:text-foreground"><X className="h-5 w-5" /></button>
            </div>
            <div className="space-y-3 text-sm">
              <div><span className="text-muted-foreground">Name:</span> <span className="text-foreground ml-2">{viewMessage.name}</span></div>
              <div><span className="text-muted-foreground">Email:</span> <span className="text-foreground ml-2">{viewMessage.email}</span></div>
              {viewMessage.subject && <div><span className="text-muted-foreground">Subject:</span> <span className="text-foreground ml-2">{viewMessage.subject}</span></div>}
              <div><span className="text-muted-foreground">Date:</span> <span className="text-foreground ml-2">{new Date(viewMessage.created_at).toLocaleString()}</span></div>
              <div><span className="text-muted-foreground">Status:</span> <span className={`ml-2 inline-block px-2 py-0.5 rounded-full text-xs font-semibold uppercase ${statusColors[viewMessage.status]}`}>{viewMessage.status}</span></div>
              <div className="pt-2 border-t border-border">
                <p className="text-muted-foreground mb-1">Message:</p>
                <p className="text-foreground whitespace-pre-wrap">{viewMessage.message}</p>
              </div>
            </div>
            <a
              href={`mailto:${viewMessage.email}?subject=Re: ${encodeURIComponent(viewMessage.subject || "Your Inquiry")}`}
              className="block w-full text-center bg-primary text-primary-foreground py-3 rounded-xl text-sm font-semibold uppercase tracking-[1px] hover:bg-[hsl(var(--neon-hover))] transition-all duration-300"
            >
              Reply via Email
            </a>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {deleteId && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4" onClick={() => setDeleteId(null)}>
          <div className="bg-card border border-border rounded-2xl w-full max-w-sm p-6 space-y-4" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-lg font-bold text-foreground">Delete Message</h2>
            <p className="text-sm text-muted-foreground">Are you sure you want to delete this message? This cannot be undone.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteId(null)} className="flex-1 border border-border rounded-xl py-3 text-sm text-foreground hover:bg-muted transition-colors">Cancel</button>
              <button onClick={handleDelete} className="flex-1 bg-destructive text-destructive-foreground rounded-xl py-3 text-sm font-semibold hover:bg-destructive/80 transition-colors">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
