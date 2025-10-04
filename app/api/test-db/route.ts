import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    // Insert a test user
    const user = await prisma.user.create({
      data: {
        name: "Test User",
        email: "test@example.com",
        password: "123456",
      },
    });

    // Fetch all users
    const users = await prisma.user.findMany();

    return NextResponse.json({ created: user, allUsers: users });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
