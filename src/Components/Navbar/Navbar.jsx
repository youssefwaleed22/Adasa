import { Link, NavLink } from "react-router";
import { HiOutlineSearch } from "react-icons/hi";
import logo from "../../assets/logo.svg";

const navClass = ({ isActive }) =>
  `rounded-full px-5 py-2 text-sm font-medium transition-all duration-200 ${
    isActive
      ? "bg-[#F26522] text-white shadow-[0_0_20px_rgba(242,101,34,0.35)]"
      : "text-[#9ca3af] hover:text-white"
  }`;

export default function Navbar() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-white/5 bg-[#0a0a0a]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 md:px-8">
        <Link to="/" className="flex shrink-0 items-center gap-3 transition-opacity hover:opacity-90">
          <img src={logo} alt="عدسة" className="h-11 w-11" />
          <div className="leading-tight">
            <span className="block text-lg font-bold text-white">عدسة</span>
            <span className="block text-xs text-[#9ca3af]">عالم التصوير الفوتوغرافي</span>
          </div>
        </Link>

        <nav
          className="hidden items-center gap-1 rounded-full border border-white/10 bg-[#1a1a1a]/80 p-1 md:flex"
          aria-label="التنقل الرئيسي"
        >
          <NavLink to="/" end className={navClass}>
            الرئيسية
          </NavLink>
          <NavLink to="/blog" className={navClass}>
            المدونة
          </NavLink>
          <NavLink to="/about" className={navClass}>
            من نحن
          </NavLink>
          <NavLink to="/contact" className={navClass}>
            تواصل معنا
          </NavLink>
        </nav>

        <div className="flex shrink-0 items-center gap-3 md:gap-4">
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#9ca3af] transition-colors hover:bg-white/5 hover:text-white"
            aria-label="بحث"
          >
            <HiOutlineSearch className="h-5 w-5" />
          </button>
          <Link
            to="/blog"
            className="rounded-full bg-[#F26522] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#ff7a3d] hover:shadow-[0_0_24px_rgba(242,101,34,0.4)]"
          >
            ابدأ القراءة
          </Link>
        </div>
      </div>
    </header>
  );
}
