"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import Header from "../components/header";

type InvoiceRecord = {
  id: string;
  invoiceNumber: string;
  issueDate: string;
  dueDate: string;
  toName: string;
  status: "Draft" | "Sent" | "Paid";
  currency: string;
  total: number;
};

const INVOICE_KEY = "invoicely_invoices";

export default function DashboardPage() {
  const [invoices, setInvoices] = useState<InvoiceRecord[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem(INVOICE_KEY) || "[]");
    setInvoices(Array.isArray(saved) ? saved : []);
  }, []);

  const effectiveStatus = (invoice: InvoiceRecord) => {
    if (invoice.status !== "Paid" && invoice.dueDate && new Date(`${invoice.dueDate}T23:59:59`).getTime() < Date.now()) return "Overdue";
    return invoice.status;
  };

  const money = (value: number, currency = "USD") => {
    const symbols: Record<string, string> = { USD: "$", EUR: "€", GBP: "£", CAD: "C$", AUD: "A$" };
    return `${symbols[currency] || currency}${value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const totals = useMemo(() => {
    const invoiced = invoices.reduce((sum, invoice) => sum + (invoice.total || 0), 0);
    const paid = invoices.filter((invoice) => invoice.status === "Paid").reduce((sum, invoice) => sum + (invoice.total || 0), 0);
    return { invoiced, paid, outstanding: invoiced - paid };
  }, [invoices]);

  const filtered = useMemo(() => invoices.filter((invoice) => {
    const query = search.trim().toLowerCase();
    const matchesSearch = !query || invoice.toName?.toLowerCase().includes(query) || invoice.invoiceNumber?.toLowerCase().includes(query);
    const matchesFilter = filter === "All" || effectiveStatus(invoice) === filter;
    return matchesSearch && matchesFilter;
  }), [invoices, search, filter]);

  function duplicateInvoice(invoice: InvoiceRecord) {
    window.location.href = `/generate?duplicate=${encodeURIComponent(invoice.id)}`;
  }

  function deleteInvoice(id: string) {
    if (!window.confirm("Delete this invoice?")) return;
    const next = invoices.filter((invoice) => invoice.id !== id);
    localStorage.setItem(INVOICE_KEY, JSON.stringify(next));
    setInvoices(next);
  }

  return (
    <>
      <Header />
      <main className="dashboard-page">
        <div className="dashboard-heading">
          <div><span className="eyebrow"><i /> INVOICE DASHBOARD</span><h1>Your invoices</h1></div>
          <Link className="button button-primary" href="/generate">+ Create invoice</Link>
        </div>

        <section className="dashboard-stats">
          <article><span>Total invoiced</span><strong>{money(totals.invoiced)}</strong><small>Across all saved invoices</small></article>
          <article><span>Paid</span><strong>{money(totals.paid)}</strong><small>Successfully collected</small></article>
          <article><span>Outstanding</span><strong>{money(totals.outstanding)}</strong><small>Draft, sent, and overdue</small></article>
        </section>

        <section className="invoice-history">
          <div className="history-toolbar">
            <div><h2>Invoice history</h2><span>{filtered.length} invoice{filtered.length === 1 ? "" : "s"}</span></div>
            <div className="history-controls">
              <input aria-label="Search invoices" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search client or invoice number" />
              <select aria-label="Filter status" value={filter} onChange={(event) => setFilter(event.target.value)}>
                <option>All</option><option>Draft</option><option>Sent</option><option>Paid</option><option>Overdue</option>
              </select>
            </div>
          </div>
          <div className="history-table-wrap">
            {filtered.length === 0 ? (
              <div className="empty-history"><div>＋</div><h3>No invoices found</h3><p>Create your first invoice or adjust your search.</p><Link className="button button-primary" href="/generate">Create invoice</Link></div>
            ) : (
              <table className="history-table">
                <thead><tr><th>Invoice</th><th>Client</th><th>Issue date</th><th>Due date</th><th>Status</th><th>Amount</th><th></th></tr></thead>
                <tbody>
                  {filtered.map((invoice) => (
                    <tr key={invoice.id}>
                      <td><strong>{invoice.invoiceNumber}</strong></td>
                      <td>{invoice.toName || "No client"}</td>
                      <td>{invoice.issueDate ? new Date(`${invoice.issueDate}T12:00:00`).toLocaleDateString() : "—"}</td>
                      <td>{invoice.dueDate ? new Date(`${invoice.dueDate}T12:00:00`).toLocaleDateString() : "—"}</td>
                      <td><span className={`status-badge status-${effectiveStatus(invoice).toLowerCase()}`}>{effectiveStatus(invoice)}</span></td>
                      <td><strong>{money(invoice.total || 0, invoice.currency)}</strong></td>
                      <td><div className="row-actions"><Link href={`/generate?edit=${encodeURIComponent(invoice.id)}`} title="Edit invoice">Edit</Link><button onClick={() => duplicateInvoice(invoice)}>Duplicate</button><button className="delete-action" onClick={() => deleteInvoice(invoice.id)}>Delete</button></div></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
