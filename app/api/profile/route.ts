import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user || !(session.user as any).id) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { id: (session.user as any).id },
      select: {
        name: true,
        email: true,
        university: true,
        currencies: true,
        paymentMethods: true,
      }
    });

    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    // Parse the JSON stringified arrays back to arrays for the frontend
    const profile = {
      ...user,
      currencies: user.currencies ? JSON.parse(user.currencies) : [],
      paymentMethods: user.paymentMethods ? JSON.parse(user.paymentMethods) : [],
    };

    return NextResponse.json(profile, { status: 200 });
  } catch (error) {
    console.error("Fetch profile error:", error);
    return NextResponse.json(
      { message: "An error occurred while fetching profile" },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user || !(session.user as any).id) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { name, university, currencies, paymentMethods } = body;

    const dataToUpdate: any = {};
    if (name !== undefined) dataToUpdate.name = name;
    if (university !== undefined) dataToUpdate.university = university;
    if (currencies !== undefined) dataToUpdate.currencies = JSON.stringify(currencies);
    if (paymentMethods !== undefined) dataToUpdate.paymentMethods = JSON.stringify(paymentMethods);

    const updatedUser = await prisma.user.update({
      where: { id: (session.user as any).id },
      data: dataToUpdate,
    });

    return NextResponse.json({ message: "Profile updated successfully" }, { status: 200 });
  } catch (error) {
    console.error("Update profile error:", error);
    return NextResponse.json(
      { message: "An error occurred while updating the profile" },
      { status: 500 }
    );
  }
}
