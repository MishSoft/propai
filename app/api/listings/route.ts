import { NextResponse } from "next/server";
import { handleApiError, requireAuth } from "@/lib/auth-helpers";
import db from "@/lib/db";
import { logger } from "@/lib/logger";
import { createListingSchema } from "@/lib/validations/listing.schema";

export async function POST(req: Request) {
  try {
    const user = await requireAuth();

    let rawBody: unknown;
    try {
      rawBody = await req.json();
    } catch {
      return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
    }

    const parsed = createListingSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message ?? "Invalid listing data",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    const planLimits: Record<string, number> = {
      lite: 5,
      agent: 20,
      pro: 50,
      ultimate: 100,
    };

    const userPlan = (user.plan || "lite").toLowerCase();
    const limit = planLimits[userPlan] || 5;

    const currentPostsCount = await db.post.count({
      where: { authorId: user.id },
    });

    if (currentPostsCount >= limit) {
      logger.warn(`User ${user.id} reached post limit (${limit})`);
      throw new Error(
        `Forbidden: You have reached your limit (${limit} posts). Upgrade your plan.`,
      );
    }

    const {
      city,
      street,
      price,
      rooms,
      baths,
      sqft,
      description,
      images,
      category,
      propertyType,
      condition,
      floor,
    } = parsed.data;

    const newPost = await db.post.create({
      data: {
        title: street,
        city,
        street,
        price: BigInt(price),
        beds: rooms,
        baths,
        sqft,
        floor,
        category,
        propertyType,
        condition,
        description,
        images,
        author: {
          connect: { id: user.id },
        },
      },
      include: {
        author: {
          select: {
            name: true,
            phone: true,
            image: true,
            role: true,
          },
        },
      },
    });

    logger.info(`New listing created: ${newPost.id} by user ${user.id}`);
    return NextResponse.json(
      { ...newPost, price: Number(newPost.price) },
      { status: 201 },
    );
  } catch (error) {
    return handleApiError(error);
  }
}

export async function GET() {
  try {
    const user = await requireAuth();

    const listings = await db.post.findMany({
      where: { authorId: user.id },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        title: true,
        images: true,
        description: true,
        city: true,
        street: true,
        price: true,
        beds: true,
        baths: true,
        sqft: true,
        floor: true,
        category: true,
        propertyType: true,
        condition: true,
        authorId: true,
        createdAt: true,
        updatedAt: true,
        author: {
          select: {
            name: true,
            phone: true,
            image: true,
            role: true,
          },
        },
      },
    });

    const serializedListings = listings.map((listing) => ({
      ...listing,
      price: Number(listing.price),
    }));

    return NextResponse.json(serializedListings, { status: 200 });
  } catch (error) {
    return handleApiError(error);
  }
}
