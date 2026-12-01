/**
 * RFC-5545 iCalendar & Calendar Export Validator
 * Validates .ics payloads, event timing invariants, and Google Calendar URL payloads.
 */

export class IcsValidator {
  /**
   * Validates raw .ics file or string content according to RFC-5545
   */
  static validateIcsPayload(icsContent) {
    const lines = icsContent.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const errors = [];
    const props = {};

    const hasBeginCal = lines.includes("BEGIN:VCALENDAR");
    const hasEndCal = lines.includes("END:VCALENDAR");
    const hasVersion2 = lines.includes("VERSION:2.0");
    const hasProdId = lines.some((l) => l.startsWith("PRODID:"));

    if (!hasBeginCal) errors.push("Missing BEGIN:VCALENDAR");
    if (!hasEndCal) errors.push("Missing END:VCALENDAR");
    if (!hasVersion2) errors.push("Missing or invalid VERSION:2.0");
    if (!hasProdId) errors.push("Missing PRODID");

    const hasBeginEvent = lines.includes("BEGIN:VEVENT");
    const hasEndEvent = lines.includes("END:VEVENT");

    if (!hasBeginEvent) errors.push("Missing BEGIN:VEVENT");
    if (!hasEndEvent) errors.push("Missing END:VEVENT");

    for (const line of lines) {
      const idx = line.indexOf(":");
      if (idx > -1) {
        const key = line.substring(0, idx).split(";")[0].trim();
        const val = line.substring(idx + 1).trim();
        props[key] = val;
      }
    }

    // Required event fields
    if (!props.SUMMARY) errors.push("Missing event SUMMARY");
    if (!props.DTSTART) errors.push("Missing event DTSTART");
    if (!props.DTEND) errors.push("Missing event DTEND");

    // Timestamp formatting checks (YYYYMMDDTHHMMSSZ or YYYYMMDDTHHMMSS)
    const dtRegex = /^\d{8}T\d{6}Z?$/;
    let isValidDateRange = false;
    if (props.DTSTART && !dtRegex.test(props.DTSTART)) {
      errors.push(`Invalid DTSTART format: ${props.DTSTART}`);
    }
    if (props.DTEND && !dtRegex.test(props.DTEND)) {
      errors.push(`Invalid DTEND format: ${props.DTEND}`);
    }

    if (props.DTSTART && props.DTEND && dtRegex.test(props.DTSTART) && dtRegex.test(props.DTEND)) {
      const startIso = parseIcsTimestamp(props.DTSTART);
      const endIso = parseIcsTimestamp(props.DTEND);
      if (endIso < startIso) {
        errors.push(`DTEND (${props.DTEND}) occurs before DTSTART (${props.DTSTART})`);
      } else {
        isValidDateRange = true;
      }
    }

    return {
      isValid: errors.length === 0,
      errors,
      properties: props,
      isValidDateRange,
      hasBeginCal,
      hasEndCal,
      hasVersion2,
      hasBeginEvent,
      hasEndEvent
    };
  }

  /**
   * Generates a valid RFC-5545 payload from event fields
   */
  static generateIcsString({
    title,
    description = "",
    location = "VNIT Nagpur",
    startIsoString,
    endIsoString
  }) {
    const formatDt = (isoStr) => {
      try {
        const d = new Date(isoStr);
        if (Number.isNaN(d.getTime())) return "19700101T000000Z";
        return d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
      } catch {
        return "19700101T000000Z";
      }
    };

    const dtStart = formatDt(startIsoString);
    const dtEnd = formatDt(endIsoString);
    const now = formatDt(new Date().toISOString());

    // Sanitize CRLF injection vectors in RFC-5545 fields
    const cleanTitle = String(title ?? "").replace(/[\r\n]+/g, " ").trim();
    const cleanLocation = String(location ?? "").replace(/[\r\n]+/g, " ").trim();
    const cleanDescription = String(description ?? "").replace(/\r\n|\r|\n/g, "\\n");

    return [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Consortium 27//Schedule Engine//EN",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      `UID:conso27-${Date.now()}@ecellvnit.org`,
      `DTSTAMP:${now}`,
      `DTSTART:${dtStart}`,
      `DTEND:${dtEnd}`,
      `SUMMARY:${cleanTitle}`,
      `DESCRIPTION:${cleanDescription}`,
      `LOCATION:${cleanLocation}`,
      "STATUS:CONFIRMED",
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");
  }

  /**
   * Validates Google Calendar Web Link URL and query parameters
   */
  static validateGoogleCalendarUrl(urlStr) {
    const errors = [];
    let url;
    try {
      url = new URL(urlStr);
    } catch {
      return { isValid: false, errors: ["Invalid URL structure"] };
    }

    const isGoogleHost = url.hostname.includes("calendar.google.com");
    if (!isGoogleHost) errors.push(`Host is not calendar.google.com: ${url.hostname}`);

    const params = url.searchParams;
    const action = params.get("action");
    const text = params.get("text");
    const dates = params.get("dates");
    const location = params.get("location");

    if (action !== "TEMPLATE") errors.push(`Expected action=TEMPLATE, got ${action}`);
    if (!text) errors.push("Missing event title in 'text' param");
    if (!dates) {
      errors.push("Missing 'dates' param");
    } else {
      const parts = dates.split("/");
      if (parts.length !== 2) {
        errors.push("dates param must be in START/END format");
      }
    }

    return {
      isValid: errors.length === 0,
      errors,
      title: text,
      dates,
      location,
      action
    };
  }
}

function parseIcsTimestamp(ts) {
  const y = parseInt(ts.substring(0, 4), 10);
  const m = parseInt(ts.substring(4, 6), 10) - 1;
  const d = parseInt(ts.substring(6, 8), 10);
  const h = parseInt(ts.substring(9, 11), 10);
  const min = parseInt(ts.substring(11, 13), 10);
  const s = parseInt(ts.substring(13, 15), 10);
  return new Date(Date.UTC(y, m, d, h, min, s)).getTime();
}
