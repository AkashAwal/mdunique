import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const crawlers = [
  // search engines
  "Googlebot", "Googlebot-Image", "Googlebot-Video", "Googlebot-News", "Storebot-Google", "Google-InspectionTool", "GoogleOther", "AdsBot-Google",
  "Bingbot", "Slurp", "DuckDuckBot", "Baiduspider", "YandexBot", "Applebot", "SeznamBot", "PetalBot", "Yeti",
  // AI search, assistants and model training
  "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User",
  "Google-Extended", "Applebot-Extended", "meta-externalagent", "meta-externalfetcher", "Amazonbot", "Bytespider", "CCBot", "cohere-ai", "MistralAI-User", "DuckAssistBot",
  // link previews
  "facebookexternalhit", "Facebot", "Twitterbot", "LinkedInBot", "WhatsApp", "TelegramBot", "Slackbot", "Discordbot", "Pinterestbot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    // "*" covers any crawler not named here
    rules: [{ userAgent: "*", allow: "/" }, { userAgent: crawlers, allow: "/" }],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
