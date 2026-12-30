import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Logo from "@/components/site/Logo";

export default function NotFound() {
  return (
    <main className="not-found" id="main-content">
      <div className="not-found-bg" aria-hidden="true">
        <span className="hero-grid" />
        <span className="hero-glow hero-glow-blue" />
      </div>
      <div className="container not-found-inner">
        <div className="not-found-top">
          <Logo tone="light" />
          <span className="eyebrow-pill">
            <span className="pulse-dot" aria-hidden="true" /> Error 404
          </span>
        </div>

        <div className="not-found-body">
          <p className="not-found-code" aria-hidden="true">
            4<span>0</span>4
          </p>
          <p className="eyebrow eyebrow-on-dark">
            <span className="eyebrow-num">✳</span> Off the map
          </p>
          <h1 className="not-found-title">
            This page took a <span className="hero-accent">different route.</span>
          </h1>
          <p className="not-found-copy">
            The link may be broken, or the page has moved. Let&apos;s get you back to something
            useful — the work, the services, or a conversation about your next project.
          </p>
          <div className="not-found-actions">
            <Link href="/" className="btn-nl btn-nl-lime btn-nl-lg">
              <span className="magnetic-inner">
                <ArrowLeft size={18} aria-hidden="true" /> Back to home
              </span>
            </Link>
            <Link href="/work" className="btn-nl btn-nl-ghost btn-nl-lg">
              <span className="magnetic-inner">
                See our work <ArrowUpRight size={18} aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>

        <div className="not-found-foot">
          <span>Northline Studio · Kannur, Kerala</span>
          <Link href="/contact" className="text-link text-link-light">
            Report a broken link <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </main>
  );
}
