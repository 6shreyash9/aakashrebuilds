import Store from "./store";
import { inventory, price } from "@/lib/store";
export const dynamic = "force-dynamic";
export default async function Home() {
  const stock = await inventory().catch(() => null);
  return <Store initial={stock ? { ...stock, ...price() } : null} />;
}
