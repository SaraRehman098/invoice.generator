import Link from "next/link";
import Header from "../components/header";

export default function PricingPage() {
  return (
    <>
      <Header />
      <main className="pricing-page">
        <section className="pricing-heading">
          <div className="eyebrow"><span /> SIMPLE PRICING</div>
          <h1>Free today. Free tomorrow.</h1>
          <p>Create unlimited invoices with every feature included. No trials, no hidden fees.</p>
        </section>
        <section className="pricing-card-wrap">
          <article className="pricing-card">
            <div className="pricing-card-head"><div><small>EVERYTHING INCLUDED</small><h2>Free Forever</h2></div><span>Most popular</span></div>
            <div className="price"><strong>$0</strong><span>forever</span></div>
            <ul>
              <li>Unlimited invoices</li><li>Custom logo and branding</li><li>Tax and discount calculations</li><li>Professional PDF-ready layout</li><li>Print and download support</li><li>No account required</li>
            </ul>
            <Link className="button button-primary" href="/generate">Create an invoice <b>→</b></Link>
          </article>
        </section>
        <section className="faq">
          <div className="section-heading"><span>FAQ</span><h2>Common questions</h2></div>
          <div className="faq-grid">
            <article><h3>Is the invoice generator really free?</h3><p>Yes. You can create and download as many invoices as you need without creating an account.</p></article>
            <article><h3>How do I add my logo?</h3><p>Upload a PNG, JPG, or SVG image in the invoice editor. Your logo will appear directly on the preview.</p></article>
            <article><h3>Are my invoice details private?</h3><p>Yes. Invoice information is processed locally in your browser and is not stored on a server.</p></article>
            <article><h3>How do I download the invoice?</h3><p>Select Download PDF. Your browser print dialog will open, where you can print or choose Save as PDF.</p></article>
          </div>
        </section>
      </main>
    </>
  );
}
