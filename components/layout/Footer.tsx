"use client";

import React from "react";
import Icon from "@/components/ui/Icon";
import Link from "next/link";
import FooterBadges from "./FooterBadges";
import { TextHoverEffect } from "@/components/ui/TextHoverEffect";
import { site } from "@/lib/site";

export default function Footer() {
  const handleScrollToTop = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const startPosition =
      window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
    if (startPosition === 0) return;

    const duration = Math.min(1100, Math.max(550, Math.sqrt(startPosition) * 16));
    let startTime: number | null = null;

    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const step = (currentTime: number) => {
      if (startTime === null) startTime = currentTime;
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = easeInOutCubic(progress);

      window.scrollTo(0, Math.round(startPosition * (1 - ease)));

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  };

  return (
    <footer className="ft-exact">
      {/* Interactive cursor-following spotlight "SUFFIX IT" stroke watermark */}
      <div className="ft-watermark-wrap" aria-hidden="true">
        <TextHoverEffect text="SUFFIX IT" />
      </div>

      <div className="w ft-container">
        <div className="ft-main-grid">
          {/* Column 1: Brand & Contact Info */}
          <div className="ft-col ft-col-brand">
            <Link href="/" className="ft-brand-header">
              <img
                src="/assets/img/Suffix-Logo-Dark.png"
                alt="Suffix IT ultimate solutions"
                width={170}
                height={62}
                className="ft-logo-dark"
                style={{ objectFit: "contain", height: "auto", maxWidth: "170px" }}
              />
            </Link>

            <p className="ft-brand-text !mb-4">
              Enterprise software, cloud infrastructure, and connected technology solutions built around your business operations since 2017.
            </p>

            <div className="ft-contact-list !gap-2.5 !mb-4">
              <div className="ft-contact-row">
                <div className="ft-icon-box">
                  <Icon name="map-pin" size={16} />
                </div>
                <div className="ft-contact-text !text-xs">
                  Cha-70,70/A, Rupayan Millennium Square (9A), Progoti Sharoni, North Badda, Gulshan, Dhaka-1212.
                </div>
              </div>

              <div className="ft-contact-row">
                <div className="ft-icon-box">
                  <Icon name="mail" size={15} />
                </div>
                <a href={`mailto:${site.email}`} className="ft-contact-link !text-xs">
                  {site.email}
                </a>
              </div>

              <div className="ft-contact-row">
                <div className="ft-icon-box">
                  <Icon name="phone" size={15} />
                </div>
                <a href={site.phoneHref} className="ft-contact-link !text-xs">
                  {site.phone}
                </a>
              </div>
            </div>

            <div className="ft-social-row">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="ft-social-sq"
                aria-label="Facebook"
              >
                <Icon name="facebook" size={17} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="ft-social-sq"
                aria-label="LinkedIn"
              >
                <Icon name="linkedin" size={17} />
              </a>
            </div>
          </div>

          {/* Column 2: Products */}
          <div className="ft-col ft-col-links">
            <h4 className="ft-title">PRODUCTS</h4>
            <ul className="ft-quick-links">
              <li><Link href="/products/rupantar-erp">Rupantar ERP</Link></li>
              <li><Link href="/products/rupantar-hcm">Rupantar HCM</Link></li>
              <li><Link href="/products/payroll-system">Payroll System</Link></li>
              <li><Link href="/products/field-force">Field Force</Link></li>
              <li><Link href="/products/smart-pos">Smart POS</Link></li>
              <li><Link href="/products/interconnect-billing">Interconnect Billing</Link></li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="ft-col ft-col-links">
            <h4 className="ft-title">SERVICES</h4>
            <ul className="ft-quick-links">
              <li><Link href="/services/custom-software">Custom Software</Link></li>
              <li><Link href="/services/web-ecommerce">Web &amp; E-commerce</Link></li>
              <li><Link href="/services/it-infrastructure">IT Infrastructure</Link></li>
              <li><Link href="/services/it-ot-security">IT &amp; OT Security</Link></li>
              <li><Link href="/services/system-integration">System Integration</Link></li>
              <li><Link href="/services/industrial-energy-monitoring">Industrial Monitoring</Link></li>
            </ul>
          </div>

          {/* Column 4: Quick Links */}
          <div className="ft-col ft-col-links">
            <h4 className="ft-title">COMPANY</h4>
            <ul className="ft-quick-links">
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/#products">All Products</Link></li>
              <li><Link href="/#services">All Services</Link></li>
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/career">Career</Link></li>
              <li><Link href="/contact">Book A Demo</Link></li>
            </ul>
          </div>

          {/* Column 5: Certifications, Memberships & Partnerships */}
          <div className="ft-col ft-col-badges">
            <FooterBadges />
          </div>
        </div>

        {/* Bottom Bar: Copyright & Floating Circular Back to Top */}
        <div className="ft-bottom-bar">
          <p className="ft-copyright">
            &copy; 2026 All Rights Reserved by{" "}
            <Link href="/" className="ft-cr-link">
              Suffix IT Limited
            </Link>
          </p>

          <button
            type="button"
            onClick={handleScrollToTop}
            className="ft-scroll-top cursor-pointer border-0 outline-none"
            aria-label="Back to top"
          >
            <Icon name="arrow-up" size={20} />
          </button>
        </div>
      </div>
    </footer>
  );
}
