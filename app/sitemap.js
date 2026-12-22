import { tours } from "@/data/tours";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ganesh-holidays-demo.siddharthgaikwad.workers.dev";

export default function sitemap() {
  const staticUrls = ["", "/tours", "/contact"].map((path) => ({
    url: `${baseUrl}${path}`,
    priority: path === "" ? 1 : 0.8,
  }));

  const tourUrls = tours.map((tour) => ({
    url: `${baseUrl}/tours/${tour.slug}`,
    priority: 0.7,
  }));

  return [...staticUrls, ...tourUrls];
}