import { Router } from "express";
import { logger } from "../lib/logger";

const router = Router();

// The website limits each visitor. This is a second guard for anyone who finds this address and
// calls it directly: a limit on all sign ups together, counted afresh every hour.
const HOUR = 60 * 60 * 1000;
const MAX_PER_HOUR = 200;
let windowStart = 0;
let count = 0;
function tooManyOverall(): boolean {
  const now = Date.now();
  if (now - windowStart >= HOUR) {
    windowStart = now;
    count = 0;
  }
  count += 1;
  return count > MAX_PER_HOUR;
}

router.post("/", async (req, res) => {
  const apiKey = process.env["MAILCHIMP_API_KEY"];
  const listId = process.env["MAILCHIMP_LIST_ID"];

  if (!apiKey || !listId) {
    res.status(503).json({ error: "subscribe_unavailable", message: "Mailing list not configured." });
    return;
  }

  const dc = apiKey.split("-").pop();
  if (!dc) {
    res.status(503).json({ error: "invalid_key", message: "Invalid Mailchimp API key format." });
    return;
  }

  const { email } = (req.body ?? {}) as { email?: string };

  if (!email || typeof email !== "string") {
    res.status(400).json({ error: "invalid_request", message: "Email is required." });
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    res.status(400).json({ error: "invalid_email", message: "Please enter a valid email address." });
    return;
  }

  if (tooManyOverall()) {
    req.log.warn("Sign up limit reached for this hour");
    res.status(429).json({ error: "too_many", message: "Sign ups are very busy right now. Please try again in an hour." });
    return;
  }

  try {
    const mcRes = await fetch(
      `https://${dc}.api.mailchimp.com/3.0/lists/${listId}/members`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          email_address: email.toLowerCase().trim(),
          status: "subscribed",
          tags: ["stellara-web"],
        }),
      }
    );

    if (mcRes.status === 400) {
      const body = await mcRes.json() as { title?: string };
      if (body.title === "Member Exists") {
        res.status(200).json({ ok: true, message: "You're already on the list." });
        return;
      }
      req.log.warn({ title: body.title }, "Mailchimp 400");
      res.status(400).json({ error: "invalid_email", message: "Please check your email address and try again." });
      return;
    }

    if (!mcRes.ok) {
      const errText = await mcRes.text();
      req.log.error({ status: mcRes.status, body: errText }, "Mailchimp API error");
      res.status(502).json({ error: "upstream_error", message: "Something went wrong. Please try again." });
      return;
    }

    res.json({ ok: true, message: "You're on the list. We will write when something is worth looking up for." });
  } catch (err) {
    logger.error({ err }, "Mailchimp subscribe fetch failed");
    res.status(500).json({ error: "network_error", message: "Something went wrong. Please try again." });
  }
});

export default router;
