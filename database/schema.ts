import { pgTable, serial, text, jsonb,timestamp, integer } from "drizzle-orm/pg-core";


export const assessment = pgTable("assessment", {

    id: serial("id").primaryKey(),
    companyName: text("companyName").notNull(),
    companyEmail: text("companyEmail").notNull(),
    companyPhone: text("phoneNo").notNull(),
    location:text("location").notNull(),
    shareholders: jsonb("shareholders").notNull(),
    primaryActivity: text("primaryActivity").notNull(),
})

export const message = pgTable("message",{
    id: serial("id").primaryKey(),
    created_at : timestamp("createdAt").notNull(),
    updatedAt: timestamp("updatedAt").defaultNow(),
    message: text("message").notNull(),
    role: text("role").notNull(),
    AssessID: integer("AssessID").references(() => assessment.id).notNull(),
    
})
    






