import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user || !(session.user as any).id) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const resolvedParams = await params;
    const offerId = resolvedParams.id;
    const body = await request.json();
    const { status } = body;

    if (!status) {
      return NextResponse.json(
        { message: "Missing required fields" },
        { status: 400 }
      );
    }

    // Verify the offer exists
    const existingOffer = await prisma.offer.findUnique({
      where: { id: offerId },
    });

    if (!existingOffer) {
      return NextResponse.json(
        { message: "Offer not found" },
        { status: 404 }
      );
    }

    // In a production app, we would verify the logged-in user is either
    // the creator of the offer, or the specific counterparty they agreed to trade with.
    // For this Peer-to-Peer prototype, we will allow any authenticated user
    // participating in the ChatScreen to Mark it as Complete.
    const updatedOffer = await prisma.offer.update({
      where: { id: offerId },
      data: { status },
    });

    return NextResponse.json(
      { message: "Offer updated successfully", offer: updatedOffer },
      { status: 200 }
    );
  } catch (error) {
    console.error("Offer update error:", error);
    return NextResponse.json(
      { message: "An error occurred while updating the offer" },
      { status: 500 }
    );
  }
}
