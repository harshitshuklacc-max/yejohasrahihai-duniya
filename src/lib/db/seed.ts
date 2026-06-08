import dotenv from "dotenv";
dotenv.config();

import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import bcrypt from "bcryptjs";
import * as schema from "./schema";

async function seed() {
  // DB connection
  const sql = neon(process.env.DATABASE_URL!);
  const db = drizzle(sql, { schema });

  // Create admin user
  const hash = await bcrypt.hash("EdUHubcg5138", 12);

  await db
    .insert(schema.admins)
    .values({
      username: "eduhubcg40",
      passwordHash: hash,
    })
    .onConflictDoNothing();

  // Branch data
  const branchData = [
    {
      name: "Bilaspur - Mangla Chowk",
      address: "Above Bank of India, Mangla Chowk",
      city: "Bilaspur, Chhattisgarh",
      mapEmbedUrl:
        "https://maps.google.com/maps?q=Mangla+Chowk+Bilaspur&output=embed",
      mapDirectionsUrl:
        "https://maps.google.com/?q=Mangla+Chowk+Bilaspur",
      sortOrder: 1,
    },
    {
      name: "Bilaspur - Sarkanda",
      address: "Vasudev Complex, Sarkanda",
      city: "Bilaspur, Chhattisgarh",
      mapEmbedUrl:
        "https://maps.google.com/maps?q=Sarkanda+Bilaspur&output=embed",
      mapDirectionsUrl:
        "https://maps.google.com/?q=Sarkanda+Bilaspur",
      sortOrder: 2,
    },
    {
      name: "Janjgir",
      address: "DD Plaza",
      city: "Janjgir, Chhattisgarh",
      mapEmbedUrl:
        "https://maps.google.com/maps?q=DD+Plaza+Janjgir&output=embed",
      mapDirectionsUrl:
        "https://maps.google.com/?q=DD+Plaza+Janjgir",
      sortOrder: 3,
    },
    {
      name: "Korba",
      address: "RP Nagar",
      city: "Korba, Chhattisgarh",
      mapEmbedUrl:
        "https://maps.google.com/maps?q=RP+Nagar+Korba&output=embed",
      mapDirectionsUrl:
        "https://maps.google.com/?q=RP+Nagar+Korba",
      sortOrder: 4,
    },
  ];

  // Insert branches
  for (const b of branchData) {
    await db.insert(schema.branches).values(b).onConflictDoNothing();
  }

  // Site settings
  await db
    .insert(schema.settings)
    .values({
      key: "site",
      value: {
        logo: "/logo.png",
        phone: "9098888246",
        whatsapp: "9098888246",
        instagram: "education_hub_korba_bsp_janjgi",
        tagline: "Your Gateway to Academic Success",
        heroImages: ["/building-1.jpg", "/building-2.jpg"],
        footerText:
          "Education Hub Chhattisgarh - Empowering students across Chhattisgarh.",
      },
    })
    .onConflictDoNothing();

  console.log("Seed complete 🚀");
}

seed().catch((err) => {
  console.error("Seed failed:", err);
});