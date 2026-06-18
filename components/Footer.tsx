import { footerDisclaimers, navigation } from "@/lib/content";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-brand">
        <span className="brand-mark">NISD</span>
        <div>
          <strong>Nigeria Investigation Standards Desk</strong>
          <p>Public-interest legal information for investigation literacy, evidence discipline, and due process in Nigeria.</p>
        </div>
      </div>
      <div className="footer-grid">
        <div>
          <h3>Navigation</h3>
          <div className="footer-links">
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>{item.label}</a>
            ))}
          </div>
        </div>
        <div>
          <h3>Disclaimers</h3>
          <ul className="footer-disclaimers">
            {footerDisclaimers.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
