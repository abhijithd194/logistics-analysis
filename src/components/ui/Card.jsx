export function Card({ children, className = '' }) {
  return (
    <div className={`bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden ${className}`}>
      {children}
    </div>
  );
}

export function CardHeader({ title, icon: Icon, action }) {
  return (
    <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
      <div className="flex items-center gap-3">
        {Icon && (
          <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
            <Icon size={18} />
          </div>
        )}
        <h3 className="text-lg font-bold text-slate-900">{title}</h3>
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}

export function CardContent({ children, className = '' }) {
  return <div className={`p-6 ${className}`}>{children}</div>;
}
