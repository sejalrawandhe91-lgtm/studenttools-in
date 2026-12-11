import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, university, feedback, rating } = body;

    const feedbackEntry = {
      id: Date.now().toString(),
      name: name || "Anonymous Student",
      email: email || "Not provided",
      university: university || "General",
      feedback: feedback || "",
      rating: Number(rating) || 5,
      createdAt: new Date().toISOString(),
    };

    const dirPath = path.join(process.cwd(), "src", "data");
    const filePath = path.join(dirPath, "feedback.json");

    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }

    let existing: unknown[] = [];
    if (fs.existsSync(filePath)) {
      try {
        const content = fs.readFileSync(filePath, "utf-8");
        existing = JSON.parse(content);
      } catch {
        existing = [];
      }
    }

    existing.unshift(feedbackEntry);
    // keep latest 50 entries
    if (existing.length > 50) existing = existing.slice(0, 50);

    fs.writeFileSync(filePath, JSON.stringify(existing, null, 2), "utf-8");

    return NextResponse.json({ success: true, message: "Thank you for helping improve StudentTools.in!" });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
