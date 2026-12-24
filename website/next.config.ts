import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    // Only Docker needs standalone output; on Vercel it breaks the build.
    output: process.env.BUILD_STANDALONE === "true" ? "standalone" : undefined,

    async headers() {
        return [
            {
                source: "/(.*)",
                headers: [
                    { key: "X-Frame-Options", value: "SAMEORIGIN" },
                    { key: "X-Content-Type-Options", value: "nosniff" },
                    {
                        key: "Referrer-Policy",
                        value: "strict-origin-when-cross-origin",
                    },
                    {
                        key: "Permissions-Policy",
                        value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
                    },
                ],
            },
            {
                source: "/sw.js",
                headers: [{ key: "Cache-Control", value: "no-cache" }],
            },
        ];
    },
};

export default nextConfig;
