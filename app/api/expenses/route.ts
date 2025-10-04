import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";  // make sure you have a prisma.ts helper

// GET all expenses (optionally filter by userId)
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const userId = searchParams.get("userId");

  const expenses = await prisma.expense.findMany({
    where: userId ? { userId: Number(userId) } : {},
    include: { user: true },  // ✅ join user info
    orderBy: { date: "desc" },
  });

  return NextResponse.json(expenses);
}

// POST new expense
export async function POST(req: Request) {
  const body = await req.json();
  const { userId, description, category, amount, currency, date, receiptUrl } = body;

  const companyCurrency = "USD";
  // TODO: later hook in exchange rate API
  const convertedAmount =
    currency === companyCurrency
      ? Number(amount)
      : Math.round(Number(amount) * 1.05 * 100) / 100;

  const expense = await prisma.expense.create({
    data: {
      userId: Number(userId),
      description: description ?? "",
      category: category ?? "General",
      amount: Number(amount ?? 0),
      currency: currency ?? "USD",
      companyCurrency,
      convertedAmount,
      date: date ? new Date(date) : new Date(),
      status: "Pending",
    },
    include: { user: true },  // ✅ so frontend gets employee name directly
  });

  return NextResponse.json(expense, { status: 201 });
}
