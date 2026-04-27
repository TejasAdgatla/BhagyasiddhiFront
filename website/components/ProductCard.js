import Link from "next/link";
import { Gem, ArrowUpRight } from "lucide-react";

export default function ProductCard({ product }) {
  return (
    <Link
      href={`/shop/product/${product.id}`}
      className="card-luxury group flex flex-col h-full"
    >
      {/* Image area */}
      <div
        className="relative aspect-square w-full overflow-hidden flex items-center justify-center p-8"
        style={{ background: "linear-gradient(135deg, #0A1020 0%, #0E1830 100%)" }}
      >
        {/* ambient glow */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
          style={{
            background:
              "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(201,168,76,0.08) 0%, transparent 70%)",
          }}
        />

        {product.image_url ? (
          <img
            src={product.image_url}
            alt={product.title}
            className="relative z-10 w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <Gem className="h-14 w-14 opacity-10" style={{ color: "#C9A84C" }} />
        )}

        {product.category && (
          <div className="absolute top-4 left-4 z-10">
            <span
              className="font-ui text-[8px] tracking-[0.25em] uppercase px-3 py-1 rounded-full"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
                color: "rgba(232,228,220,0.4)",
              }}
            >
              {product.category}
            </span>
          </div>
        )}
      </div>

      {/* Detail */}
      <div className="flex flex-col flex-1 p-6">
        <h3
          className="font-ui font-semibold text-sm text-white/80 group-hover:text-gold-bright leading-snug mb-2 transition-colors duration-300"
        >
          {product.title}
        </h3>
        <p className="font-sans text-xs text-white/30 line-clamp-2 leading-relaxed flex-1 mb-5">
          {product.description || "See product page for full details."}
        </p>

        <div
          className="flex items-center justify-between border-t pt-4"
          style={{ borderColor: "rgba(201,168,76,0.08)" }}
        >
          <div>
            <p className="font-ui text-[9px] tracking-[0.2em] uppercase mb-1" style={{ color: "rgba(201,168,76,0.5)" }}>
              Price
            </p>
            <p className="font-display font-semibold text-lg" style={{ color: "#F0C060" }}>
              ₹{parseFloat(product.price).toLocaleString("en-IN")}
            </p>
          </div>

          <div
            className="h-9 w-9 rounded-full flex items-center justify-center transition-all duration-500 group-hover:scale-110"
            style={{
              background: "linear-gradient(135deg, #C9A84C 0%, #F0C060 100%)",
              color: "#060B18",
            }}
          >
            <ArrowUpRight className="h-3.5 w-3.5" />
          </div>
        </div>
      </div>
    </Link>
  );
}
