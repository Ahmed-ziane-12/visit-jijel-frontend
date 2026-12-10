import { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import path from "path";

// Baseline hardening. A full Content-Security-Policy is intentionally deferred:
// it needs nonce plumbing through next-intl and allow-listing the Leaflet CDN,
// Cloudinary, Pusher websockets and OSM tiles.
const securityHeaders = [
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "X-Frame-Options", value: "SAMEORIGIN" },
    {
        key: "Referrer-Policy",
        value: "strict-origin-when-cross-origin",
    },
    {
        key: "Permissions-Policy",
        value: "camera=(), microphone=(), geolocation=(self), browsing-topics=()",
    },
    { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

if (process.env.NODE_ENV === "production") {
    securityHeaders.push({
        key: "Strict-Transport-Security",
        value: "max-age=63072000; includeSubDomains; preload",
    });
}

const nextConfig: NextConfig = {
    poweredByHeader: false,
    turbopack: {
        // Turbopack treats this directory as the workspace root.
        root: path.join(__dirname, "."),
    },
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "images.unsplash.com",
            },
            {
                protocol: "https",
                hostname: "placehold.net",
            },
            {
                protocol: "https",
                hostname: "res.cloudinary.com",
            },
        ],
    },
    async headers() {
        return [
            {
                source: "/:path*",
                headers: securityHeaders,
            },
        ];
    },
    async rewrites() {
        // Proxy backend traffic to the Laravel API on Render. The browser only
        // talks to this Vercel domain, so the Sanctum session/XSRF cookies stay
        // same-origin. Set BACKEND_URL in the Vercel dashboard (server-side).
        const backendUrl = process.env.BACKEND_URL;
        if (!backendUrl) {
            return [];
        }
        return [
            {
                source: "/sanctum/:path*",
                destination: `${backendUrl}/sanctum/:path*`,
            },
            {
                source: "/api/:path*",
                destination: `${backendUrl}/api/:path*`,
            },
            {
                source: "/admin/:path*",
                destination: `${backendUrl}/admin/:path*`,
            },
        ];
    },
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
