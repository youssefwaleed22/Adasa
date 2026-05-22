import { HiOutlineClock, HiOutlineCalendar, HiArrowLeft } from "react-icons/hi";
import { Link } from "react-router";

function formatDate(dateStr) {
  return new Intl.DateTimeFormat("ar-SA", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(dateStr));
}

export default function BlogPost({ post, variant = "list" }) {
  if (variant === "grid") {
    return (
      <Link to={`/blog/${post.id}`} className="group block">
      <article className="overflow-hidden rounded-2xl border border-white/5 bg-[#1a1a1a] transition-colors hover:border-white/10">
        <img
          src={post.image}
          alt={post.title}
          className="h-48 w-full object-cover"
        />
        <div className="p-5">
          <PostMeta post={post} />
          <h2 className="mt-3 text-lg font-bold text-white transition-colors group-hover:text-[#F26522]">
            {post.title}
          </h2>
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#9ca3af]">
            {post.excerpt}
          </p>
          <PostFooter post={post} compact />
        </div>
      </article>
      </Link>
    );
  }

  return (
    <Link to={`/blog/${post.id}`} className="group">
      <article
        dir="rtl"
        className="flex flex-col overflow-hidden rounded-2xl border border-white/5 bg-[#1a1a1a] transition-colors hover:border-white/10 sm:flex-row"
      >
        <div className="relative h-52 w-full shrink-0 sm:h-auto sm:min-h-[220px] sm:w-72 md:w-80 lg:w-96">
          <img
            src={post.image}
            alt={post.title}
            className="h-full w-full object-cover sm:absolute sm:inset-0 sm:rounded-s-2xl"
          />
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6 md:p-7">
          <PostMeta post={post} />
          <h2 className="mt-4 text-xl font-bold leading-snug text-white transition-colors group-hover:text-[#F26522] md:text-2xl">
            {post.title}
          </h2>
          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[#9ca3af] md:line-clamp-3 md:text-base">
            {post.excerpt}
          </p>
          <PostFooter post={post} />
        </div>
      </article>
    </Link>
  );
}

function PostMeta({ post }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#9ca3af]">
      <span className="rounded-md bg-[#F26522] px-3 py-1 text-xs font-medium text-white">
        {post.category}
      </span>
      <span className="flex items-center gap-1.5">
        <HiOutlineClock className="h-4 w-4 shrink-0" aria-hidden />
        {post.readTime}
      </span>
      <span className="flex items-center gap-1.5">
        <HiOutlineCalendar className="h-4 w-4 shrink-0" aria-hidden />
        {formatDate(post.date)}
      </span>
    </div>
  );
}

function PostFooter({ post, compact = false }) {
  return (
    <div
      className={`mt-auto flex items-center justify-between gap-4 ${
        compact ? "mt-5" : "mt-6 pt-2"
      }`}
    >
      <span className="flex items-center gap-2 text-sm font-medium text-[#F26522] transition-colors group-hover:text-[#ff7a3d]">
        اقرأ المقال
        <HiArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" aria-hidden />
      </span>

      <div className="flex items-center gap-3">
        <img
          src={post.author.avatar}
          alt={post.author.name}
          className="h-10 w-10 rounded-full object-cover ring-2 ring-white/10"
        />
        <div className="text-right">
          <p className="text-sm font-semibold text-white">{post.author.name}</p>
          {!compact && (
            <p className="text-xs text-[#9ca3af]">{post.author.role}</p>
          )}
        </div>
      </div>
    </div>
  );
}
