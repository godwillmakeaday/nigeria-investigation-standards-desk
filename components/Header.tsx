import { navigation } from "@/lib/content";

export function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Nigeria Investigation Standards Desk home">
        <span className="brand-mark">NISD</span>
        <span>
          <strong>Nigeria Investigation</strong>
          <small>Standards Desk</small>
        </span>
      </a>
      <nav className="nav" aria-label="Main navigation">
        {navigation.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
