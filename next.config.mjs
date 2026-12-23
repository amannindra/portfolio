import { readdir } from "node:fs/promises";

/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  async headers() {
    return ["/current_transcript/:path*", "/university_verification/:path*"].map((source) => ({
      source,
      headers: [{ key: "X-Robots-Tag", value: "noindex" }],
    }));
  },
  async rewrites() {
    const files = await readdir(new URL("./public/current_resume/", import.meta.url), {
      withFileTypes: true,
    });
    const resumes = files.filter((file) => file.isFile() && /\.pdf$/i.test(file.name));
    if (resumes.length !== 1) {
      throw new Error("Keep exactly one PDF in public/current_resume/.");
    }

    const filename = encodeURIComponent(resumes[0].name)
      .replaceAll("(", "%28")
      .replaceAll(")", "%29")
      .replaceAll("*", "%2A");
    return [{ source: "/resume/", destination: `/current_resume/${filename}` }];
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
