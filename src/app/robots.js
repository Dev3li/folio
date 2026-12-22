import { SITE_URL } from "@/lib/seo";

const AI_CRAWLERS = [
  // OpenAI
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",

  // Google
  "Googlebot",
  "Google-Extended",
  "GoogleOther",
  "Google-Agent",

  // Microsoft / Bing / Copilot
  "Bingbot",
  "msnbot",

  // Anthropic / Claude
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",

  // Perplexity
  "PerplexityBot",
  "Perplexity-User",

  // Meta AI
  "Meta-ExternalAgent",
  "Meta-ExternalFetcher",
  "Meta-WebIndexer",

  // Apple
  "Applebot",
  "Applebot-Extended",

  // Amazon
  "Amazonbot",
  "Amzn-SearchBot",
  "Amzn-User",

  // Other AI search engines and crawlers
  "DuckAssistBot",
  "YouBot",
  "cohere-ai",
  "MistralAI-Index",
  "MistralAI-User",

  // Common Crawl
  "CCBot",
];

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      ...AI_CRAWLERS.map((userAgent) => ({
        userAgent,
        allow: "/",
      })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
