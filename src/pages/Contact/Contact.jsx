import { useState } from "react";
import { HiOutlineMail, HiOutlineLocationMarker, HiOutlinePhone } from "react-icons/hi";

const inputClass =
  "w-full rounded-lg border border-white/10 bg-[#1a1a1a] px-4 py-2.5 text-sm text-white placeholder:text-[#6b7280] outline-none transition-colors focus:border-[#F26522]/40 focus:ring-1 focus:ring-[#F26522]/30";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <section className="mx-auto max-w-7xl px-5 md:px-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-white md:text-4xl">تواصل معنا</h1>
        <p className="mx-auto mt-4 max-w-xl text-sm text-[#9ca3af] md:text-base">
          لديك سؤال أو اقتراح؟ أرسل لنا رسالة وسنرد عليك في أقرب وقت.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-white/5 bg-[#1a1a1a] p-6 md:p-8"
        >
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-white">الاسم</span>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="اسمك الكامل"
              className={inputClass}
            />
          </label>

          <label className="mt-5 block">
            <span className="mb-2 block text-sm font-medium text-white">البريد الإلكتروني</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="example@email.com"
              dir="ltr"
              className={inputClass}
            />
          </label>

          <label className="mt-5 block">
            <span className="mb-2 block text-sm font-medium text-white">الرسالة</span>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              required
              rows={5}
              placeholder="اكتب رسالتك هنا..."
              className={`${inputClass} resize-none`}
            />
          </label>

          <button
            type="submit"
            className="mt-6 w-full rounded-full bg-[#F26522] py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#ff7a3d] hover:shadow-[0_0_24px_rgba(242,101,34,0.4)]"
          >
            إرسال الرسالة
          </button>

          {sent && (
            <p className="mt-4 text-center text-sm text-[#F26522]">
              تم إرسال رسالتك بنجاح. شكراً لتواصلك معنا!
            </p>
          )}
        </form>

        <div className="flex flex-col gap-5">
          <ContactCard
            icon={HiOutlineMail}
            title="البريد الإلكتروني"
            value="info@adasa.com"
          />
          <ContactCard
            icon={HiOutlinePhone}
            title="الهاتف"
            value="+966 50 000 0000"
          />
          <ContactCard
            icon={HiOutlineLocationMarker}
            title="الموقع"
            value="الرياض، المملكة العربية السعودية"
          />
        </div>
      </div>
    </section>
  );
}

function ContactCard({ icon: Icon, title, value }) {
  return (
    <div className="flex items-start gap-4 rounded-2xl border border-white/5 bg-[#1a1a1a] p-5">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F26522]/15 text-[#F26522]">
        <Icon className="h-5 w-5" aria-hidden />
      </span>
      <div>
        <p className="text-sm font-semibold text-white">{title}</p>
        <p className="mt-1 text-sm text-[#9ca3af]">{value}</p>
      </div>
    </div>
  );
}
