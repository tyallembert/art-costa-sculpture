/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'felykcptdmtsqsblrrnu.supabase.co',
            },
        ],
    },
    experimental: {
        serverActions: {
            bodySizeLimit: '12mb',
        },
    },
};

export default nextConfig;
