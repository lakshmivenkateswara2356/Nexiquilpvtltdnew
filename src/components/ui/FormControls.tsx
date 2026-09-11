import React from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

const baseInputStyles =
  'w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-all duration-300 focus:border-aqua-400/50 focus:bg-white/[0.05] focus:ring-2 focus:ring-aqua-400/20';

export function FormField({
  label,
  children,
  className = '',
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-400">
        {label}
      </span>
      {children}
    </label>
  );
}

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={`${baseInputStyles} ${props.className ?? ''}`}
    />
  );
}

export function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={`${baseInputStyles} resize-none ${props.className ?? ''}`}
    />
  );
}

export function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...props}
      className={`${baseInputStyles} appearance-none bg-[length:1.25rem] bg-[right_0.75rem_center] bg-no-repeat pr-10 ${
        props.className ?? ''
      }`}
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' fill='none' stroke='%2394a3b8' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 8l4 4 4-4'/%3E%3C/svg%3E")`,
        ...props.style,
      }}
    >
      {props.children}
    </select>
  );
}

export function SubmitButton({
  status,
  idleLabel = 'Submit application',
  loadingLabel = 'Sending...',
}: {
  status: 'idle' | 'loading' | 'success' | 'error';
  idleLabel?: string;
  loadingLabel?: string;
}) {
  return (
    <button
      type="submit"
      disabled={status === 'loading' || status === 'success'}
      className="btn-glow group flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-70"
    >
      {status === 'loading' ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" /> {loadingLabel}
        </>
      ) : status === 'success' ? (
        <>
          <CheckCircle2 className="h-4 w-4" /> Submitted
        </>
      ) : (
        <>
          <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          {idleLabel}
        </>
      )}
    </button>
  );
}

export function FormStatusMessage({
  status,
  errorMsg,
}: {
  status: 'idle' | 'loading' | 'success' | 'error';
  errorMsg?: string;
}) {
  if (status === 'success') {
    return (
      <div className="mt-4 flex items-start gap-3 rounded-xl border border-aqua-400/30 bg-aqua-400/10 p-4 text-sm text-aqua-100 animate-fade-in">
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-aqua-400" />
        <span>Thanks! We received your submission and will be in touch within a few business days.</span>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="mt-4 flex items-start gap-3 rounded-xl border border-red-400/30 bg-red-400/10 p-4 text-sm text-red-200 animate-fade-in">
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
        <span>{errorMsg || 'Something went wrong. Please try again.'}</span>
      </div>
    );
  }

  return null;
}
