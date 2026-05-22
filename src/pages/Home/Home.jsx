import { Link } from "react-router";
import { HiArrowLeft } from "react-icons/hi";
import data from "../../../posts.json";
import BlogPost from "../../Components/BlogPost/BlogPost";

const featuredPosts = data.posts.filter((post) => post.featured).slice(0, 3);

export default function Home() {
  return (
    <div className="mx-auto max-w-7xl px-5 md:px-8">
      <section className="rounded-2xl border border-white/5 bg-[#1a1a1a] px-6 py-12 text-center md:px-12 md:py-16">
        <p className="text-sm font-medium text-[#F26522]">مرحباً بك في عدسة</p>
        <h1 className="mt-3 text-3xl font-bold leading-tight text-white md:text-5xl">
          عالم التصوير الفوتوغرافي
          <span className="mt-2 block text-2xl text-[#9ca3af] md:text-3xl">
            نصائح، تقنيات، وإلهام يومي
          </span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#9ca3af] md:text-base">
          مدونة عربية مخصصة لعشاق التصوير. اكتشف مقالات عملية عن الإضاءة،
          التكوين، المعدات، وكل ما تحتاجه لتطوير مهاراتك.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/blog"
            className="rounded-full bg-[#F26522] px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#ff7a3d] hover:shadow-[0_0_24px_rgba(242,101,34,0.4)]"
          >
            تصفح المدونة
          </Link>
          <Link
            to="/about"
            className="rounded-full border border-white/10 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/5"
          >
            من نحن
          </Link>
        </div>
      </section>

      <section className="mt-14">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-2xl font-bold text-white md:text-3xl">مقالات مميزة</h2>
          <Link
            to="/blog"
            className="flex items-center gap-1.5 text-sm font-medium text-[#F26522] transition-colors hover:text-[#ff7a3d]"
          >
            عرض الكل
            <HiArrowLeft className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-6 flex flex-col gap-5">
          {featuredPosts.map((post) => (
            <BlogPost key={post.id} post={post} variant="list" />
          ))}
        </div>
      </section>
    </div>
  );
}
