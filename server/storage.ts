import { type User, type InsertUser, type VideoRecord, type InsertVideo, type UserSettingsRecord, type UserProjectsRecord, users, videoLibrary, userSettings, userProjects } from "@shared/schema";
import { db } from "./db";
import { eq, and } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  saveVideo(video: InsertVideo): Promise<VideoRecord>;
  getVideosByUser(userId: string): Promise<VideoRecord[]>;
  getVideoById(videoId: string): Promise<VideoRecord | undefined>;
  updateVideo(videoId: string, updates: Partial<InsertVideo>): Promise<VideoRecord | undefined>;
  deleteVideo(videoId: string): Promise<boolean>;
  getVideosByProject(userId: string, projectName: string): Promise<VideoRecord[]>;

  getUserSettings(userId: string): Promise<Record<string, string> | null>;
  saveUserSettings(userId: string, settings: Record<string, string>): Promise<void>;
  getUserProjects(userId: string): Promise<any[]>;
  saveUserProjects(userId: string, projects: any[]): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async saveVideo(video: InsertVideo): Promise<VideoRecord> {
    const [record] = await db.insert(videoLibrary).values(video).returning();
    return record;
  }

  async getVideosByUser(userId: string): Promise<VideoRecord[]> {
    return db.select().from(videoLibrary).where(eq(videoLibrary.userId, userId));
  }

  async getVideoById(videoId: string): Promise<VideoRecord | undefined> {
    const [video] = await db.select().from(videoLibrary).where(eq(videoLibrary.id, videoId));
    return video;
  }

  async updateVideo(videoId: string, updates: Partial<InsertVideo>): Promise<VideoRecord | undefined> {
    const [video] = await db.update(videoLibrary).set({ ...updates, updatedAt: new Date() }).where(eq(videoLibrary.id, videoId)).returning();
    return video;
  }

  async deleteVideo(videoId: string): Promise<boolean> {
    const result = await db.delete(videoLibrary).where(eq(videoLibrary.id, videoId)).returning();
    return result.length > 0;
  }

  async getVideosByProject(userId: string, projectName: string): Promise<VideoRecord[]> {
    return db.select().from(videoLibrary).where(and(eq(videoLibrary.userId, userId), eq(videoLibrary.projectName, projectName)));
  }

  async getUserSettings(userId: string): Promise<Record<string, string> | null> {
    const [record] = await db.select().from(userSettings).where(eq(userSettings.userId, userId));
    return record?.settings || null;
  }

  async saveUserSettings(userId: string, settings: Record<string, string>): Promise<void> {
    const [existing] = await db.select().from(userSettings).where(eq(userSettings.userId, userId));
    if (existing) {
      await db.update(userSettings).set({ settings, updatedAt: new Date() }).where(eq(userSettings.userId, userId));
    } else {
      await db.insert(userSettings).values({ userId, settings });
    }
  }

  async getUserProjects(userId: string): Promise<any[]> {
    const [record] = await db.select().from(userProjects).where(eq(userProjects.userId, userId));
    return record?.projects || [];
  }

  async saveUserProjects(userId: string, projects: any[]): Promise<void> {
    const [existing] = await db.select().from(userProjects).where(eq(userProjects.userId, userId));
    if (existing) {
      await db.update(userProjects).set({ projects, updatedAt: new Date() }).where(eq(userProjects.userId, userId));
    } else {
      await db.insert(userProjects).values({ userId, projects });
    }
  }
}

export const storage = new DatabaseStorage();
