import "dotenv/config";
import { db } from ".";
import { menu } from "./schema";

async function main() {
  // 2. read the menu rows
  const menuitem = await db.select().from(menu);

  // 3. if there are none, insert Latte 200, Tea 100, Brownie 150
  if (menuitem.length === 0) {
    await db.insert(menu).values([
      { name: "Latte", price: 200 },
      { name: "Tea", price: 100 },
      { name: "Brownie", price: 150 },
    ]);
  }

  // 4. print the menu so you can see it
  const updatedMenu = await db.select().from(menu);
  console.log(updatedMenu);
}

main();
