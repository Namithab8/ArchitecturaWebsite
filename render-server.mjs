import { createServer } from "node:http";
import {
  createReadStream,
  statSync,
  realpathSync,
} from "node:fs";
import { resolve, sep, extname } from "node:path";
import { createHash } from "node:crypto";

const PORT = Number(process.env.PORT || 10000);

const RESEND_API_KEY = process.env.RESEND_API_KEY;
const MAIL_FROM = process.env.MAIL_FROM;
const CONTACT_EMAIL = process.env.CONTACT_EMAIL;

const root = realpathSync("dist");
const indexFile = resolve(root, "index.html");

const configured = Boolean(
  RESEND_API_KEY && MAIL_FROM && CONTACT_EMAIL
);

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".mjs": "text/javascript",
  ".json": "application/json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".gif": "image/gif",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".otf": "font/otf",
  ".mp4": "video/mp4",
  ".pdf": "application/pdf",
};

const attempts = new Map();

setInterval(() => {
  const now = Date.now();

  for (const [ip, record] of attempts) {
    if (record.expires <= now) {
      attempts.delete(ip);
    }
  }
}, 60000).unref();

function sendJSON(res, status, data) {
  res.writeHead(status, {
    "Content-Type": "application/json",
    "Cache-Control": "no-store",
  });

  res.end(JSON.stringify(data));
}

async function handleEnquiry(req, res) {
  if (req.method !== "POST") {
    return sendJSON(res, 405, {
      ok: false,
      error: "Method not allowed.",
    });
  }

  if (
    !/^application\/json(?:;|$)/i.test(
      req.headers["content-type"] || ""
    )
  ) {
    return sendJSON(res, 415, {
      ok: false,
      error: "Invalid content type.",
    });
  }

  const ip =
    req.headers["x-forwarded-for"]
      ?.split(",")
      .at(-1)
      .trim() || req.socket.remoteAddress;

  let record = attempts.get(ip);

  if (!record || record.expires <= Date.now()) {
    record = {
      count: 0,
      expires: Date.now() + 60000,
    };

    attempts.set(ip, record);
  }

  if (++record.count > 10) {
    return sendJSON(res, 429, {
      ok: false,
      error: "Please wait a minute before trying again.",
    });
  }

  let raw = "";

  req.setEncoding("utf8");

  for await (const chunk of req) {
    raw += chunk;

    if (raw.length > 32768) {
      return sendJSON(res, 413, {
        ok: false,
        error: "Request too large.",
      });
    }
  }

  let data;

  try {
    data = JSON.parse(raw);
  } catch {
    return sendJSON(res, 400, {
      ok: false,
      error: "Invalid request.",
    });
  }

  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return sendJSON(res, 400, {
      ok: false,
      error: "Invalid enquiry.",
    });
  }

  const fields = {
    name: "Your Name",
    email: "Email Address",
    phone: "Phone Number",
    projectType: "Project Type",
    projectLocation: "Project Location",
    estimatedBudget: "Estimated Budget",
    startDate: "Expected Start Date",
    preferredContact: "Preferred Contact Method",
    projectDetails: "Project Details",
  };

  const requiredFields = [
    "name",
    "email",
    "phone",
    "projectType",
    "projectLocation",
    "projectDetails",
  ];

  const values = {};
  const errors = {};

  for (const key of Object.keys(fields)) {
    const value = data[key] ?? "";

    if (typeof value !== "string") {
      errors[key] = "Invalid value.";
      values[key] = "";
      continue;
    }

    values[key] = value.trim();

    const maxLength = key === "projectDetails" ? 6000 : 254;

    if (values[key].length > maxLength) {
      errors[key] = "Value is too long.";
    }
  }

  for (const key of requiredFields) {
    if (!values[key]) {
      errors[key] = `${fields[key]} is required.`;
    }
  }

  const emailPattern = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/;

  if (!emailPattern.test(values.email)) {
    errors.email = "Enter a valid email address.";
  }

  const phoneDigits = values.phone.replace(/\D/g, "");

  if (
    !/^\+?[0-9 ().-]+$/.test(values.phone) ||
    phoneDigits.length < 7 ||
    phoneDigits.length > 15
  ) {
    errors.phone = "Enter a valid phone number.";
  }

  if (Object.keys(errors).length > 0) {
    return sendJSON(res, 400, {
      ok: false,
      error: "Please check the highlighted fields.",
      errors,
    });
  }

  if (!configured) {
    console.error("Missing email environment variables.");

    return sendJSON(res, 503, {
      ok: false,
      error: "Email service is not configured.",
    });
  }

  const emailContent = `
GRIHAKALPA DESIGN STUDIO
NEW PROJECT ENQUIRY

Name: ${values.name}

Email: ${values.email}

Phone: ${values.phone}

Project Type: ${values.projectType}

Project Location: ${values.projectLocation}

Estimated Budget: ${values.estimatedBudget || "Not specified"}

Expected Start Date: ${values.startDate || "Not specified"}

Preferred Contact Method: ${values.preferredContact || "Not specified"}

Project Details:
${values.projectDetails}
`;

  const idempotencyKey = createHash("sha256")
    .update(emailContent + Math.floor(Date.now() / 300000))
    .digest("hex");

  try {
    const response = await fetch(
      "https://api.resend.com/emails",
      {
        method: "POST",
        signal: AbortSignal.timeout(15000),
        headers: {
          Authorization: `Bearer ${RESEND_API_KEY}`,
          "Content-Type": "application/json",
          "Idempotency-Key": idempotencyKey,
        },
        body: JSON.stringify({
          from: MAIL_FROM,
          to: [CONTACT_EMAIL],
          reply_to: values.email,
          subject: "New Project Enquiry | Grihakalpa Design Studio",
          text: emailContent,
        }),
      }
    );

    const result = await response.json();

    if (!response.ok || !result.id) {
      console.error("Resend error:", response.status, result.name);

      return sendJSON(res, 502, {
        ok: false,
        error: "Email delivery failed. Please try again.",
      });
    }

    console.log("Enquiry accepted:", result.id);

    return sendJSON(res, 200, {
      ok: true,
      message: "Enquiry submitted successfully.",
    });
  } catch (error) {
    console.error("Email service error:", error.name);

    return sendJSON(res, 502, {
      ok: false,
      error: "Unable to send enquiry. Please try again.",
    });
  }
}

