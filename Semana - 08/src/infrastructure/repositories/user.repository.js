import { randomUUID } from 'crypto';

export class UserRepository {
  #data = new Map();

  async findByEmail(email) {
    return Array.from(this.#data.values()).find(u => u.email === email) ?? null;
  }

  async findById(id) {
    return this.#data.get(id) ?? null;
  }

  async save({ email, passwordHash, role }) {
    const user = { id: randomUUID(), email, passwordHash, role, createdAt: new Date() };
    this.#data.set(user.id, user);
    return user;
  }
}
