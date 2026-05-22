import { Link } from "react-router";
import { HiOutlineClock } from "react-icons/hi";

export default function RelatedPostCard({ post }) {
  return (
    <Link
      to={`/blog/${post.id}`}
      className="group relative block h-72 overflow-hidden rounded-2xl"
    >
      <img
        src={post.image}
        alt={post.title}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

      <div className="relative flex h-full flex-col justify-between p-5" dir="rtl">
        <span className="w-fit rounded-md bg-[#F26522] px-3 py-1 text-xs font-medium text-white">
          {post.category}
        </span>

        <div>
          <h3 className="text-lg font-bold leading-snug text-white">{post.title}</h3>
          <div className="mt-3 flex items-center justify-between gap-3">
            <span className="flex items-center gap-1.5 text-xs text-[#d1d5db]">
              <HiOutlineClock className="h-3.5 w-3.5" aria-hidden />
              {post.readTime}
            </span>
            <div className="flex items-center gap-2">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="h-8 w-8 rounded-full object-cover ring-2 ring-white/20"
              />
              <span className="text-xs font-medium text-white">{post.author.name}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
