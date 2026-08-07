export default function TermsAndConditionsPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12 md:py-20 space-y-12">
      <div className="space-y-4">
        <span className="text-xs uppercase tracking-widest font-extrabold text-accent bg-accent/5 px-3 py-1.5 rounded-none inline-block">
          LEGAL DOCUMENT
        </span>
        <h1 className="text-3xl md:text-5xl font-bold uppercase tracking-tight text-primary">
          TERMS & CONDITIONS
        </h1>
        <p className="text-gray-400 text-xs font-mono">Last Updated: August 07, 2026</p>
      </div>

      <div className="prose prose-gray max-w-none text-muted text-sm md:text-base leading-relaxed font-light space-y-6">
        <p>
          Welcome to Udaya Marketing! These terms and conditions outline the rules and regulations for the use of Udaya Marketing's Website and marketing consultation services.
        </p>
        <p>
          By accessing this website, we assume you accept these terms and conditions. Do not continue to use Udaya Marketing if you do not agree to take all of the terms and conditions stated on this page.
        </p>

        <h2 className="text-xl font-bold uppercase text-primary pt-4">1. DEFINITIONS</h2>
        <p>
          "Client," "You," and "Your" refers to you, the person logged on this website and compliant to the Company’s terms and conditions. "The Company," "Ourselves," "We," "Our," and "Us," refers to Udaya Marketing.
        </p>

        <h2 className="text-xl font-bold uppercase text-primary pt-4">2. PROVISION OF SERVICES</h2>
        <p>
          We offer digital strategy, branding, creative content, website design, and ad campaign performance management services. Detailed scope of work, budget allocations, and conversion metrics will be defined in a separate Service Agreement signed by both parties before initiating campaigns.
        </p>

        <h2 className="text-xl font-bold uppercase text-primary pt-4">3. INTELLECTUAL PROPERTY RIGHTS</h2>
        <p>
          Unless otherwise stated, Udaya Marketing and/or its licensors own the intellectual property rights for all material on Udaya Marketing. All intellectual property rights are reserved. You may access this from Udaya Marketing for your own personal use subjected to restrictions set in these terms and conditions.
        </p>
        <p>You must not:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Republish material from Udaya Marketing</li>
          <li>Sell, rent or sub-license material from Udaya Marketing</li>
          <li>Reproduce, duplicate or copy material from Udaya Marketing</li>
          <li>Redistribute content from Udaya Marketing</li>
        </ul>

        <h2 className="text-xl font-bold uppercase text-primary pt-4">4. PAYMENTS & FEES</h2>
        <p>
          Retainers, setup fees, and project payments are due according to the milestones detailed in the Service Agreement. Ad spend budgets are paid directly by the Client to respective ad networks (Google, Meta, etc.) unless specified otherwise in writing.
        </p>

        <h2 className="text-xl font-bold uppercase text-primary pt-4">5. LIMITATION OF LIABILITY</h2>
        <p>
          In no event shall Udaya Marketing, nor any of its officers, directors and employees, be held liable for anything arising out of or in any way connected with your use of this Website or our campaigns. Udaya Marketing shall not be held liable for any indirect, consequential or special liability arising out of or in any way related to your use of our services.
        </p>
        <p>
          While we optimize campaigns using industry best practices, we cannot guarantee specific organic ranking positions or conversion volume counts, as ad delivery depends on third-party platform algorithms.
        </p>

        <h2 className="text-xl font-bold uppercase text-primary pt-4">6. GOVERNING LAW</h2>
        <p>
          These Terms will be governed by and interpreted in accordance with the laws of India, and you submit to the non-exclusive jurisdiction of the state and federal courts located in Tamil Nadu, India for the resolution of any disputes.
        </p>
      </div>
    </div>
  );
}
