import { eq, desc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, leads, conversions, analytics, InsertLead, InsertConversion, InsertAnalytics } from "../drizzle/schema";

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ============ LEADS HELPERS ============

export async function createLead(lead: InsertLead) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot create lead: database not available");
    return null;
  }

  try {
    const result = await db.insert(leads).values(lead);
    return result;
  } catch (error) {
    console.error("[Database] Failed to create lead:", error);
    throw error;
  }
}

export async function getLeadByEmail(email: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get lead: database not available");
    return null;
  }

  const result = await db.select().from(leads).where(eq(leads.email, email)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function getAllLeads() {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get leads: database not available");
    return [];
  }

  return await db.select().from(leads).orderBy(desc(leads.createdAt));
}

export async function updateLeadStatus(leadId: number, status: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot update lead: database not available");
    return null;
  }

  try {
    return await db.update(leads).set({ status: status as any }).where(eq(leads.id, leadId));
  } catch (error) {
    console.error("[Database] Failed to update lead:", error);
    throw error;
  }
}

// ============ CONVERSIONS HELPERS ============

export async function createConversion(conversion: InsertConversion) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot create conversion: database not available");
    return null;
  }

  try {
    const result = await db.insert(conversions).values(conversion);
    return result;
  } catch (error) {
    console.error("[Database] Failed to create conversion:", error);
    throw error;
  }
}

export async function getConversionsByEmail(email: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get conversions: database not available");
    return [];
  }

  return await db.select().from(conversions).where(eq(conversions.email, email)).orderBy(desc(conversions.createdAt));
}

export async function getAllConversions() {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get conversions: database not available");
    return [];
  }

  return await db.select().from(conversions).orderBy(desc(conversions.createdAt));
}

export async function getConversionStats() {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get conversion stats: database not available");
    return null;
  }

  try {
    const allConversions = await getAllConversions();
    const completedConversions = allConversions.filter(c => c.status === 'completed');
    const totalRevenue = completedConversions.reduce((sum, c) => sum + c.price, 0);

    return {
      totalConversions: allConversions.length,
      completedConversions: completedConversions.length,
      conversionRate: allConversions.length > 0 ? (completedConversions.length / allConversions.length) * 100 : 0,
      totalRevenue: totalRevenue,
      averageOrderValue: completedConversions.length > 0 ? totalRevenue / completedConversions.length : 0,
    };
  } catch (error) {
    console.error("[Database] Failed to get conversion stats:", error);
    throw error;
  }
}

// ============ ANALYTICS HELPERS ============

export async function trackEvent(event: InsertAnalytics) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot track event: database not available");
    return null;
  }

  try {
    return await db.insert(analytics).values(event);
  } catch (error) {
    console.error("[Database] Failed to track event:", error);
    // Don't throw for analytics - it's non-critical
    return null;
  }
}

export async function getAnalyticsEvents(eventType?: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get analytics: database not available");
    return [];
  }

  if (eventType) {
    return await db.select().from(analytics).where(eq(analytics.eventType, eventType)).orderBy(desc(analytics.createdAt));
  }

  return await db.select().from(analytics).orderBy(desc(analytics.createdAt));
}
