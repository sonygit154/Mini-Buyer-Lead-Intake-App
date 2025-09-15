import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import Papa from "papaparse";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    // Read CSV file content
    const text = await file.text();

    // Parse CSV into JSON
    const { data, errors } = Papa.parse(text, {
      header: true,
      skipEmptyLines: true,
    });

    if (errors.length > 0) {
      return NextResponse.json({ error: "Invalid CSV format" }, { status: 400 });
    }

    // Insert into DB
    const buyers = await prisma.buyer.createMany({
      data: (data as any[]).map((row) => ({
        name: row.name,
        email: row.email,
        phone: row.phone,
        notes: row.notes ?? null,
      })),
      skipDuplicates: true,
    });

    return NextResponse.json({ message: "Import successful", count: buyers.count });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ error: "Failed to import buyers" }, { status: 500 });
  }
}