import { footerColumns } from '../data';
import './Footer.css';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        {footerColumns.map((col) => (
          <div key={col.title}>
            <h2 className="text-h3">{col.title}</h2>
            <ul className="footer__list">
              {col.lines.map((line) => (
                <li className="text-caption" key={line}>
                  {line}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  );
}
