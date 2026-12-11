import { NextResponse } from "next/server";
import { generateSmartTimetable } from "@/lib/calculatorUtils";
import { TimetableSubjectInput } from "@/types";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { dailyHours, daysUntilExam, subjects, format } = body;

    const plan = generateSmartTimetable(
      Number(dailyHours) || 4,
      Number(daysUntilExam) || 30,
      (subjects as TimetableSubjectInput[]) || []
    );

    // If student requested iCalendar (.ics) download
    if (format === "ics") {
      let icsContent = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//StudentTools.in//Study Timetable Generator//EN",
        "CALSCALE:GREGORIAN",
        "METHOD:PUBLISH",
        "X-WR-CALNAME:StudentTools Study Schedule",
      ];

      const now = new Date();
      const pad = (n: number) => n.toString().padStart(2, "0");
      const dtStamp = `${now.getUTCFullYear()}${pad(now.getUTCMonth() + 1)}${pad(now.getUTCDate())}T${pad(now.getUTCHours())}${pad(now.getUTCMinutes())}00Z`;

      const dayOffsetMap: Record<string, number> = {
        Monday: 0,
        Tuesday: 1,
        Wednesday: 2,
        Thursday: 3,
        Friday: 4,
        Saturday: 5,
        Sunday: 6,
      };

      // Find upcoming Monday
      const monday = new Date();
      const currentDay = monday.getDay();
      const distanceToMonday = (1 + 7 - currentDay) % 7;
      monday.setDate(monday.getDate() + distanceToMonday);

      Object.entries(plan.weeklySchedule).forEach(([dayName, slots]) => {
        const offset = dayOffsetMap[dayName] || 0;
        const slotDate = new Date(monday);
        slotDate.setDate(slotDate.getDate() + offset);

        slots.forEach((slot, sIdx) => {
          const [startStr] = slot.timeSlot.split(" - ");
          const [startHourStr] = startStr.split(":");
          const hour = parseInt(startHourStr, 10);

          const startD = new Date(slotDate);
          startD.setHours(hour, 0, 0, 0);

          const endD = new Date(startD);
          endD.setMinutes(endD.getMinutes() + slot.durationMinutes);

          const formatIcsDate = (d: Date) => 
            `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;

          icsContent.push(
            "BEGIN:VEVENT",
            `UID:studenttools-${dayName}-${sIdx}-${Date.now()}@studenttools.in`,
            `DTSTAMP:${dtStamp}`,
            `DTSTART:${formatIcsDate(startD)}`,
            `DTEND:${formatIcsDate(endD)}`,
            `SUMMARY:${slot.subjectName} (${slot.type})`,
            `DESCRIPTION:${slot.topicTitle} - Scheduled by StudentTools.in Study Planner`,
            "STATUS:CONFIRMED",
            "END:VEVENT"
          );
        });
      });

      icsContent.push("END:VCALENDAR");

      return new NextResponse(icsContent.join("\r\n"), {
        headers: {
          "Content-Type": "text/calendar; charset=utf-8",
          "Content-Disposition": 'attachment; filename="studenttools-timetable.ics"',
        },
      });
    }

    return NextResponse.json({ success: true, data: plan });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
