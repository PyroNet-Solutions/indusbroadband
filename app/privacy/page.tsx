import type { Metadata } from "next";
import { site, telHref, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How Indus Broadband (Pvt) Ltd collects, uses and protects customer information, and how to ask to see, correct or delete it.",
  alternates: { canonical: "/privacy/" },
};

export default function Privacy() {
  return (
    <>
      <section className="page-hero"><div className="wrap">
        <span className="eyebrow">Legal</span>
        <h1>Privacy <span className="grad-text">policy.</span></h1>
      </div></section>
      <section className="sec"><div className="wrap prose reveal">
        <p>Last updated: 19 December 2026</p>
        <p>This policy explains what personal information {site.legalName} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) holds about customers and visitors, how we use it, and how you can ask us about it.</p>

        <h2>Information we hold</h2>
        <p>To provide internet service we hold your name, phone and WhatsApp number, address, and package. We may also hold your email address if you give it, and your CNIC where you choose to provide it. We keep invoices, payments and receipts, support tickets, and any payment screenshots you send us.</p>

        <h2>Connection records</h2>
        <p>To run your connection we record technical details: your PPPoE username, the IP address and port range assigned to you and when, your device&apos;s MAC address, connection times, and how much data you use. We use these to keep the service working, fix faults, bill correctly and meet legal requirements.</p>

        <h2>Messages we send you</h2>
        <p>We send service messages by SMS, WhatsApp and email, such as payment received, bills, expiry reminders and support updates. WhatsApp messages are sent through Meta&apos;s WhatsApp Business Platform, so your phone number and the message content are processed by Meta under its own terms. You can reply STOP to stop offers and promotions. Payment and account messages will still be sent.</p>

        <h2>Who can see your information</h2>
        <ul>
          <li>Our staff, as needed for their work.</li>
          <li>Your dealer, if you were connected through one.</li>
          <li>Providers that host our systems or deliver our messages.</li>
          <li>Banks and payment services, when you pay us.</li>
          <li>Authorities, when Pakistani law requires it.</li>
        </ul>
        <p>We do not sell your information.</p>

        <h2>This website</h2>
        <p>The Get Connected form does not store anything on this website. When you press Send, it opens WhatsApp with your details filled in, and nothing is sent until you send the message yourself. The site remembers your light or dark theme choice in your browser.</p>
        <p>We show ads through Google AdSense. Google and its partners may use cookies and similar technology to show ads and measure them. Read <a href="https://policies.google.com/technologies/partner-sites" rel="noopener noreferrer" target="_blank">how Google uses data from sites that use its services</a>, and manage your choices in <a href="https://adssettings.google.com" rel="noopener noreferrer" target="_blank">Google&apos;s ad settings</a>.</p>

        <h2>How long we keep it</h2>
        <p>We keep your information while you are a customer, and afterwards for as long as we need it for accounts, disputes and legal requirements.</p>

        <h2 id="data-deletion">Your rights and data deletion</h2>
        <p>You can ask to see the information we hold about you, to have it corrected, or to have it deleted. To ask, email <a href={`mailto:${site.email}`}>{site.email}</a> or message us on WhatsApp at <a href={waLink("Hi, I want to make a privacy request: ")}>{site.whatsapp.display}</a>. Tell us your name, the phone number on your account and what you want done. We may ask you to confirm who you are before we act, to protect your account.</p>
        <p>After we confirm your identity, we will review your request and reply to tell you what we have done. Some records, such as invoices and payments, we must keep by law, and we cannot delete those. We will tell you what we kept and why. Deleting your information may also mean we can no longer provide your service.</p>

        <h2>Children</h2>
        <p>Our service is for account holders who are adults. We do not knowingly collect information from children.</p>

        <h2>Security</h2>
        <p>We take reasonable measures to protect your information. No system is completely secure, so we cannot promise absolute security.</p>

        <h2>Changes to this policy</h2>
        <p>We may update this policy. The date at the top shows when it last changed.</p>

        <h2>Contact us</h2>
        <p>{site.legalName}<br />{site.address}</p>
        <p>Email: <a href={`mailto:${site.email}`}>{site.email}</a><br />
        Phone: {site.helplines.map((n, i) => <span key={n}>{i > 0 && ", "}<a href={telHref(n)}>{n}</a></span>)}<br />
        WhatsApp: <a href={waLink()}>{site.whatsapp.display}</a></p>
      </div></section>
    </>
  );
}
