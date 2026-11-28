import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { siteConfig } from "@/content/site";

const year = new Date().getFullYear();

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="site-footer__grid">
          <div>
            <p className="site-footer__wordmark">{siteConfig.name}</p>
            <p className="lede" style={{ marginTop: "1rem", maxWidth: "42ch" }}>
              {siteConfig.description}
            </p>
            <p className="fictional-note" style={{ marginTop: "1.5rem" }}>
              {siteConfig.fictionalNotice}
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <p className="eyebrow" style={{ marginBottom: "1rem" }}>Navigation</p>
            <ul className="footer-links">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/projects">Projects</Link></li>
              <li><Link href="/studio">Studio</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </nav>

          <div>
            <p className="eyebrow" style={{ marginBottom: "1rem" }}>Contact</p>
            <ul className="footer-links">
              <li>
                <a href={`mailto:${siteConfig.email}`} className="inline-flex items-center gap-2">
                  <Mail size={16} aria-hidden="true" />
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2">
                  <ArrowUpRight size={16} aria-hidden="true" />
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>© {year} {siteConfig.name}. Fictional studio.</span>
          <span>Spaces shaped by intention.</span>
        </div>
      </div>
    </footer>
  );
}
