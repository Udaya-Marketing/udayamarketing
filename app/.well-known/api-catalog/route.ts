import { NextResponse } from "next/server";

export async function GET() {
  const catalog = {
    "linkset": [
      {
        "anchor": "https://udayamarketing.com/api/markdown",
        "service-desc": {
          "href": "https://udayamarketing.com/openapi.yaml",
          "type": "application/yaml"
        },
        "service-doc": {
          "href": "https://udayamarketing.com/docs/api-markdown",
          "type": "text/html"
        }
      }
    ]
  };

  return new Response(JSON.stringify(catalog), {
    status: 200,
    headers: {
      "Content-Type": "application/linkset+json; charset=utf-8",
    },
  });
}
export const dynamic = "force-static";
