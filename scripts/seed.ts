import { createClient } from "@supabase/supabase-js";
import { PRODUCTS } from "../src/lib/data.js"; // Note: might need to adjust extension if imported from pure node
import * as dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("Missing Supabase env credentials");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function seed() {
  console.log("Starting seed of", PRODUCTS.length, "products...");
  let successCount = 0;
  
  // Chunking the inserts makes it faster and avoids payload limits
  const chunkSize = 50;
  for (let i = 0; i < PRODUCTS.length; i += chunkSize) {
    const chunk = PRODUCTS.slice(i, i + chunkSize).map(p => ({
      id: p.id,
      name: p.name,
      price: p.price,
      category: p.category,
      image: p.image,
      spec: p.spec,
    }));
    
    const { data, error } = await supabase.from("products").insert(chunk).select();
    
    if (error) {
      console.error("Error inserting chunk:", error);
    } else {
      successCount += data.length;
      console.log(`Successfully seeded ${successCount}/${PRODUCTS.length}`);
    }
  }
  
  console.log("Seed complete!");
}

seed();
