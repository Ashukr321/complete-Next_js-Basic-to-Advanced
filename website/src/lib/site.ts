export const SITE = {
    name: process.env.NEXT_PUBLIC_APP_NAME || "Next.js 15 Notes",
    shortName: "Next Notes",
    description:
        "Next.js 15 explained topic by topic: how each feature works, code examples, interview questions with answers, and practice use cases.",
    // Vercel provides its own domain at build time, so the site works before the variable is set.
    url: (
        process.env.NEXT_PUBLIC_APP_URL ||
        (process.env.VERCEL_PROJECT_PRODUCTION_URL
            ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
            : "http://localhost:3000")
    ).replace(/\/$/, ""),
};
