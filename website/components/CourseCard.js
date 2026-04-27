import Link from "next/link";
import { BookOpen, ArrowUpRight } from "lucide-react";

export default function CourseCard({ course }) {
  return (
    <Link
      href={`/shop/course/${course.id}`}
      className="card-luxury group flex flex-col h-full"
    >
      {/* Thumbnail */}
      <div className="relative aspect-video w-full overflow-hidden" style={{ background: "#0A1020" }}>
        {course.thumbnail_url ? (
          <img
            src={course.thumbnail_url}
            alt={course.title}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <BookOpen className="h-10 w-10 opacity-10" style={{ color: "#C9A84C" }} />
          </div>
        )}
        {/* subtle overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, transparent 50%, rgba(14,24,48,0.9) 100%)",
          }}
        />
        {/* badge */}
        <div className="absolute top-4 left-4">
          <span
            className="font-ui text-[8px] font-semibold tracking-[0.25em] uppercase px-3 py-1 rounded-full"
            style={{
              background: "rgba(201,168,76,0.15)",
              border: "1px solid rgba(201,168,76,0.3)",
              color: "#C9A84C",
            }}
          >
            Masterclass
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-6 md:p-7">
        <h3
          className="font-display font-medium text-xl text-white/90 group-hover:text-gold-bright leading-snug mb-3 transition-colors duration-300"
          style={{ color: "rgba(232,228,220,0.9)" }}
        >
          {course.title}
        </h3>
        <p className="font-ui text-xs text-white/35 line-clamp-2 leading-relaxed flex-1 mb-6">
          {course.description || "Full course details available on the course page."}
        </p>

        <div className="flex items-center justify-between border-t pt-5" style={{ borderColor: "rgba(201,168,76,0.08)" }}>
          <div>
            <p className="font-ui text-[9px] tracking-[0.2em] uppercase mb-1" style={{ color: "rgba(201,168,76,0.5)" }}>
            Price
          </p>
            <p className="font-display font-semibold text-xl" style={{ color: "#F0C060" }}>
              ₹{parseFloat(course.price).toLocaleString("en-IN")}
            </p>
          </div>
          <div
            className="h-10 w-10 rounded-full flex items-center justify-center transition-all duration-500 group-hover:rotate-45"
            style={{
              background: "rgba(201,168,76,0.08)",
              border: "1px solid rgba(201,168,76,0.2)",
              color: "#C9A84C",
            }}
          >
            <ArrowUpRight className="h-4 w-4" />
          </div>
        </div>
      </div>
    </Link>
  );
}
