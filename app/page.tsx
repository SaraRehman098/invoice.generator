import Link from "next/link";
import Header from "./components/header";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span /> FREE INVOICE GENERATOR</div>
            <h1>Create professional invoices in minutes.</h1>
            <p>Make polished invoices, add your brand, and get paid faster. No account needed and completely free.</p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/generate">Create an invoice <b>→</b></Link>
              <Link className="button button-secondary" href="/pricing">View pricing</Link>
            </div>
            <div className="hero-trust">
              <div className="avatar-stack"><i>JM</i><i>AK</i><i>RL</i></div>
              <div><strong>Trusted by 12,000+ creators</strong><small>★★★★★ <span>4.9 average rating</span></small></div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="preview-glow" />
            <div className="invoice-card hero-invoice">
              <div className="invoice-card-top">
                <div className="mini-brand"><b>AC</b><div><strong>Acme Studio</strong><small>CREATIVE DESIGN</small></div></div>
                <div className="invoice-title"><small>INVOICE</small><strong>#INV-2024-001</strong></div>
              </div>
              <div className="mini-meta"><div><small>FROM</small><strong>Acme Studio</strong><span>hello@acme.studio</span></div><div><small>BILL TO</small><strong>Northstar Labs</strong><span>billing@northstar.io</span></div><div><small>DUE DATE</small><strong>Sep 30, 2024</strong></div></div>
              <table className="mini-table"><thead><tr><th>DESCRIPTION</th><th>QTY</th><th>RATE</th><th>AMOUNT</th></tr></thead><tbody><tr><td>Brand identity design</td><td>1</td><td>$2,400</td><td>$2,400</td></tr><tr><td>Website UI/UX design</td><td>1</td><td>$1,800</td><td>$1,800</td></tr><tr><td>Design consultation</td><td>4</td><td>$150</td><td>$600</td></tr></tbody></table>
              <div className="mini-total"><div><span>Subtotal</span><b>$4,800</b></div><div><span>Tax (10%)</span><b>$480</b></div><div className="grand"><span>Total</span><b>$5,280</b></div></div>
            </div>
          </div>
        </section>

        <section className="feature-strip">
          <div><div className="feature-icon">✓</div><div><strong>Free to use</strong><span>No credit card required</span></div></div>
          <div><div className="feature-icon">✓</div><div><strong>Instant download</strong><span>Print or save as PDF</span></div></div>
          <div><div className="feature-icon">✓</div><div><strong>Your data stays private</strong><span>Everything stays in your browser</span></div></div>
        </section>

        <section className="how-section">
          <div className="section-heading"><span>HOW IT WORKS</span><h2>From blank page to paid in three steps</h2></div>
          <div className="steps">
            <article><b>01</b><div className="step-icon">✎</div><h3>Add your details</h3><p>Enter your business and client information in a few simple fields.</p></article>
            <article><b>02</b><div className="step-icon">▦</div><h3>Customize your invoice</h3><p>Add your logo, line items, taxes, and notes to match your brand.</p></article>
            <article><b>03</b><div className="step-icon">↓</div><h3>Download and send</h3><p>Print, save as PDF, or share your finished invoice instantly.</p></article>
          </div>
          <Link className="button button-primary" href="/generate">Get started for free <b>→</b></Link>
        </section>
      </main>
    </>
  );
}
