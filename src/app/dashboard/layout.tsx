"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Menu, Moon, Search, Settings, Sparkles, Sun, Users } from "lucide-react";

const nav = [["/dashboard", "Overview", LayoutDashboard], ["/dashboard/users", "Users", Users], ["/dashboard/settings", "Settings", Settings]] as const;

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  useEffect(() => { setDark(localStorage.getItem("theme") === "dark"); }, []);
  useEffect(() => { document.documentElement.classList.toggle("dark", dark); localStorage.setItem("theme", dark ? "dark" : "light"); }, [dark]);
  useEffect(() => setOpen(false), [path]);
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {open && <div className="fixed inset-0 z-30 bg-black/40 lg:hidden" onClick={() => setOpen(false)} />}
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-ink p-5 text-white transition-transform lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <Link href="/" className="mb-8 flex items-center gap-2 text-lg font-bold"><span className="grid h-8 w-8 place-items-center rounded-lg bg-sun text-ink"><Sparkles size={16} /></span>Lumen</Link>
        <nav className="space-y-1">
          {nav.map(([href, label, Icon]) => (
            <Link key={href} href={href} className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${path === href ? "bg-white/15" : "text-white/70 hover:bg-white/10 hover:text-white"}`}><Icon size={18} />{label}</Link>))}
        </nav>
      </aside>
      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-slate-200 bg-white/90 px-4 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90">
          <button className="lg:hidden" aria-label="Open menu" onClick={() => setOpen(true)}><Menu /></button>
          <div className="relative hidden max-w-xs flex-1 sm:block"><Search size={16} className="absolute left-3 top-3 text-slate-400" /><input className="input pl-9" placeholder="Search…" aria-label="Search" /></div>
          <div className="ml-auto flex items-center gap-3">
            <button onClick={() => setDark(!dark)} aria-label="Toggle dark mode" className="rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-slate-800">{dark ? <Sun size={18} /> : <Moon size={18} />}</button>
            <details className="relative"><summary className="grid h-9 w-9 cursor-pointer list-none place-items-center rounded-full bg-sea font-bold text-white">A</summary>
              <div className="card absolute right-0 mt-2 w-44 p-1 text-sm shadow-lg"><Link href="/dashboard/settings" className="block rounded-md px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-800">Profile</Link><Link href="/" className="block rounded-md px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-800">Back to site</Link></div></details>
          </div>
        </header>
        <main className="p-4 sm:p-6">{children}</main>
      </div>
    </div>);
}
