import { useMemo } from "react";
import { Link, useParams } from "react-router";
import {
  HiOutlineCalendar,
  HiOutlineClock,
  HiOutlineHome,
  HiOutlineCamera,
  HiOutlineMail,
  HiArrowLeft,
  HiOutlineShare,
  HiOutlineLink,
} from "react-icons/hi";
import data from "../../../posts.json";
import { parsePostContent, getHeadings } from "../../utils/parsePostContent";
import RelatedPostCard from "../../Components/RelatedPostCard/RelatedPostCard";

function formatDate(dateStr) {
  return new Intl.DateTimeFormat("ar-SA", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(dateStr));
}

function getRelatedPosts(posts, currentPost, limit = 3) {
  const others = posts.filter((p) => p.id !== currentPost.id);
  const sameCategory = others.filter((p) => p.category === currentPost.category);
  const rest = others.filter((p) => p.category !== currentPost.category);
  return [...sameCategory, ...rest].slice(0, limit);
}

export default function BlogDetails() {
  const { id } = useParams();
  const { posts } = data;

  const post = posts.find((p) => p.id === Number(id));

  const contentBlocks = useMemo(
    () => (post ? parsePostContent(post.content) : []),
    [post]
  );
  const headings = useMemo(() => getHeadings(contentBlocks), [contentBlocks]);
  const relatedPosts = useMemo(
    () => (post ? getRelatedPosts(posts, post) : []),
    [post, posts]
  );

  if (!post) {
    return (
      <section className="mx-auto max-w-7xl px-5 py-20 text-center md:px-8" dir="rtl">
        <h1 className="text-2xl font-bold text-white">المقال غير موجود</h1>
        <Link
          to="/blog"
          className="mt-6 inline-flex items-center gap-2 text-[#F26522] hover:text-[#ff7a3d]"
        >
          العودة للمدونة
          <HiArrowLeft className="h-4 w-4" />
        </Link>
      </section>
    );
  }

  return (
    <article>
      {/* Hero */}
      <header className="relative min-h-[420px] overflow-hidden">
        <img
          src={post.image}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />

        <div className="relative mx-auto max-w-7xl px-5 py-10 md:px-8 md:py-14" dir="rtl">
          <nav className="flex flex-wrap items-center gap-2 text-sm text-[#d1d5db]">
            <Link to="/" className="transition-colors hover:text-white">
              <HiOutlineHome className="h-4 w-4" aria-label="الرئيسية" />
            </Link>
            <span className="text-[#6b7280]">›</span>
            <Link to="/blog" className="transition-colors hover:text-white">
              المدونة
            </Link>
            <span className="text-[#6b7280]">›</span>
            <span className="text-white">{post.category}</span>
          </nav>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-[#d1d5db]">
            <span className="rounded-md bg-[#F26522] px-3 py-1 text-xs font-medium text-white">
              {post.category}
            </span>
            <span className="flex items-center gap-1.5">
              <HiOutlineCalendar className="h-4 w-4" aria-hidden />
              {formatDate(post.date)}
            </span>
            <span className="flex items-center gap-1.5">
              <HiOutlineClock className="h-4 w-4" aria-hidden />
              {post.readTime}
            </span>
          </div>

          <h1 className="mt-6 max-w-4xl text-3xl font-bold leading-tight text-white md:text-4xl lg:text-5xl">
            {post.title}
          </h1>

          <div className="mt-8 inline-flex items-center gap-3 rounded-xl border border-white/10 bg-black/40 px-4 py-3 backdrop-blur-sm">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="h-12 w-12 rounded-full object-cover ring-2 ring-white/10"
            />
            <div>
              <p className="font-semibold text-white">{post.author.name}</p>
              <p className="text-sm text-[#9ca3af]">{post.author.role}</p>
            </div>
          </div>
        </div>
      </header>

      {/* Content + table of contents */}
      <section className="mx-auto max-w-7xl px-5 py-12 md:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:gap-12" dir="rtl">
          {headings.length > 0 && (
            <aside className="lg:w-72 lg:shrink-0">
              <div className="sticky top-24 rounded-2xl border border-white/10 bg-[#1a1a1a] p-5">
                <h2 className="flex items-center gap-2 text-base font-bold text-white">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F26522]/20 text-[#F26522]">
                    ≡
                  </span>
                  محتويات المقال
                </h2>
                <ol className="mt-5 space-y-3">
                  {headings.map((item, index) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="flex items-center gap-3 text-sm text-[#9ca3af] transition-colors hover:text-[#F26522]"
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/5 text-xs text-[#9ca3af]">
                          {index + 1}
                        </span>
                        {item.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </aside>
          )}

          <div className="min-w-0 flex-1">
            <p className="rounded-xl border border-[#F26522]/30 bg-[#F26522]/10 p-5 text-sm leading-relaxed text-[#e5e7eb] md:text-base">
              {post.excerpt}
            </p>

            <div className="mt-10 space-y-8">
              {contentBlocks.map((block, index) => {
                if (block.type === "heading") {
                  return (
                    <h2
                      key={block.id}
                      id={block.id}
                      className="flex scroll-mt-28 items-center gap-2 text-2xl font-bold text-white md:text-3xl"
                    >
                      <HiOutlineCamera className="h-6 w-6 shrink-0 text-[#F26522]" aria-hidden />
                      {block.title}
                    </h2>
                  );
                }

                return (
                  <p
                    key={index}
                    className="text-base leading-relaxed text-[#9ca3af] md:text-lg"
                  >
                    {block.text}
                  </p>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Share + author + newsletter */}
      <section className="border-t border-white/5 bg-[#0a0a0a] py-12">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div
            className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#1a1a1a] px-5 py-4"
            dir="rtl"
          >
            <span className="flex items-center gap-2 text-sm text-[#9ca3af]">
              <HiOutlineShare className="h-4 w-4" />
              شارك المقال
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => navigator.clipboard?.writeText(window.location.href)}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-[#9ca3af] transition-colors hover:border-[#F26522]/40 hover:text-white"
                aria-label="نسخ الرابط"
              >
                <HiOutlineLink className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-3" dir="rtl">
            <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-[#1a1a1a] p-6 md:p-8">
              <p className="text-sm font-medium text-[#F26522]">كاتب المقال</p>
              <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center">
                <img
                  src={post.author.avatar}
                  alt={post.author.name}
                  className="h-20 w-20 rounded-2xl object-cover ring-2 ring-white/10"
                />
                <div>
                  <h3 className="text-xl font-bold text-white">{post.author.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#9ca3af]">
                    {post.author.role} — مصور محترف شغوف بمشاركة المعرفة والخبرات في عالم
                    التصوير الفوتوغرافي.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#F26522]/20 bg-gradient-to-b from-[#2a1810] to-[#1a1a1a] p-6 text-center">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#F26522]/20 text-[#F26522]">
                <HiOutlineMail className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-lg font-bold text-white">لا تفوت جديدنا</h3>
              <p className="mt-2 text-sm text-[#9ca3af]">
                اشترك للحصول على أحدث المقالات
              </p>
              <Link
                to="/blog"
                className="mt-5 block w-full rounded-lg bg-[#F26522] py-3 text-sm font-medium text-white transition-colors hover:bg-[#ff7a3d]"
              >
                تصفح المزيد
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Related posts */}
      {relatedPosts.length > 0 && (
        <section className="border-t border-white/5 py-12">
          <div className="mx-auto max-w-7xl px-5 md:px-8" dir="rtl">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-white md:text-2xl">
                  مقالات قد تعجبك
                </h2>
                <p className="mt-1 text-sm text-[#9ca3af]">
                  استكشف المزيد من المحتوى المميز
                </p>
              </div>
              <Link
                to="/blog"
                className="flex items-center gap-1 text-sm font-medium text-[#F26522] hover:text-[#ff7a3d]"
              >
                عرض الكل
                <HiArrowLeft className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedPosts.map((related) => (
                <RelatedPostCard key={related.id} post={related} />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
