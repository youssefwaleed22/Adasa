import { useState, useEffect } from 'react'
import { HiOutlineSearch, HiMenu, HiViewGrid } from 'react-icons/hi'
import data from "../../../posts.json"
import CategItem from '../../Components/categItem/CategItem';
import BlogPost from '../../Components/BlogPost/BlogPost';
import Pagination from '../../Components/Pagination/Pagination';

const POSTS_PER_PAGE = 6;

export default function Blog() {
  const [view, setView] = useState("list");
  const [selectedCategory, setSelectedCategory] = useState("الكل");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const { categories, posts } = data
  const allCategoriesNames = [...new Set(categories.map(category => category.name)), "الكل"];


  function handleCategorySelect(category) {
    setSelectedCategory(category);
  }

  const filteredPosts = posts.filter(post => {
    return selectedCategory == post.category || selectedCategory === "الكل";
  }).filter(post => {
    const searchTermLower = searchTerm.toLowerCase();
    return (post.title.toLowerCase().includes(searchTermLower) || post.excerpt.toLowerCase().includes(searchTermLower));
  });
  const numberOfPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);

  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const currentPosts = filteredPosts.slice(startIndex, startIndex + POSTS_PER_PAGE);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, searchTerm]);

  return (
    <section className="mx-auto max-w-7xl px-5 md:px-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-white md:text-4xl">المدونة</h1>
      </div>

      <div
        className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"
        dir="ltr"
      >
        <div className="flex flex-wrap gap-2">
          {allCategoriesNames.map((category, index) => (
            <CategItem
              key={index}
              category={category}
              isActive={category === "الكل"}
              handleCategorySelect={handleCategorySelect}
              selectedCategory={selectedCategory}
            />
          ))}
        </div>

        <div className="relative w-full shrink-0 lg:max-w-sm">
          <HiOutlineSearch
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#9ca3af]"
            aria-hidden
          />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="...بحث في المقالات"
            dir="rtl"
            className="w-full rounded-lg border border-white/10 bg-[#1a1a1a] py-2.5 pr-4 pl-10 text-sm text-white placeholder:text-[#6b7280] transition-colors outline-none focus:border-[#F26522]/40 focus:ring-1 focus:ring-[#F26522]/30"
          />
        </div>
      </div>

      <div className="flex items-center justify-between py-5" dir="rtl">
        <span className="text-sm text-[#9ca3af]">
          عرض {filteredPosts.length} مقالات
        </span>

        <div className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#1a1a1a] p-1">
          <button
            type="button"
            onClick={() => setView("list")}
            className={`flex h-9 w-9 items-center justify-center rounded-lg transition-all duration-200 ${
              view === "list"
                ? "bg-[#F26522] text-white"
                : "text-[#9ca3af] hover:bg-white/5 hover:text-white"
            }`}
            aria-label="عرض قائمة"
            aria-pressed={view === "list"}
          >
            <HiMenu className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setView("grid")}
            className={`flex h-9 w-9 items-center justify-center rounded-lg transition-all duration-200 ${
              view === "grid"
                ? "bg-[#F26522] text-white hover:bg-[#ff7a3d]"
                : "text-[#9ca3af] hover:bg-white/5 hover:text-white"
            }`}
            aria-label="عرض شبكي"
            aria-pressed={view === "grid"}
          >
            <HiViewGrid className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        className={
          view === "list"
            ? "flex flex-col gap-5"
            : "grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        }
      >
        {currentPosts.map((post) => (
          <BlogPost key={post.id} post={post} variant={view} />
        ))}
      </div>
      <Pagination
        currentPage={currentPage}
        numberOfPages={numberOfPages}
        onPageChange={setCurrentPage}
      />
    </section>
  )
}
