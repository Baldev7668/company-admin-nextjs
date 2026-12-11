import type { NextConfig } from "next";

const nextConfig: NextConfig = {
//   /* config options here */
//   turbopack: {
//     rules: {
//       "*.css": {
//         loaders: ["@tailwindcss/turbopack"],
//         as: "*.css",
//       },
//     },
//   },
// };

 // Sirf is host ki images allow kar rahe hain
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "dummyjson.com",
        pathname: "/icon/**",
      },
    ],
  },
};


export default nextConfig;
