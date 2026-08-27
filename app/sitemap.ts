import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://theaera.in";
  const now = new Date();

  return [
    { url: baseUrl, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/technology`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/products`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/products/aeira`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/products/lifeguard`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/products/vea`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/products/office`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/products/pulmoguard`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/innovation`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
  ];
}
