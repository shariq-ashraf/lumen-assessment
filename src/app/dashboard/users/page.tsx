"use client";
import { useEffect, useMemo, useState } from "react";
import { ArrowUpDown, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { createUser, deleteUser, getUsers, updateUser, type Role, type Status, type User } from "@/lib/api";
import { Badge, Field, Modal, useToast } from "@/components/ui";

const PAGE = 6;
const empty = { name: "", email: "", role: "Viewer" as Role, status: "Active" as Status };

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState(""); const [role, setRole] = useState("All"); const [status, setStatus] = useState("All");
  const [sort, setSort] = useState<keyof User>("joined"); const [asc, setAsc] = useState(false); const [page, setPage] = useState(1);
  const [form, setForm] = useState<(typeof empty & { id?: number }) | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [toDelete, setToDelete] = useState<User | null>(null);
  const { show, node } = useToast();

  useEffect(() => { getUsers().then((u) => { setUsers(u); setLoading(false); }); }, []);
  useEffect(() => setPage(1), [q, role, status]);

  const rows = useMemo(() => users
    .filter((u) => (u.name + u.email).toLowerCase().includes(q.toLowerCase()) && (role === "All" || u.role === role) && (status === "All" || u.status === status))
    .sort((a, b) => (String(a[sort]) > String(b[sort]) ? 1 : -1) * (asc ? 1 : -1)), [users, q, role, status, sort, asc]);
  const pages = Math.max(1, Math.ceil(rows.length / PAGE));
  const view = rows.slice((page - 1) * PAGE, page * PAGE);

  const toggleSort = (k: keyof User) => { if (sort === k) setAsc(!asc); else { setSort(k); setAsc(true); } };

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!form) return;
    const err: Record<string, string> = {};
    if (!form.name.trim()) err.name = "Enter a name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = "Enter a valid email address.";
    setErrors(err);
    if (Object.keys(err).length) return;
    const { id, ...data } = form;
    if (id) { const u = await updateUser(id, data); setUsers((p) => p.map((x) => (x.id === id ? u : x))); show("User saved"); }
    else { const u = await createUser(data); setUsers((p) => [u, ...p]); show("User added"); }
    setForm(null);
  }
  async function remove() {
    if (!toDelete) return;
    await deleteUser(toDelete.id); setUsers((p) => p.filter((u) => u.id !== toDelete.id)); setToDelete(null); show("User deleted");
  }

  const Th = ({ k, children }: { k: keyof User; children: React.ReactNode }) => (
    <th className="px-4 py-3"><button onClick={() => toggleSort(k)} className="flex items-center gap-1 font-semibold">{children}<ArrowUpDown size={12} /></button></th>);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Users</h1>
        <button className="btn btn-primary" onClick={() => { setErrors({}); setForm({ ...empty }); }}><Plus size={16} />Add user</button>
      </div>
      <div className="flex flex-wrap gap-3">
        <div className="relative min-w-[200px] flex-1"><Search size={16} className="absolute left-3 top-3 text-slate-400" /><input className="input pl-9" placeholder="Search by name or email" value={q} onChange={(e) => setQ(e.target.value)} /></div>
        <select className="input !w-auto" value={role} onChange={(e) => setRole(e.target.value)} aria-label="Filter by role">{["All", "Admin", "Editor", "Viewer"].map((r) => <option key={r}>{r}</option>)}</select>
        <select className="input !w-auto" value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by status">{["All", "Active", "Inactive"].map((r) => <option key={r}>{r}</option>)}</select>
      </div>
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-slate-200 text-slate-500 dark:border-slate-800"><tr><Th k="name">Name</Th><Th k="email">Email</Th><Th k="role">Role</Th><Th k="status">Status</Th><Th k="joined">Joined</Th><th className="px-4 py-3" /></tr></thead>
          <tbody>
            {loading && Array.from({ length: 5 }, (_, i) => <tr key={i}><td colSpan={6} className="px-4 py-3"><div className="h-6 animate-pulse rounded bg-slate-200 dark:bg-slate-800" /></td></tr>)}
            {!loading && view.map((u) => (
              <tr key={u.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/50">
                <td className="px-4 py-3 font-medium">{u.name}</td><td className="px-4 py-3 text-slate-500">{u.email}</td>
                <td className="px-4 py-3"><Badge tone={u.role === "Admin" ? "amber" : u.role === "Editor" ? "blue" : "gray"}>{u.role}</Badge></td>
                <td className="px-4 py-3"><Badge tone={u.status === "Active" ? "green" : "gray"}>{u.status}</Badge></td>
                <td className="px-4 py-3 text-slate-500">{u.joined}</td>
                <td className="px-4 py-3"><div className="flex justify-end gap-1">
                  <button aria-label={`Edit ${u.name}`} className="rounded p-1.5 hover:bg-slate-200 dark:hover:bg-slate-700" onClick={() => { setErrors({}); setForm({ ...u }); }}><Pencil size={15} /></button>
                  <button aria-label={`Delete ${u.name}`} className="rounded p-1.5 text-red-600 hover:bg-red-50 dark:hover:bg-red-950" onClick={() => setToDelete(u)}><Trash2 size={15} /></button></div></td>
              </tr>))}
            {!loading && !view.length && <tr><td colSpan={6} className="px-4 py-12 text-center text-slate-500">No users match these filters. Clear the search or add a new user.</td></tr>}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between text-sm text-slate-500">
        <span>{rows.length} users</span>
        <div className="flex items-center gap-2"><button className="btn btn-ghost !py-1.5" disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</button>Page {page} of {pages}<button className="btn btn-ghost !py-1.5" disabled={page === pages} onClick={() => setPage(page + 1)}>Next</button></div>
      </div>

      <Modal open={!!form} title={form?.id ? "Edit user" : "Add user"} onClose={() => setForm(null)}>
        {form && <form onSubmit={save} className="space-y-4" noValidate>
          <Field label="Name" error={errors.name}><input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></Field>
          <Field label="Email" error={errors.email}><input type="email" className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Role"><select className="input" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value as Role })}>{["Admin", "Editor", "Viewer"].map((r) => <option key={r}>{r}</option>)}</select></Field>
            <Field label="Status"><select className="input" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as Status })}>{["Active", "Inactive"].map((r) => <option key={r}>{r}</option>)}</select></Field>
          </div>
          <div className="flex justify-end gap-2"><button type="button" className="btn btn-ghost" onClick={() => setForm(null)}>Cancel</button><button className="btn btn-primary">Save user</button></div>
        </form>}
      </Modal>
      <Modal open={!!toDelete} title="Delete user" onClose={() => setToDelete(null)}>
        <p className="text-sm text-slate-600 dark:text-slate-300">Delete <b>{toDelete?.name}</b>? This can’t be undone.</p>
        <div className="mt-5 flex justify-end gap-2"><button className="btn btn-ghost" onClick={() => setToDelete(null)}>Cancel</button><button className="btn bg-red-600 text-white hover:bg-red-700" onClick={remove}>Delete user</button></div>
      </Modal>
      {node}
    </div>);
}
