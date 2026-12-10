export type Role = 'admin' | 'editor' | 'writer' | 'contributor';
const RANK: Record<Role, number> = { contributor: 1, writer: 2, editor: 3, admin: 4 };
export const atLeast = (role: Role, min: Role) => RANK[role] >= RANK[min];
