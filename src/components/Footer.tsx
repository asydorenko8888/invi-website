import Link from "next/link";
import { company, navLinks } from "@/lib/company";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__container">
        <div className="site-footer__grid">
          <div className="site-footer__company">
            <p className="site-footer__brand">{company.name}</p>
            <p className="site-footer__blurb">
              Florida-based flatbed freight transportation focused on safety,
              reliability, and professional cargo handling.
            </p>
            <p className="site-footer__usdot">USDOT #{company.usdot}</p>
          </div>

          <div className="site-footer__nav">
            <p className="site-footer__label">Navigation</p>
            <ul>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__contact">
            <p className="site-footer__label">Contact</p>
            <address>
              <p>
                {company.address.street}
                <br />
                {company.address.city}, {company.address.state}{" "}
                {company.address.zip}
              </p>
              <p>
                <a href={company.phoneHref}>{company.phone}</a>
              </p>
              <p>
                <a href={company.emailHref}>{company.email}</a>
              </p>
            </address>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>
            © 2026 {company.name}. All rights reserved. Website by{" "}
            <a
              href="https://professorwebstudio.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Professor Web Studio
            </a>
          </p>
          <div className="site-footer__legal">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms-of-use">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
