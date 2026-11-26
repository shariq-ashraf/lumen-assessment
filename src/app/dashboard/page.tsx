"use client";
import { useState } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Activity, DollarSign, TrendingUp, Users } from "lucide-react";
import { revenue } from "@/lib/api";

const stats = [["Total users", "12,480", "+4.2%", Users], ["Revenue", "$48,920", "+12.8%", DollarSign], ["Active sessions", "1,302", "-1.4%", Activity], ["Growth", "18.6%", "+2.1%", TrendingUp]] as const;

export default function Overview() {
  const [range, setRange] = useState<keyof typeof revenue>("12 months");
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Overview</h1>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(([t, v, d, Icon]) => (
          <div key={t} className="card p-5 transition hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-center justify-between text-sm text-slate-500">{t}<Icon size={18} /></div>
            <p className="mt-2 text-2xl font-bold">{v}</p>
            <p className={`text-xs font-semibold ${d.startsWith("+") ? "text-emerald-600" : "text-red-500"}`}>{d} vs last period</p>
          </div>))}
      </div>
      <div className="card p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">Revenue (thousands)</h2>
          <div className="flex rounded-lg bg-slate-100 p-1 text-sm dark:bg-slate-800">
            {(Object.keys(revenue) as (keyof typeof revenue)[]).map((r) => (
              <button key={r} onClick={() => setRange(r)} className={`rounded-md px-3 py-1 transition ${range === r ? "bg-white font-semibold shadow dark:bg-slate-700" : "text-slate-500"}`}>{r}</button>))}
          </div>
        </div>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={revenue[range]}>
              <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0f766e" stopOpacity={0.4} /><stop offset="100%" stopColor="#0f766e" stopOpacity={0} /></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#94a3b833" /><XAxis dataKey="label" fontSize={12} /><YAxis fontSize={12} width={36} /><Tooltip />
              <Area type="monotone" dataKey="value" stroke="#0f766e" strokeWidth={2} fill="url(#g)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>);
}
