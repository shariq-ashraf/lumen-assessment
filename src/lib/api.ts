export type Role = "Admin" | "Editor" | "Viewer";
export type Status = "Active" | "Inactive";
export interface User { id: number; name: string; email: string; role: Role; status: Status; joined: string }

const names = ["Amelia Khan", "Bilal Ahmed", "Chloe Martin", "Daniel Reyes", "Elena Petrova", "Farhan Ali", "Grace Liu", "Hassan Raza", "Isla Murray", "Jonas Weber", "Kiran Patel", "Layla Haddad", "Mateo Silva", "Noor Fatima", "Omar Sheikh"];
const roles: Role[] = ["Admin", "Editor", "Viewer"];
let db: User[] = names.map((n, i) => ({
  id: i + 1, name: n, email: n.toLowerCase().replace(" ", ".") + "@example.com",
  role: roles[i % 3], status: i % 4 === 3 ? "Inactive" : "Active",
  joined: new Date(2026, 10 - (i % 10), 1 + ((i * 7) % 27)).toISOString().slice(0, 10),
}));
const wait = <T,>(v: T, ms = 600) => new Promise<T>((r) => setTimeout(() => r(v), ms));

export const getUsers = () => wait([...db]);
export const createUser = (u: Omit<User, "id" | "joined">) => { const n = { ...u, id: Date.now(), joined: new Date().toISOString().slice(0, 10) }; db = [n, ...db]; return wait(n, 300); };
export const updateUser = (id: number, patch: Partial<User>) => { db = db.map((u) => (u.id === id ? { ...u, ...patch } : u)); return wait(db.find((u) => u.id === id)!, 300); };
export const deleteUser = (id: number) => { db = db.filter((u) => u.id !== id); return wait(true, 300); };

export const revenue = {
  "7 days": ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d, i) => ({ label: d, value: [3.1, 4.2, 3.8, 5.1, 4.7, 6.2, 5.6][i] })),
  "30 days": Array.from({ length: 10 }, (_, i) => ({ label: `D${i * 3 + 1}`, value: +(3 + i * 0.5 + (i % 3)).toFixed(1) })),
  "12 months": ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((m, i) => ({ label: m, value: 40 + i * 6 + (i % 4) * 5 })),
};
