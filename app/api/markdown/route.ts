import { NextRequest } from "next/server";

function htmlToMarkdown(html: string): string {
  // 1. Extract body content to skip head, scripts, metadata
  let bodyContent = html;
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  if (bodyMatch) {
    bodyContent = bodyMatch[1];
  }

  // 2. Strip scripts, styles, navigation, and footer to keep pure page content
  bodyContent = bodyContent.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, "");
  bodyContent = bodyContent.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, "");
  bodyContent = bodyContent.replace(/<nav[^>]*>[\s\S]*?<\/nav>/gi, "");
  bodyContent = bodyContent.replace(/<footer[^>]*>[\s\S]*?<\/footer>/gi, "");

  let markdown = bodyContent;

  // Convert headings
  markdown = markdown.replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, "\n# $1\n");
  markdown = markdown.replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, "\n## $1\n");
  markdown = markdown.replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, "\n### $1\n");
  markdown = markdown.replace(/<h4[^>]*>([\s\S]*?)<\/h4>/gi, "\n#### $1\n");

  // Convert paragraphs and line breaks
  markdown = markdown.replace(/<p[^>]*>([\s\S]*?)<\/p>/gi, "\n$1\n");
  markdown = markdown.replace(/<br\s*\/?>/gi, "\n");

  // Bold & Strong
  markdown = markdown.replace(/<strong[^>]*>([\s\S]*?)<\/strong>/gi, "**$1**");
  markdown = markdown.replace(/<b[^>]*>([\s\S]*?)<\/b>/gi, "**$1**");

  // Italics & Emphasized
  markdown = markdown.replace(/<em[^>]*>([\s\S]*?)<\/em>/gi, "*$1*");
  markdown = markdown.replace(/<i[^>]*>([\s\S]*?)<\/i>/gi, "*$1*");

  // Blockquotes
  markdown = markdown.replace(/<blockquote[^>]*>([\s\S]*?)<\/blockquote>/gi, "\n> $1\n");

  // Lists (unordered & ordered)
  markdown = markdown.replace(/<ul[^>]*>([\s\S]*?)<\/ul>/gi, "\n$1\n");
  markdown = markdown.replace(/<ol[^>]*>([\s\S]*?)<\/ol>/gi, "\n$1\n");
  markdown = markdown.replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, "* $1\n");

  // Links
  markdown = markdown.replace(/<a[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, "[$2]($1)");

  // Strip all other HTML tags
  markdown = markdown.replace(/<[^>]+>/g, "");

  // Clean HTML entities
  markdown = markdown.replace(/&nbsp;/g, " ");
  markdown = markdown.replace(/&amp;/g, "&");
  markdown = markdown.replace(/&lt;/g, "<");
  markdown = markdown.replace(/&gt;/g, ">");
  markdown = markdown.replace(/&quot;/g, '"');
  markdown = markdown.replace(/&#39;/g, "'");

  // Clean extra blank lines
  markdown = markdown.replace(/\n\s*\n\s*\n+/g, "\n\n");

  return markdown.trim();
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const path = searchParams.get("path") || "/";

  // Determine origin from incoming request url
  const origin = request.nextUrl.origin;
  const targetUrl = `${origin}${path}`;

  try {
    const res = await fetch(targetUrl, {
      headers: {
        "x-markdown-request": "true",
        "Accept": "text/html",
      },
    });

    if (!res.ok) {
      return new Response(`Failed to load page content: ${res.statusText}`, {
        status: res.status,
        headers: { "Content-Type": "text/plain" },
      });
    }

    const html = await res.text();
    const markdown = htmlToMarkdown(html);
    const tokenCount = Math.ceil(markdown.length / 4);

    return new Response(markdown, {
      status: 200,
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        "x-markdown-tokens": String(tokenCount),
      },
    });
  } catch (err: any) {
    return new Response(`Error rendering markdown: ${err.message}`, {
      status: 500,
      headers: { "Content-Type": "text/plain" },
    });
  }
}
