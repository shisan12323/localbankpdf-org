import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getD1, getMemoryFallback, type MemoryConversionJob } from "@/lib/d1";
import { putArchiveObject } from "@/lib/r2";

function randomJobId(): string {
  const buf = new Uint8Array(8);
  crypto.getRandomValues(buf);
  return `job_${Array.from(buf).map((b) => b.toString(16).padStart(2, "0")).join("")}`;
}

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ ok: true, jobs: [] });
  }

  const db = await getD1();
  if (db) {
    const res = await db
      .prepare(
        "SELECT id, user_id, preset_slug, export_format, region_detected, row_count, page_count, reconciled, discrepancy_cents, credits_used, r2_archive_key, created_at FROM conversion_jobs WHERE user_id = ? ORDER BY created_at DESC LIMIT 50"
      )
      .bind(user.id)
      .all<MemoryConversionJob>();
    return NextResponse.json({ ok: true, jobs: res.results || [] });
  }

  const jobs = getMemoryFallback().jobs.filter((j) => j.user_id === user.id).slice(0, 50);
  return NextResponse.json({ ok: true, jobs });
}

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser();
    const body = (await request.json()) as {
      presetSlug?: string;
      exportFormat?: string;
      regionDetected?: string;
      rowCount?: number;
      pageCount?: number;
      reconciled?: boolean;
      discrepancy?: number;
      creditsUsed?: number;
      optInArchiveContent?: string;
      optInArchiveFilename?: string;
      optInArchiveMime?: string;
    };

    const id = randomJobId();
    const now = new Date().toISOString();
    let r2Key: string | null = null;

    // Zero raw PDF content is stored; optional R2 archive only runs if the user explicitly opts in for the exported ledger
    if (user && body.optInArchiveContent && body.optInArchiveFilename) {
      const safeName = body.optInArchiveFilename.replace(/[^a-zA-Z0-9._-]/g, "_");
      const key = `archives/${user.id}/${id}-${safeName}`;
      await putArchiveObject(key, body.optInArchiveContent, body.optInArchiveMime || "text/csv;charset=utf-8");
      r2Key = key;
    }

    const job: MemoryConversionJob = {
      id,
      user_id: user?.id ?? null,
      preset_slug: (body.presetSlug || "bank-statement-pdf-to-excel").slice(0, 80),
      export_format: (body.exportFormat || "xlsx").slice(0, 32),
      region_detected: (body.regionDetected || "eu").slice(0, 8),
      row_count: Math.max(0, Number(body.rowCount || 0)),
      page_count: Math.max(1, Number(body.pageCount || 1)),
      reconciled: body.reconciled === false ? 0 : 1,
      discrepancy_cents: Math.round(Number(body.discrepancy || 0) * 100),
      credits_used: Math.max(0, Number(body.creditsUsed || 0)),
      r2_archive_key: r2Key,
      created_at: now,
    };

    const db = await getD1();
    if (db) {
      await db
        .prepare(
          "INSERT INTO conversion_jobs (id, user_id, preset_slug, export_format, region_detected, row_count, page_count, reconciled, discrepancy_cents, credits_used, r2_archive_key, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
        )
        .bind(
          job.id,
          job.user_id,
          job.preset_slug,
          job.export_format,
          job.region_detected,
          job.row_count,
          job.page_count,
          job.reconciled,
          job.discrepancy_cents,
          job.credits_used,
          job.r2_archive_key,
          job.created_at
        )
        .run();
    } else {
      getMemoryFallback().jobs.unshift(job);
    }

    return NextResponse.json({ ok: true, job }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Could not record conversion metadata.";
    return NextResponse.json({ ok: false, error: message }, { status: 400 });
  }
}
