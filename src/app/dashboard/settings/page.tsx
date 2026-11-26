"use client";
import { useState } from "react";
import { Field, useToast } from "@/components/ui";

export default function Settings() {
  const [p, setP] = useState({ name: "Admin User", email: "admin@lumen.app", bio: "Keeps the numbers honest." });
  const [notify, setNotify] = useState(true);
  const [pw, setPw] = useState({ cur: "", next: "" });
  const [err, setErr] = useState("");
  const { show, node } = useToast();
  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold">Settings</h1>
      <form className="card space-y-4 p-6" onSubmit={(e) => { e.preventDefault(); show("Profile saved"); }}>
        <h2 className="font-semibold">Profile</h2>
        <div className="flex items-center gap-4"><span className="grid h-16 w-16 place-items-center rounded-full bg-sea text-2xl font-bold text-white">{p.name[0]}</span>
          <label className="btn btn-ghost cursor-pointer">Change avatar<input type="file" accept="image/*" className="hidden" onChange={() => show("Avatar selected (demo only)")} /></label></div>
        <Field label="Name"><input className="input" value={p.name} onChange={(e) => setP({ ...p, name: e.target.value })} /></Field>
        <Field label="Email"><input type="email" className="input" value={p.email} onChange={(e) => setP({ ...p, email: e.target.value })} /></Field>
        <Field label="Bio"><textarea rows={3} className="input" value={p.bio} onChange={(e) => setP({ ...p, bio: e.target.value })} /></Field>
        <button className="btn btn-primary">Save profile</button>
      </form>
      <div className="card flex items-center justify-between p-6">
        <div><h2 className="font-semibold">Email notifications</h2><p className="text-sm text-slate-500">Get a weekly summary and important alerts.</p></div>
        <button role="switch" aria-checked={notify} aria-label="Email notifications" onClick={() => { setNotify(!notify); show(notify ? "Notifications off" : "Notifications on"); }} className={`relative h-6 w-11 rounded-full transition ${notify ? "bg-sea" : "bg-slate-300"}`}><i className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${notify ? "left-6" : "left-1"}`} /></button>
      </div>
      <p className="text-sm text-slate-500">Dark mode lives in the top bar, so you can switch from any page.</p>
      <form className="card space-y-4 p-6" onSubmit={(e) => { e.preventDefault(); if (pw.next.length < 8) return setErr("Use at least 8 characters."); setErr(""); setPw({ cur: "", next: "" }); show("Password updated"); }}>
        <h2 className="font-semibold">Change password</h2>
        <Field label="Current password"><input type="password" className="input" value={pw.cur} onChange={(e) => setPw({ ...pw, cur: e.target.value })} /></Field>
        <Field label="New password" error={err}><input type="password" className="input" value={pw.next} onChange={(e) => setPw({ ...pw, next: e.target.value })} /></Field>
        <button className="btn btn-primary">Update password</button>
      </form>
      {node}
    </div>);
}
