import { NextResponse } from "next/server";
import { handleApiError } from "@/lib/auth-helpers";
import db from "@/lib/db";
import { logger } from "@/lib/logger";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { contactSchema } from "@/lib/validations/contact.schema";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const rateLimited = checkRateLimit(getClientIp(req), {
      key: "contact",
      limit: 5,
      windowMs: 10 * 60 * 1000,
    });
    if (rateLimited) return rateLimited;

    const { id: agentId } = await params;

    const body = await req.json().catch(() => null);

    // Honeypot spam trap: bots often auto-fill hidden fields like "website".
    if (
      body &&
      typeof body === "object" &&
      "website" in body &&
      typeof (body as { website?: unknown }).website === "string" &&
      (body as { website: string }).website.trim().length > 0
    ) {
      return NextResponse.json({ success: true }, { status: 200 });
    }

    const result = contactSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          issues: result.error.flatten().fieldErrors,
        },

        { status: 400 },
      );
    }

    const agent = await db.user.findUnique({
      where: { id: agentId, role: "Agent" },
      select: {
        id: true,
      },
    });

    if (!agent) {
      return NextResponse.json({ error: "Agent not found" }, { status: 404 });
    }

    const {
      name,
      phone,
      location,
      category,
      propertyType,
      budget,
      description,
      floor,
      minRooms,
      minBaths,
    } = result.data;

    const newBuyer = await db.$transaction(async (tx) => {
      const buyer = await tx.buyer.create({
        data: {
          name,
          phone,
          location: location || "თბილისი",
          category,
          propertyType,
          budget,
          description: description || "",
          authorId: agentId,
          floor,
          minRooms,
          minBaths,
        },
      });

      await tx.notification.create({
        data: {
          userId: agentId,
          type: "NEW_BUYER",
          message: `New buyer: ${name} interesting ${category}.`,
          buyerId: buyer.id,
        },
      });

      return buyer;
    });

    logger.info(`New contact lead for agent ${agentId}: ${name} (${phone})`);
    return NextResponse.json({ success: true, newBuyer });
  } catch (error) {
    logger.error("CONTACT_POST_ERROR:", error);
    return handleApiError(error);
  }
}
