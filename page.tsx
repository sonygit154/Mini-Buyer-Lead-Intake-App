// app/buyers/page.tsx
import { db } from "@/lib/db";

export default async function BuyersPage() {
  const buyers = await db.buyer.findMany({
    orderBy: { updatedAt: "desc" },
    take: 10,
  });

  return (
    <div>
      <h1 className="text-xl font-bold">Buyers</h1>
      <ul>
        {buyers.map(b => (
          <li key={b.id}>{b.fullName} ({b.city})</li>
        ))}
      </ul>
    </div>
  );
}