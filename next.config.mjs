const isDev = process.env.NODE_ENV === 'development';

/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'felykcptdmtsqsblrrnu.supabase.co',
            },
            // Local Supabase (`supabase start`) during `npm run dev`
            ...(isDev
                ? [{ protocol: 'http', hostname: '127.0.0.1', port: '54321' }]
                : []),
        ],
        // Next 16 refuses to optimize images from private IPs unless allowed
        dangerouslyAllowLocalIP: isDev,
    },
    experimental: {
        serverActions: {
            bodySizeLimit: '12mb',
        },
    },
};

export default nextConfig;
