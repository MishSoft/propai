import { getServerSession } from "next-auth";
import React from "react";
import { authOptions } from "@/lib/auth";
import db from "@/lib/db";
import Activity from "./components/Activity/Activity";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import QuickAction from "./components/QuickAction/QuickAction";

export default async function Page() {
  const session = await getServerSession(authOptions);
  const agentId = session?.user?.id || "";

  const rawRecentListings = agentId
    ? await db.post.findMany({
        where: { authorId: agentId },
        orderBy: { createdAt: "desc" },
        take: 3,
        select: { id: true, street: true, price: true, createdAt: true },
      })
    : [];

  const recentListings = rawRecentListings.map((post) => ({
    ...post,
    price: Number(post.price),
  }));

  return (
    <main className="min-h-screen ">
      <Header agentId={agentId} />
      <Hero />
      <div className="flex w-full flex-col xl:flex-row justify-between gap-6 items-start mt-8">
        <Activity data={recentListings} />
        <QuickAction />
      </div>
    </main>
  );
}
