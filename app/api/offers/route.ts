import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const offers = await prisma.offer.findMany({
      where: {
        status: "OPEN"
      },
      include: {
        user: {
          select: {
            name: true,
            // we map id manually in UI for trust metrics or use DB defaults
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });
    
    return NextResponse.json(offers, { status: 200 });
  } catch (error) {
    console.error("Fetch offers error:", error);
    return NextResponse.json(
      { message: "An error occurred while fetching offers" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user || !(session.user as any).id) {
      return NextResponse.json(
        { message: "You must be logged in to create an offer" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { type, offering, requesting, amount, rate, method } = body;

    // Basic Validation
    if (!type || !offering || !requesting || !amount || !rate || !method) {
      return NextResponse.json(
        { message: "Missing required fields" },
        { status: 400 }
      );
    }

    // Save the offer attached to the user
    const offer = await prisma.offer.create({
      data: {
        type,
        offering,
        requesting,
        amount: parseFloat(amount),
        rate: parseFloat(rate),
        method,
        userId: (session.user as any).id,
      },
    });

    return NextResponse.json(
      { message: "Offer created successfully", offer },
      { status: 201 }
    );
  } catch (error) {
    console.error("Offer creation error:", error);
    return NextResponse.json(
      { message: "An error occurred while creating the offer" },
      { status: 500 }
    );
  }
}