async function handleRequest(req, res) {
  let pathname;

  try {
    pathname = decodeURIComponent(
      new URL(req.url, "http://localhost").pathname
    );
  } catch {
    return sendJSON(res, 400, {
      ok: false,
      error: "Invalid URL.",
    });
  }

  if (
    pathname === "/api/enquiry" ||
    pathname === "/api/enquiry/"
  ) {
    return handleEnquiry(req, res);
  }

  if (pathname === "/healthz") {
    return sendJSON(res, configured ? 200 : 503, {
      ok: configured,
    });
  }

  if (pathname.startsWith("/api/")) {
    return sendJSON(res, 404, {
      ok: false,
      error: "API not found.",
    });
  }

  if (!["GET", "HEAD"].includes(req.method)) {
    return sendJSON(res, 405, {
      ok: false,
      error: "Method not allowed.",
    });
  }

  if (
    pathname.includes("\\") ||
    pathname.includes("\0") ||
    pathname.split("/").some((part) => part.startsWith("."))
  ) {
    res.writeHead(404);
    return res.end("Not found");
  }

  let filePath = resolve(root, "." + pathname);

  if (filePath !== root && !filePath.startsWith(root + sep)) {
    res.writeHead(404);
    return res.end("Not found");
  }

  if (!statSync(filePath, { throwIfNoEntry: false })?.isFile()) {
    if (extname(pathname) || pathname.startsWith("/assets/")) {
      res.writeHead(404);
      return res.end("Not found");
    }

    filePath = indexFile;
  }

  if (!realpathSync(filePath).startsWith(root + sep)) {
    res.writeHead(404);
    return res.end("Not found");
  }

  const contentType =
    mimeTypes[extname(filePath).toLowerCase()] ||
    "application/octet-stream";

  res.writeHead(200, {
    "Content-Type": contentType,
    "X-Content-Type-Options": "nosniff",
  });

  if (req.method === "HEAD") {
    return res.end();
  }

  createReadStream(filePath)
    .on("error", () => res.destroy())
    .pipe(res);
}

const server = createServer((req, res) => {
  handleRequest(req, res).catch((error) => {
    console.error("Server error:", error.name);

    if (!res.headersSent) {
      return sendJSON(res, 500, {
        ok: false,
        error: "Internal server error.",
      });
    }

    res.end();
  });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
