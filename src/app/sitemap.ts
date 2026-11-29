import type { MetadataRoute } from "next";

const siteUrl = "https://coast-ai-automation.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: siteUrl + "/ai-automation-for-small-businesses", lastModified: new Date(), changeFrequency: "monthly", priority: 0.85 },
    { url: siteUrl + "/ai-automation-for-ecommerce", lastModified: new Date(), changeFrequency: "monthly", priority: 0.85 },
    { url: siteUrl + "/ai-automation-for-real-estate", lastModified: new Date(), changeFrequency: "monthly", priority: 0.85 },
    { url: siteUrl + "/ai-automation-for-healthcare", lastModified: new Date(), changeFrequency: "monthly", priority: 0.85 },
    { url: siteUrl + "/ai-automation-for-education", lastModified: new Date(), changeFrequency: "monthly", priority: 0.85 },
    { url: siteUrl + "/ai-automation-for-retail", lastModified: new Date(), changeFrequency: "monthly", priority: 0.85 },
    { url: siteUrl + "/ai-automation-for-travel-tourism", lastModified: new Date(), changeFrequency: "monthly", priority: 0.85 },
    { url: siteUrl + "/ai-automation-for-finance-insurance", lastModified: new Date(), changeFrequency: "monthly", priority: 0.85 },
    { url: siteUrl + "/ai-automation-for-hotels-hospitality", lastModified: new Date(), changeFrequency: "monthly", priority: 0.85 },
    { url: siteUrl + "/ai-automation-for-restaurants-food-businesses", lastModified: new Date(), changeFrequency: "monthly", priority: 0.85 },
    { url: siteUrl + "/ai-automation-for-logistics-transportation", lastModified: new Date(), changeFrequency: "monthly", priority: 0.85 },
    { url: siteUrl + "/ai-automation-for-beauty-salons-wellness", lastModified: new Date(), changeFrequency: "monthly", priority: 0.85 },
    { url: siteUrl + "/ai-automation-for-professional-services", lastModified: new Date(), changeFrequency: "monthly", priority: 0.85 },
    { url: siteUrl + "/ai-automation-for-agriculture-agribusiness", lastModified: new Date(), changeFrequency: "monthly", priority: 0.85 },
    { url: siteUrl + "/ai-automation-for-manufacturing-industrial", lastModified: new Date(), changeFrequency: "monthly", priority: 0.85 },
    { url: siteUrl + "/login", changeFrequency: "monthly", priority: 0.2 },
    { url: siteUrl + "/signup", changeFrequency: "monthly", priority: 0.3 },
    { url: siteUrl + "/blog/how-ai-automation-helps-small-businesses", lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: siteUrl + "/blog/how-to-automate-whatsapp-customer-support", lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: siteUrl + "/blog/how-ai-chatbots-help-ecommerce-businesses-increase-sales", lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: siteUrl + "/blog/whatsapp-automation-kenya-lead-generation", lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: siteUrl + "/blog/ai-automation-real-estate-agents-lead-generation", lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 }
  ];
}
