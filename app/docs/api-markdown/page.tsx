import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Markdown API Documentation | UDAYA MARKETING",
  description: "Developer and crawler documentation for the Udaya Marketing Markdown content negotiation API.",
  alternates: {
    canonical: "https://udayamarketing.com/docs/api-markdown"
  }
};

export default function ApiMarkdownDocPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20 space-y-12">
      <div className="space-y-4">
        <span className="text-xs uppercase tracking-widest font-extrabold text-accent bg-accent/5 px-2.5 py-1 rounded-none inline-block">
          DEVELOPER DOCS
        </span>
        <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-tight text-primary">
          MARKARDOWN CONVERSION API
        </h1>
        <p className="text-muted text-lg font-light leading-relaxed">
          Udaya Marketing provides automatic content negotiation for search agents, LLMs, and scraping bots. When requested with the appropriate header, pages are returned as clean, formatting-stripped Markdown.
        </p>
      </div>

      <div className="space-y-6 border-t border-gray-150 pt-10">
        <h2 className="text-2xl font-bold uppercase tracking-tight text-primary">
          How to Request Markdown
        </h2>
        <p className="text-sm text-gray-600 font-light leading-relaxed">
          Send a standard HTTP GET request to any public page URL on the site with the <code>Accept: text/markdown</code> header. Our routing proxy will intercept the request and return the markdown representation.
        </p>
        
        <div className="bg-gray-50 border border-gray-150 p-6 font-mono text-xs text-primary space-y-2">
          <p className="text-gray-400"># Example Request using cURL</p>
          <p className="font-semibold text-accent">
            curl -H "Accept: text/markdown" https://udayamarketing.com/about
          </p>
        </div>
      </div>

      <div className="space-y-6 border-t border-gray-150 pt-10">
        <h2 className="text-2xl font-bold uppercase tracking-tight text-primary">
          API Parameters & Headers
        </h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm text-left text-gray-500 font-light">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50 font-bold font-mono">
              <tr>
                <th scope="col" className="px-6 py-3 border border-gray-200">Header / Parameter</th>
                <th scope="col" className="px-6 py-3 border border-gray-200">Type</th>
                <th scope="col" className="px-6 py-3 border border-gray-200">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="px-6 py-4 border border-gray-200 font-mono text-xs font-semibold text-primary">Accept</td>
                <td className="px-6 py-4 border border-gray-200">Header</td>
                <td className="px-6 py-4 border border-gray-200">Must contain <code>text/markdown</code> to trigger conversion.</td>
              </tr>
              <tr>
                <td className="px-6 py-4 border border-gray-200 font-mono text-xs font-semibold text-primary">x-markdown-tokens</td>
                <td className="px-6 py-4 border border-gray-200">Response Header</td>
                <td className="px-6 py-4 border border-gray-200">Estimated LLM token count of the returned markdown payload.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
