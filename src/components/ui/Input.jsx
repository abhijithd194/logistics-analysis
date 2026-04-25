import { forwardRef } from 'react';

const Input = forwardRef(({ icon: Icon, error, className = '', containerClassName = '', ...props }, ref) => {
  return (
    <div className={`relative group ${containerClassName}`}>
      {Icon && (
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500 group-focus-within:text-indigo-400 transition-colors duration-300">
          <Icon size={18} />
        </div>
      )}
      <input
        ref={ref}
        className={`w-full ${Icon ? 'pl-11' : 'pl-4'} pr-4 py-3.5 bg-slate-900/50 border ${
          error 
            ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500/20' 
            : 'border-slate-700 focus:border-indigo-500 focus:ring-indigo-500/20'
        } rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-4 transition-all duration-300 tracking-wide ${className}`}
        {...props}
      />
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
