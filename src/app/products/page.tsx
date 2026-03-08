import Image from "next/image";
import Link from "next/link";

const categories = [
  {
    name: "Living",
    image: "https://ext.same-assets.com/2535875101/485402289.jpeg",
    href: "/collections/living",
  },
  {
    name: "Rugs",
    image: "https://ext.same-assets.com/2535875101/49173712.jpeg",
    href: "/collections/rugs",
  },
  {
    name: "Dining",
    image: "https://ext.same-assets.com/2535875101/867321396.jpeg",
    href: "/collections/dining",
  },
  {
    name: "Bedroom",
    image: "https://ext.same-assets.com/2535875101/4144279683.jpeg",
    href: "/collections/bedroom",
  },
  {
    name: "Kitchens",
    image: "https://ext.same-assets.com/2535875101/2568941133.jpeg",
    href: "/collections/kitchens",
  },
  {
    name: "Bathroom",
    image: "https://ext.same-assets.com/2535875101/3716960254.jpeg",
    href: "/collections/bathroom",
  },
  {
    name: "Systems",
    image: "https://ext.same-assets.com/2535875101/3248448792.jpeg",
    href: "/collections/systems",
  },
  {
    name: "Finish",
    image: "https://ext.same-assets.com/2535875101/1871687252.jpeg",
    href: "/collections/finish",
  },
  {
    name: "Lighting",
    image: "https://ext.same-assets.com/2535875101/2928378243.jpeg",
    href: "/collections/lighting",
  },
  {
    name: "Outdoor",
    image: "https://ext.same-assets.com/2535875101/3489088360.jpeg",
    href: "/collections/outdoor",
  },
];

export default function ProductsPage() {
  return (
    <div className="min-h-screen">
      {/* Category Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4">
        {categories.map((category) => (
          <Link
            key={category.name}
            href={category.href}
            className="relative aspect-square group overflow-hidden"
          >
            <Image
              src={category.image}
              alt={category.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />
            <div className="absolute inset-0 flex items-center justify-center">
              <h2 className="font-heading text-white text-xl md:text-2xl font-light">
                {category.name}
              </h2>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
