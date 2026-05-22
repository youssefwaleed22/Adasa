import { Link } from "react-router";
import { HiOutlineCamera, HiOutlineBookOpen, HiOutlineUsers } from "react-icons/hi";

const values = [
  {
    icon: HiOutlineCamera,
    title: "محتوى عملي",
    text: "مقالات تركز على التطبيق الفعلي في الميدان، وليس النظرية فقط.",
  },
  {
    icon: HiOutlineBookOpen,
    title: "تعلم مستمر",
    text: "نغطي كل المستويات من المبتدئ إلى المصور المتقدم.",
  },
  {
    icon: HiOutlineUsers,
    title: "مجتمع عربي",
    text: "منصة عربية تجمع عشاق التصوير وتحفّز على التبادل والإلهام.",
  },
];

export default function About() {
  return (
    <section className="mx-auto max-w-7xl px-5 md:px-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-white md:text-4xl">من نحن</h1>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#9ca3af] md:text-base">
          عدسة مدونة عربية متخصصة في التصوير الفوتوغرافي. نهدف إلى تقديم
          محتوى واضح ومفيد يساعدك على تحسين صورك خطوة بخطوة.
        </p>
      </div>

      <div className="mt-10 rounded-2xl border border-white/5 bg-[#1a1a1a] p-6 md:p-8">
        <h2 className="text-xl font-bold text-white">رسالتنا</h2>
        <p className="mt-3 text-sm leading-relaxed text-[#9ca3af] md:text-base">
          نؤمن أن التصوير فن يمكن لأي شخص تعلّمه بالممارسة والصبر. من خلال
          مقالاتنا عن الإضاءة، التكوين، المعدات، والتقنيات، نسعى لجعل المعرفة
          الاحترافية في متناول الجميع باللغة العربية.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-[#9ca3af] md:text-base">
          فريقنا من كتاب المحتوى ومصورين محترفين يشاركون خبراتهم العملية
          لتمنحك أدوات حقيقية تستخدمها في جلسات التصوير القادمة.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
        {values.map(({ icon: Icon, title, text }) => (
          <article
            key={title}
            className="rounded-2xl border border-white/5 bg-[#1a1a1a] p-6 text-center"
          >
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F26522]/15 text-[#F26522]">
              <Icon className="h-6 w-6" aria-hidden />
            </span>
            <h3 className="mt-4 text-lg font-bold text-white">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#9ca3af]">{text}</p>
          </article>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link
          to="/contact"
          className="inline-block rounded-full bg-[#F26522] px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#ff7a3d] hover:shadow-[0_0_24px_rgba(242,101,34,0.4)]"
        >
          تواصل معنا
        </Link>
      </div>
    </section>
  );
}
