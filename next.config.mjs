/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'felykcptdmtsqsblrrnu.supabase.co',
            },
        ],
    }
};

export default nextConfig;
