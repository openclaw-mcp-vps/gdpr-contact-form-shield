export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          GDPR Compliant
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Contact Forms That Delete Themselves
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Embed a GDPR-ready contact form on your site in minutes. Submissions auto-delete after your chosen period. Handle data deletion requests with one click.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Free Trial — €12/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">No credit card required. Cancel anytime.</p>
        <div className="mt-14 bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-left">
          <p className="text-xs text-[#6e7681] uppercase tracking-widest mb-3 font-semibold">Embed snippet</p>
          <code className="block text-sm text-[#79c0ff] font-mono break-all">
            {`<script src="https://gdprformshield.com/widget.js" data-form-id="YOUR_FORM_ID"></script>`}
          </code>
        </div>
      </section>

      {/* Features strip */}
      <section className="border-t border-[#21262d] bg-[#161b22]">
        <div className="max-w-4xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          {[
            { icon: "🗑️", title: "Auto-deletion", desc: "Set 30, 60, or 90-day retention. Data purges automatically." },
            { icon: "📩", title: "Deletion requests", desc: "One-click GDPR erasure requests handled for you." },
            { icon: "⚡", title: "5-minute setup", desc: "Paste one script tag. No backend required." }
          ].map((f) => (
            <div key={f.title}>
              <div className="text-3xl mb-2">{f.icon}</div>
              <h3 className="font-semibold text-white mb-1">{f.title}</h3>
              <p className="text-sm text-[#8b949e]">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 py-20 text-center">
        <h2 className="text-2xl font-bold text-white mb-2">Simple Pricing</h2>
        <p className="text-[#8b949e] mb-8 text-sm">One plan. Everything included.</p>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">€12</p>
          <p className="text-[#6e7681] text-sm mb-6">per month</p>
          <ul className="text-sm text-[#c9d1d9] space-y-2 mb-8 text-left">
            {[
              "Unlimited forms",
              "Auto-delete (30 / 60 / 90 days)",
              "GDPR deletion request handling",
              "Email notifications",
              "Dashboard & analytics",
              "Priority support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#3fb950]">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-6">
          {[
            {
              q: "Does this make my site fully GDPR compliant?",
              a: "It handles contact form data retention and deletion requests, which are key GDPR obligations. You should still review your full privacy policy with a legal professional."
            },
            {
              q: "How does auto-deletion work?",
              a: "You choose a retention period (30, 60, or 90 days) per form. Our system automatically purges submissions older than that period every night."
            },
            {
              q: "Can I export data before it's deleted?",
              a: "Yes. You can export all submissions as CSV from your dashboard at any time before the retention period expires."
            }
          ].map((item) => (
            <div key={item.q} className="border-b border-[#21262d] pb-6">
              <h3 className="font-semibold text-white mb-2">{item.q}</h3>
              <p className="text-sm text-[#8b949e]">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#6e7681]">
        © {new Date().getFullYear()} GDPR Contact Form Shield. Built for European businesses.
      </footer>
    </main>
  );
}
