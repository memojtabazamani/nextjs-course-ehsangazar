import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    turbopack: {
        rules: {
            '*.less': {
                loaders: ['less-loader'],   // Just less-loader – Turbopack handles CSS injection automatically
                as: '*.css',                // Tells Turbopack to treat the output as CSS
            },
        },
    },
    sassOptions: {
        additionalData: `$var: red;`,
    },
};

export default nextConfig;