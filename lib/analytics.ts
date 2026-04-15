import { Analytics } from "@/models/Analytics";
import { Lead } from "@/models/Lead";
import { connectToDatabase } from "@/lib/db";
import type { AnalyticsSummary } from "@/types/api";

export function getUtcDayBucket(date = new Date()) {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
}

export async function recordPageVisit(page: string) {
  await connectToDatabase();

  const timestamp = getUtcDayBucket();

  await Analytics.updateOne(
    { page, timestamp },
    {
      $inc: { visits: 1 },
      $setOnInsert: { page, timestamp }
    },
    { upsert: true }
  );
}

export async function getAnalyticsSummary(): Promise<AnalyticsSummary> {
  await connectToDatabase();

  const [perPage, recentActivity, totalLeads] = await Promise.all([
    Analytics.aggregate<{ page: string; visits: number }>([
      { $group: { _id: "$page", visits: { $sum: "$visits" } } },
      { $project: { _id: 0, page: "$_id", visits: 1 } },
      { $sort: { visits: -1, page: 1 } }
    ]),
    Analytics.find()
      .sort({ timestamp: -1 })
      .limit(8)
      .lean()
      .then((items) =>
        items.map((item) => ({
          page: item.page,
          visits: item.visits,
          timestamp: item.timestamp.toISOString()
        }))
      ),
    Lead.countDocuments()
  ]);

  const totalVisits = perPage.reduce((sum, item) => sum + item.visits, 0);

  return {
    totalVisits,
    totalLeads,
    perPage,
    recentActivity
  };
}
