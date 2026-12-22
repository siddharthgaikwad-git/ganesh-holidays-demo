const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ganesh-holidays-demo.siddharthgaikwad.workers.dev";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}