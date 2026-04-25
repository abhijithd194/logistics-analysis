import { Loader2 } from 'lucide-react';

export default function Button({ 
  children, 
  isLoading, 
  loadingText = "Loading...", 
  className = "", 
  variant = "primary",
  ...props 
}) {
  const baseStyles = "w-full py-3.5 px-4 font-semibold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 focus:outline-none focus:ring-4";
  
  const variants = {
    primary: "bg-indigo-500 hover:bg-indigo-600 disabled:bg-indigo-500/50 text-white shadow-lg shadow-indigo-500/25 focus:ring-indigo-500/30",
    secondary: "bg-slate-700 hover:bg-slate-600 disabled:bg-slate-700/50 text-white shadow-lg shadow-slate-900/50 focus:ring-slate-500/30"
  };

  return (
    <button
      disabled={isLoading || props.disabled}
      className={`${baseStyles} ${variants[variant]} ${isLoading ? 'cursor-not-allowed' : ''} ${className}`}
      {...props}
    >
      {isLoading ? (
        <>
          <Loader2 size={20} className="animate-spin" />
          <span>{loadingText}</span>
        </>
      ) : (
        children
      )}
    </button>
  );
}
