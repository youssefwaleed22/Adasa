import { Link } from "react-router";
import { HiMenu, HiViewGrid } from "react-icons/hi";
import logo from "../../assets/logo.svg";

const footerLinkClass =
  "rounded-full px-4 py-1.5 text-xs font-medium text-[#9ca3af] transition-all duration-200 hover:bg-white/5 hover:text-white md:px-5 md:py-2 md:text-sm";

export default function Footer() {
  return (
    <footer className="fixed bottom-0 inset-x-0 z-50 border-t border-white/5 bg-[#0a0a0a]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-3 md:px-8">
        <div className="flex items-center gap-3">
          <img src={logo} alt="" className="h-8 w-8 opacity-90" aria-hidden />
          <p className="text-xs text-[#9ca3af] md:text-sm">
            © {new Date().getFullYear()} عدسة — عالم التصوير الفوتوغرافي
          </p>
        </div>

        <nav
          className="flex items-center gap-1 rounded-full border border-white/10 bg-[#1a1a1a]/80 p-1"
          aria-label="روابط التذييل"
        >
          <Link to="/" className={footerLinkClass}>
            الرئيسية
          </Link>
          <Link to="/blog" className={footerLinkClass}>
            المدونة
          </Link>
          <Link to="/about" className={footerLinkClass}>
            من نحن
          </Link>
          <Link to="/contact" className={footerLinkClass}>
            تواصل معنا
          </Link>
        </nav>

        
      </div>
    </footer>
  );
}
