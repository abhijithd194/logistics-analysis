import { AlertCircle } from 'lucide-react';

export default function AlertMessage({ message, type = "error", className = "" }) {
  if (!message) return null;

  const styles = {
    error: "bg-red-500/10 border-red-500/20 text-red-400",
    success: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
    info: "bg-blue-500/10 border-blue-500/20 text-blue-400",
  };

  return (
    <div className={`mb-6 p-4 rounded-xl border flex items-start gap-3 animate-in fade-in slide-in-from-top-2 ${styles[type]} ${className}`}>
      <AlertCircle size={20} className="shrink-0 mt-0.5" />
      <p className="text-sm font-medium leading-relaxed">{message}</p>
    </div>
  );
}
