import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Category } from "@/types/store";

export function CategoryCard({ category }: { category: Category }) {
  return (
    <Link
      href={`/categories?category=${category.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#eadfd7] bg-white transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#550000]/40 hover:shadow-[0_14px_30px_-10px_rgba(85,0,0,0.16)]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FFFDFB]">
        <Image
          src={category.image}
          alt={category.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {category.featuredBadge && (
          <span className="absolute left-2.5 top-2.5 rounded-full bg-[#165B35] px-2.5 py-0.5 text-[10px] font-bold text-white shadow-sm">
            {category.featuredBadge}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-4">
        <div>
          <h3 className="font-serif text-base font-bold text-[#1f1616] group-hover:text-[#550000] transition-colors">
            {category.name}
          </h3>
          <p className="mt-0.5 text-xs text-[#6b5656] line-clamp-1">
            {category.tagline}
          </p>
        </div>
        <div className="mt-3 flex items-center justify-between text-xs font-semibold text-[#550000]">
          <span>{category.itemCount} items</span>
          <span className="inline-flex items-center gap-1 transition-transform group-hover:translate-x-1">
            Shop <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
