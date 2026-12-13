import Link from "next/link";
import { Brand } from "@/components/Navbar";

export function SiteFooter() {
  return (
    <footer className="home-footer">
      <div className="home-footer-inner">
        <div className="footer-brand-block"><Brand /><p>One Platform. All AI Tools. Work smarter with focused AI experiences for ideas, documents and daily productivity.</p></div>
        <nav className="footer-column" aria-label="Explore"><strong>Explore</strong><Link href="/tools">Explore Tools</Link><Link href="/#categories">Categories</Link><Link href="/pricing">Pricing</Link></nav>
        <nav className="footer-column" aria-label="Company"><strong>Company</strong><Link href="/about">About</Link><Link href="/contact">Contact</Link><Link href="/privacy">Privacy Policy</Link><Link href="/terms">Terms of Service</Link></nav>
      </div>
      <div className="home-footer-bottom"><span>© {new Date().getFullYear()} AI PowerHub. All rights reserved.</span></div>
    </footer>
  );
}