import Store from "../store";
import { inventory, price } from "@/lib/store";
export const dynamic = "force-dynamic";
export const metadata = { robots: { index: false } };
export default async function Prototype() {
  const stock = await inventory().catch(() => null);
  return (
    <Store prototypeMode initial={stock ? { ...stock, ...price() } : null} />
  );
}
