import React, { useState } from "react";
import { useController } from "react-hook-form";

const UserIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const EmailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const LockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

const EyeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const EyeOffIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
    <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
    <path d="M6.61 6.61A13.52 13.52 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
    <line x1="2" x2="22" y1="2" y2="22" />
  </svg>
);

const Input = ({ control, name, type, placeholder }) => {
  const [showPassword, setShowPassword] = useState(false);

  const {
    field,
    fieldState: { error }
  } = useController({
    name,
    control,
    rules: {
      required: `${placeholder || name} is required`,
      ...(name === 'email' && {
        pattern: {
          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
          message: "invalid email address"
        }
      }),
      ...(name === 'password' && {
        minLength: {
          value: 6,
          message: "password must be at least 6 characters"
        }
      })
    }
  });

  const getIcon = () => {
    if (name.toLowerCase().includes('name')) return <UserIcon />;
    if (type === 'email') return <EmailIcon />;
    if (type === 'password') return <LockIcon />;
    return null;
  };

  const isPassword = type === 'password';
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

  return (
    <div className="mx-auto mb-5 w-full max-w-[480px] text-left">
      <div
        className={`group/input relative flex items-center rounded-xl border bg-[var(--input-bg)] shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-1px_rgba(0,0,0,0.06)] transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] focus-within:bg-[rgba(15,13,44,0.8)] ${
          error
            ? 'border-[var(--error)] focus-within:border-[var(--error)] focus-within:shadow-[0_0_0_3px_rgba(239,68,68,0.2)]'
            : 'border-[var(--card-border)] hover:border-[rgba(99,102,241,0.4)] focus-within:border-[var(--accent)] focus-within:shadow-[0_0_0_3px_var(--accent-glow)]'
        }`}
      >
        <span className="pointer-events-none absolute left-4 flex items-center justify-center text-[var(--text-secondary)] transition-colors duration-300 group-focus-within/input:text-[var(--accent)]">
          {getIcon()}
        </span>

        <input
          {...field}
          type={inputType}
          placeholder={placeholder}
          className="h-[52px] w-full border-none bg-transparent py-3 pr-4 pl-12 text-[15px] font-normal text-[var(--text-primary)] outline-none transition-all duration-300 placeholder:font-light placeholder:text-[var(--text-muted)] placeholder:opacity-80"
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            tabIndex="-1"
            className="absolute right-4 flex cursor-pointer items-center justify-center border-none bg-transparent p-0 text-[var(--text-secondary)] transition-all duration-200 hover:scale-105 hover:text-[var(--text-primary)] active:scale-95"
          >
            {showPassword ? <EyeOffIcon /> : <EyeIcon />}
          </button>
        )}
      </div>

      {error && (
        <span className="mt-1.5 ml-2 block text-[13px] font-normal text-[var(--error)] animate-[slideDown_0.2s_ease-out]">
          {error.message}
        </span>
      )}
    </div>
  );
};

export default Input;