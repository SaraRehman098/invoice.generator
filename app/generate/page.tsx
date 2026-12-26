"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { ChangeEvent, CSSProperties } from "react";
import Header from "../components/header";

type Item = { id: number; description: string; quantity: number; rate: number };
type ClientRecord = { id: string; name: string; email: string; address: string };
type InvoiceStatus = "Draft" | "Sent" | "Paid";

const INVOICE_KEY = "invoicely_invoices";
const CLIENT_KEY = "invoicely_clients";

export default function GeneratePage() {
  const [loaded, setLoaded] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [savedMessage, setSavedMessage] = useState("");
  const [invoiceNumber, setInvoiceNumber] = useState("");
  const [issueDate, setIssueDate] = useState(new Date().toISOString().slice(0, 10));
  const [dueDate, setDueDate] = useState("");
  const [currency, setCurrency] = useState("USD");
  const [tax, setTax] = useState(10);
  const [discount, setDiscount] = useState(0);
  const [status, setStatus] = useState<InvoiceStatus>("Draft");
  const [logo, setLogo] = useState<string | null>(null);
  const [logoSize, setLogoSize] = useState(56);
  const [logoPosition, setLogoPosition] = useState<"left" | "center">("left");
  const [fromName, setFromName] = useState("Acme Studio");
  const [fromEmail, setFromEmail] = useState("hello@acme.studio");
  const [fromAddress, setFromAddress] = useState("123 Creative Avenue\nNew York, NY 10001");
  const [toName, setToName] = useState("Northstar Labs");
  const [toEmail, setToEmail] = useState("billing@northstar.io");
  const [toAddress, setToAddress] = useState("88 Market Street\nSan Francisco, CA 94105");
  const [notes, setNotes] = useState("Thank you for your business!");
  const [paymentInstructions, setPaymentInstructions] = useState("Payment is due by the due date. Bank details: [Add your bank details]");
  const [template, setTemplate] = useState("classic");
  const [accentColor, setAccentColor] = useState("#3d67f1");
  const [font, setFont] = useState("Arial");
  const [clients, setClients] = useState<ClientRecord[]>([]);
  const [items, setItems] = useState<Item[]>([
    { id: 1, description: "Brand identity design", quantity: 1, rate: 2400 },
    { id: 2, description: "Website UI/UX design", quantity: 1, rate: 1800 },
    { id: 3, description: "Design consultation", quantity: 4, rate: 150 },
  ]);
  const logoInput = useRef<HTMLInputElement>(null);

  const subtotal = useMemo(() => items.reduce((sum, item) => sum + item.quantity * item.rate, 0), [items]);
  const discountAmount = subtotal * (discount / 100);
  const taxable = subtotal - discountAmount;
  const taxAmount = taxable * (tax / 100);
  const total = taxable + taxAmount;

  const symbols: Record<string, string> = { USD: "$", EUR: "€", GBP: "£", CAD: "C$", AUD: "A$", INR: "₹", JPY: "¥" };
  const money = (value: number) => `${symbols[currency] || currency}${value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const formatDate = (value: string) => value ? new Date(`${value}T12:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "—";

  function generateInvoiceNumber() {
    const now = new Date();
    const datePart = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
    const saved = JSON.parse(localStorage.getItem(INVOICE_KEY) || "[]");
    const count = Array.isArray(saved) ? saved.length + 1 : 1;
    return `INV-${datePart}-${String(count).padStart(3, "0")}`;
  }

  useEffect(() => {
    const savedClients = JSON.parse(localStorage.getItem(CLIENT_KEY) || "[]");
    setClients(Array.isArray(savedClients) ? savedClients : []);
    const params = new URLSearchParams(window.location.search);
    const editId = params.get("edit");
    const duplicateId = params.get("duplicate");
    const targetId = editId || duplicateId;
    if (targetId) {
      const savedInvoices = JSON.parse(localStorage.getItem(INVOICE_KEY) || "[]");
      const found = Array.isArray(savedInvoices) ? savedInvoices.find((invoice: Record<string, unknown>) => invoice.id === targetId) : undefined;
      if (found) {
        setEditingId(editId ? String(found.id) : null);
        setInvoiceNumber(duplicateId ? generateInvoiceNumber() : String(found.invoiceNumber || ""));
        setIssueDate(String(found.issueDate || new Date().toISOString().slice(0, 10)));
        setDueDate(String(found.dueDate || ""));
        setCurrency(String(found.currency || "USD"));
        setTax(Number(found.tax || 0));
        setDiscount(Number(found.discount || 0));
        setStatus(editId ? (found.status as InvoiceStatus) : "Draft");
        setLogo(found.logo as string | null);
        setLogoSize(Number(found.logoSize || 56));
        setLogoPosition((found.logoPosition as "left" | "center") || "left");
        setFromName(String(found.fromName || ""));
        setFromEmail(String(found.fromEmail || ""));
        setFromAddress(String(found.fromAddress || ""));
        setToName(String(found.toName || ""));
        setToEmail(String(found.toEmail || ""));
        setToAddress(String(found.toAddress || ""));
        setNotes(String(found.notes || ""));
        setPaymentInstructions(String(found.paymentInstructions || ""));
        setTemplate(String(found.template || "classic"));
        setAccentColor(String(found.accentColor || "#3d67f1"));
        setFont(String(found.font || "Arial"));
        setItems(Array.isArray(found.items) ? found.items as Item[] : []);
      }
    } else {
      setInvoiceNumber(generateInvoiceNumber());
      const nextDue = new Date();
      nextDue.setDate(nextDue.getDate() + 30);
      setDueDate(nextDue.toISOString().slice(0, 10));
    }
    setLoaded(true);
  }, []);

  function updateItem(id: number, field: keyof Omit<Item, "id">, value: string) {
    setItems((current) => current.map((item) => item.id === id ? { ...item, [field]: field === "description" ? value : Number(value) } : item));
  }

  function addItem() {
    setItems((current) => [...current, { id: Date.now(), description: "New service", quantity: 1, rate: 0 }]);
  }

  function removeItem(id: number) {
    setItems((current) => current.filter((item) => item.id !== id));
  }

  function uploadLogo(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setLogo(String(reader.result));
    reader.readAsDataURL(file);
  }

  function currentInvoice(id: string) {
    return {
      id, invoiceNumber, issueDate, dueDate, currency, tax, discount, status,
      logo, logoSize, logoPosition, fromName, fromEmail, fromAddress,
      toName, toEmail, toAddress, notes, paymentInstructions, template, accentColor, font,
      items, subtotal, total, updatedAt: new Date().toISOString(),
    };
  }

  function saveInvoice(nextStatus: InvoiceStatus = status) {
    const id = editingId || (typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}`);
    const invoice = { ...currentInvoice(id), status: nextStatus };
    const saved = JSON.parse(localStorage.getItem(INVOICE_KEY) || "[]");
    const current = Array.isArray(saved) ? saved : [];
    const next = editingId ? current.map((entry: { id: string }) => entry.id === editingId ? invoice : entry) : [invoice, ...current];
    localStorage.setItem(INVOICE_KEY, JSON.stringify(next));
    setEditingId(id);
    setStatus(nextStatus);
    setSavedMessage(nextStatus === "Draft" ? "Draft saved" : `Invoice marked ${nextStatus}`);
    window.setTimeout(() => setSavedMessage(""), 2500);
  }

  function saveClient() {
    if (!toName.trim()) return;
    const existing = clients.find((client) => client.name.toLowerCase() === toName.trim().toLowerCase());
    const nextClients = existing ? clients.map((client) => client.id === existing.id ? { ...client, email: toEmail, address: toAddress } : client) : [...clients, { id: `${Date.now()}`, name: toName.trim(), email: toEmail, address: toAddress }];
    localStorage.setItem(CLIENT_KEY, JSON.stringify(nextClients));
    setClients(nextClients);
  }

  function selectClient(id: string) {
    const client = clients.find((entry) => entry.id === id);
    if (!client) return;
    setToName(client.name);
    setToEmail(client.email);
    setToAddress(client.address);
  }

  if (!loaded) return <><Header /><main className="generator-page" /></>;

  return (
    <>
      <Header />
      <main className="generator-page">
        <div className="generator-toolbar">
          <div><span className="draft-dot" /> <strong>Invoice</strong><small>{editingId ? "Saved invoice" : "Unsaved draft"}{savedMessage ? ` · ${savedMessage}` : ""}</small></div>
          <div>
            <button className="toolbar-button" onClick={() => saveInvoice("Draft")}>Save draft</button>
            <button className="toolbar-button" onClick={() => window.print()}>Print</button>
            <button className="toolbar-button toolbar-primary" onClick={() => window.print()}><span>↓</span> Download PDF</button>
          </div>
        </div>

        <div className="generator-layout">
          <aside className="editor-panel">
            <section className="editor-section">
              <div className="editor-heading"><span>1</span><h2>Invoice details</h2></div>
              <label>Invoice number<input value={invoiceNumber} onChange={(e) => setInvoiceNumber(e.target.value)} /></label>
              <div className="field-grid"><label>Issue date<input type="date" value={issueDate} onChange={(e) => setIssueDate(e.target.value)} /></label><label>Due date<input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} /></label></div>
              <label>Currency<select value={currency} onChange={(e) => setCurrency(e.target.value)}><option value="USD">USD — US Dollar</option><option value="EUR">EUR — Euro</option><option value="GBP">GBP — British Pound</option><option value="CAD">CAD — Canadian Dollar</option><option value="AUD">AUD — Australian Dollar</option><option value="INR">INR — Indian Rupee</option><option value="JPY">JPY — Japanese Yen</option></select></label>
              <label>Status<select value={status} onChange={(e) => setStatus(e.target.value as InvoiceStatus)}><option>Draft</option><option>Sent</option><option>Paid</option></select></label>
            </section>

            <section className="editor-section">
              <div className="editor-heading"><span>2</span><h2>Template & brand</h2></div>
              <div className="template-grid">
                {["classic", "modern", "minimal"].map((name) => <button key={name} className={template === name ? "selected" : ""} onClick={() => setTemplate(name)}><span className={`template-thumb template-${name}`} /><small>{name}</small></button>)}
              </div>
              <div className="field-grid"><label>Accent color<input type="color" value={accentColor} onChange={(e) => setAccentColor(e.target.value)} /></label><label>Font<select value={font} onChange={(e) => setFont(e.target.value)}><option>Arial</option><option>Georgia</option><option>Verdana</option><option>Times New Roman</option></select></label></div>
              <div className="logo-upload" onClick={() => logoInput.current?.click()}>
                {logo ? <img src={logo} alt="Uploaded logo" /> : <div className="logo-placeholder">AC</div>}
                <div><strong>{logo ? "Change logo" : "Upload logo"}</strong><small>PNG, JPG or SVG</small></div>
                <input ref={logoInput} type="file" accept="image/png,image/jpeg,image/svg+xml" onChange={uploadLogo} />
              </div>
              {logo && <div className="logo-adjust"><label>Logo size <input type="range" min="36" max="100" value={logoSize} onChange={(e) => setLogoSize(Number(e.target.value))} /></label><div className="logo-position"><span>Alignment</span><button className={logoPosition === "left" ? "selected" : ""} onClick={() => setLogoPosition("left")}>Left</button><button className={logoPosition === "center" ? "selected" : ""} onClick={() => setLogoPosition("center")}>Center</button></div></div>}
              <label>Business name<input value={fromName} onChange={(e) => setFromName(e.target.value)} /></label>
              <label>Email<input type="email" value={fromEmail} onChange={(e) => setFromEmail(e.target.value)} /></label>
              <label>Address<textarea value={fromAddress} onChange={(e) => setFromAddress(e.target.value)} /></label>
            </section>

            <section className="editor-section">
              <div className="editor-heading"><span>3</span><h2>Bill to</h2></div>
              {clients.length > 0 && <label>Reusable client<select defaultValue="" onChange={(e) => selectClient(e.target.value)}><option value="" disabled>Select a saved client</option>{clients.map((client) => <option key={client.id} value={client.id}>{client.name}</option>)}</select></label>}
              <label>Client name<input value={toName} onChange={(e) => setToName(e.target.value)} /></label>
              <label>Email<input type="email" value={toEmail} onChange={(e) => setToEmail(e.target.value)} /></label>
              <label>Address<textarea value={toAddress} onChange={(e) => setToAddress(e.target.value)} /></label>
              <button className="save-client-button" onClick={saveClient}>+ Save client</button>
            </section>

            <section className="editor-section">
              <div className="editor-heading"><span>4</span><h2>Items</h2></div>
              {items.map((item) => (
                <div className="item-editor" key={item.id}>
                  <div className="item-row"><input aria-label="Description" value={item.description} onChange={(e) => updateItem(item.id, "description", e.target.value)} /><button aria-label="Remove item" onClick={() => removeItem(item.id)}>×</button></div>
                  <div className="item-grid"><label>Qty<input type="number" min="0" value={item.quantity} onChange={(e) => updateItem(item.id, "quantity", e.target.value)} /></label><label>Rate<input type="number" min="0" value={item.rate} onChange={(e) => updateItem(item.id, "rate", e.target.value)} /></label></div>
                </div>
              ))}
              <button className="add-item" onClick={addItem}>+ Add line item</button>
              <div className="field-grid adjustment-grid"><label>Tax (%)<input type="number" min="0" value={tax} onChange={(e) => setTax(Number(e.target.value))} /></label><label>Discount (%)<input type="number" min="0" value={discount} onChange={(e) => setDiscount(Number(e.target.value))} /></label></div>
            </section>

            <section className="editor-section">
              <div className="editor-heading"><span>5</span><h2>Notes & payment</h2></div>
              <label>Payment instructions<textarea value={paymentInstructions} onChange={(e) => setPaymentInstructions(e.target.value)} /></label>
              <label>Notes<textarea value={notes} onChange={(e) => setNotes(e.target.value)} /></label>
              <div className="status-actions"><button onClick={() => saveInvoice("Draft")}>Save draft</button><button onClick={() => saveInvoice("Sent")}>Mark sent</button><button className="paid-action" onClick={() => saveInvoice("Paid")}>Mark paid</button></div>
            </section>
          </aside>

          <section className="preview-panel">
            <div className="preview-label"><span>LIVE PREVIEW</span><div><i /> 100%</div></div>
            <article className={`print-invoice template-${template}`} id="invoice-preview" style={{ "--accent": accentColor, fontFamily: font } as CSSProperties}>
              <div className="print-header">
                <div className={`print-brand ${logoPosition === "center" ? "logo-centered" : ""}`}>{logo ? <img style={{ width: logoSize, height: logoSize }} src={logo} alt="Business logo" /> : <div className="print-logo-fallback">AC</div>}<div><strong>{fromName}</strong><small>{template === "minimal" ? "BUSINESS" : "CREATIVE STUDIO"}</small></div></div>
                <div className="print-title"><small>INVOICE</small><strong>{invoiceNumber}</strong></div>
              </div>
              <div className="print-parties">
                <div><small>FROM</small><strong>{fromName}</strong><span>{fromEmail}</span><pre>{fromAddress}</pre></div>
                <div><small>BILL TO</small><strong>{toName}</strong><span>{toEmail}</span><pre>{toAddress}</pre></div>
                <div className="print-dates"><p><small>ISSUE DATE</small><strong>{formatDate(issueDate)}</strong></p><p><small>DUE DATE</small><strong>{formatDate(dueDate)}</strong></p></div>
              </div>
              <table className="print-table">
                <thead><tr><th>DESCRIPTION</th><th>QTY</th><th>RATE</th><th>AMOUNT</th></tr></thead>
                <tbody>{items.map((item) => <tr key={item.id}><td>{item.description}</td><td>{item.quantity}</td><td>{money(item.rate)}</td><td>{money(item.quantity * item.rate)}</td></tr>)}</tbody>
              </table>
              <div className="print-bottom">
                <div className="print-notes"><small>PAYMENT</small><p>{paymentInstructions}</p><small>NOTES</small><p>{notes}</p></div>
                <div className="print-totals">
                  <div><span>Subtotal</span><strong>{money(subtotal)}</strong></div>
                  {discount > 0 && <div><span>Discount ({discount}%)</span><strong>-{money(discountAmount)}</strong></div>}
                  {tax > 0 && <div><span>Tax ({tax}%)</span><strong>{money(taxAmount)}</strong></div>}
                  <div className="print-grand"><span>Total</span><strong>{money(total)}</strong></div>
                </div>
              </div>
              <div className="print-footer"><span>Thank you for your business</span><b>invoicely</b></div>
            </article>
          </section>
        </div>
      </main>
    </>
  );
}
