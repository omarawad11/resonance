/** @type {import('next').NextConfig} */
const nextConfig = {
    output: 'export',   // 🔹 this tells Next.js to generate static HTML in /out
    images: {
        unoptimized: true, // 🔹 needed because Next.js image optimization requires SSR
    },
};

export default nextConfig;
