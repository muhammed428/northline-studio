import Link from "next/link";
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import Logo from "@/components/site/Logo";
import { NAV_LINKS, SERVICES, SITE } from "@/data/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="visually-hidden">
        Northline Studio footer
      </h2>
      <div className="container">
        <div className="row gy-5 footer-top">
          <div className="col-12 col-lg-4">
            <Logo tone="light" />
            <p className="footer-blurb">
              An independent digital product studio in Kannur, Kerala — designing and building
              websites, stores and brands that move business forward.
            </p>
            <p className="footer-avail">
              <span className="pulse-dot" aria-hidden="true" />
              {SITE.availability}
            </p>
          </div>

          <div className="col-6 col-lg-2">
            <h3 className="footer-title">Sitemap</h3>
            <ul className="footer-list" role="list">
              <li>
                <Link href="/">Home</Link>
              </li>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-6 col-lg-3">
            <h3 className="footer-title">Services</h3>
            <ul className="footer-list" role="list">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services#${service.slug}`}>{service.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-12 col-lg-3">
            <h3 className="footer-title">Studio</h3>
            <ul className="footer-contact" role="list">
              <li>
                <Mail size={16} aria-hidden="true" />
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </li>
              <li>
                <Phone size={16} aria-hidden="true" />
                <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
              </li>
              <li>
                <MapPin size={16} aria-hidden="true" />
                <address>
                  {SITE.address.line1}, {SITE.address.line2}, {SITE.address.region}
                </address>
              </li>
            </ul>
            <ul className="footer-socials" role="list" aria-label="Social links">
              {SITE.socials.map((social) => (
                <li key={social.label}>
                  <a href={social.href} target="_blank" rel="noopener noreferrer">
                    {social.label}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {year} {SITE.name}. All rights reserved.
          </p>
          <p className="footer-credit">
            Built by{" "}
            <a href={SITE.credit.linkedin} target="_blank" rel="noopener noreferrer">
              {SITE.credit.name}
            </a>
            <a
              href={SITE.credit.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Muhammed TP on GitHub"
            >
              <Github size={15} aria-hidden="true" />
            </a>
            <a
              href={SITE.credit.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Muhammed TP on LinkedIn"
            >
              <Linkedin size={15} aria-hidden="true" />
            </a>
          </p>
        </div>
      </div>

      <div className="footer-watermark" aria-hidden="true">
        northline
      </div>
    </footer>
  );
}
