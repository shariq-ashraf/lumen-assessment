"use client";
import { useCallback, useEffect, useState } from "react";
import { X } from "lucide-react";

export function Modal({ open, title, onClose, children }: { open: boolean; title: string; onClose: () => void; children: React.ReactNode }) {
  useEffect(() => { const f = (e: KeyboardEvent) => e.key === "Escape" && onClose(); addEventListener("keydown", f); return () => removeEventListener("keydown", f); }, [onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()} className="card w-full max-w-md p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between"><h2 className="text-lg font-semibold dark:text-white">{title}</h2><button onClick={onClose} aria-label="Close"><X size={18} className="text-slate-500" /></button></div>
        {children}
      </div>
    </div>);
}

export function Badge({ tone, children }: { tone: "green" | "gray" | "blue" | "amber"; children: React.ReactNode }) {
  const c = { green: "bg-emerald-100 text-emerald-700", gray: "bg-slate-200 text-slate-600", blue: "bg-sky-100 text-sky-700", amber: "bg-amber-100 text-amber-700" }[tone];
  return <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${c}`}>{children}</span>;
}

export function useToast() {
  const [msg, setMsg] = useState<string | null>(null);
  const show = useCallback((m: string) => { setMsg(m); setTimeout(() => setMsg(null), 2500); }, []);
  const node = msg ? <div role="status" className="fixed bottom-5 right-5 z-[60] rounded-lg bg-ink px-4 py-3 text-sm font-medium text-white shadow-lg">{msg}</div> : null;
  return { show, node };
}

export function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (<label className="block text-sm font-medium text-slate-700 dark:text-slate-200">{label}<div className="mt-1">{children}</div>{error && <p className="mt-1 text-xs text-red-600">{error}</p>}</label>);
}
