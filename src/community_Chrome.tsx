import type { MouseEvent, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';

const LOGO = 'https://ik.imagekit.io/ideas365logo/LOGO_iDEAS365Black.png?updatedAt=1772818424343';
const BACK_IMG = 'https://ik.imagekit.io/ideas365logo/BACK%20(1)%20(1).png?updatedAt=1773177420277';

/**
 * BACK follows the actual in-app route hierarchy.
 *
 * React Router keeps document.referrer unchanged while navigating between
 * /community and /community/:slug. Using history.back() based on referrer
 * therefore skips the article list and can leave the Community section.
 *
 * React Router's history state contains an `idx` for entries created inside
 * this SPA: idx > 0 means there is an in-app page to return to. On a direct
 * visit (or the root Community list), use the explicit parent fallback.
 */
export function Chrome({ children, back }: { children: ReactNode; back: string }) {
  const navigate = useNavigate();

  function handleBack(event: MouseEvent<HTMLAnchorElement>) {
    // Keep normal browser behavior for modified clicks / opening a new tab.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    const routeIndex = window.history.state?.idx;

    if (typeof routeIndex === 'number' && routeIndex > 0) {
      navigate(-1);
      return;
    }

    // The article page's parent is the Community list (SPA route).
    if (back.startsWith('/community')) {
      navigate(back);
      return;
    }

    // The Community list's parent is the static island map.
    window.location.assign(back);
  }

  return (
    <div className="cm-page">
      <header className="cm-header">
        <a href="/index.html" aria-label="กลับสู่หน้าหลัก iDEAS365" title="หน้าหลัก iDEAS365">
          <img src={LOGO} alt="iDEAS365" className="logo-img" />
        </a>
      </header>
      {children}
      <footer className="cm-footer">
        <p className="footer-brand"><span className="dot-r">J</span><span className="dot-g">Y</span><span className="dot-b">N</span><span className="dot-y">E</span>&nbsp;:&nbsp;iDEAS365</p>
        <p className="footer-tagline">Smart Lazy Style</p>
        <p className="footer-copy">© 2026 All right reserved &nbsp;|&nbsp; Created by iDEAS365 x Generative AI</p>
      </footer>
      <a
        href={back}
        className="cm-back"
        aria-label="ย้อนกลับไปหน้าก่อนหน้า"
        title="ย้อนกลับ"
        onClick={handleBack}
      >
        <img src={BACK_IMG} alt="BACK" />
      </a>
    </div>
  );
}
