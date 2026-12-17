import { getDb } from "./index";

async function main() {
  await getDb();
  console.log("Database initialized and seeded successfully.");
  process.exit(0);
}

main().catch((error) => {
  console.error("Failed to seed database:", error);
  process.exit(1);
});
