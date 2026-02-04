import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { users, worlds, type User, type InsertUser, type World, type InsertWorld } from "@shared/schema";
import { eq } from "drizzle-orm";

const sql = neon(process.env.DATABASE_URL!);
const db = drizzle(sql);

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  saveWorld(world: InsertWorld): Promise<World>;
  getWorld(id: number): Promise<World | undefined>;
  getAllWorlds(): Promise<World[]>;
  updateWorld(id: number, blocksData: any): Promise<World | undefined>;
  deleteWorld(id: number): Promise<void>;
}

export class DbStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id));
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username));
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await db.insert(users).values(insertUser).returning();
    return result[0];
  }
  
  async saveWorld(world: InsertWorld): Promise<World> {
    const result = await db.insert(worlds).values(world).returning();
    return result[0];
  }
  
  async getWorld(id: number): Promise<World | undefined> {
    const result = await db.select().from(worlds).where(eq(worlds.id, id));
    return result[0];
  }
  
  async getAllWorlds(): Promise<World[]> {
    return await db.select().from(worlds);
  }
  
  async updateWorld(id: number, blocksData: any): Promise<World | undefined> {
    const result = await db
      .update(worlds)
      .set({ blocksData, updatedAt: new Date() })
      .where(eq(worlds.id, id))
      .returning();
    return result[0];
  }
  
  async deleteWorld(id: number): Promise<void> {
    await db.delete(worlds).where(eq(worlds.id, id));
  }
}

export const storage = new DbStorage();
