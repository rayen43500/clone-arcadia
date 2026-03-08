import Image from "next/image";
import Link from "next/link";

const trendingCategories = [
  {
    name: "Home Accessories",
    image: "https://ext.same-assets.com/2535875101/2675237732.jpeg",
    href: "/collections/home-accessories",
    size: "large",
  },
  {
    name: "Lighting",
    image: "https://ext.same-assets.com/2535875101/3632180623.jpeg",
    href: "/collections/lighting",
    size: "small",
  },
  {
    name: "Books",
    image: "https://ext.same-assets.com/2535875101/1886931145.jpeg",
    href: "/collections/books",
    size: "small",
  },
  {
    name: "Dining & Kitchenware",
    image: "https://ext.same-assets.com/2535875101/877807349.jpeg",
    href: "/collections/dining-kitchenware",
    size: "small",
  },
  {
    name: "Lifestyle & Gaming",
    image: "https://ext.same-assets.com/2535875101/2662564489.jpeg",
    href: "/collections/lifestyle-gaming",
    size: "small",
  },
  {
    name: "Clocks",
    image: "https://ext.same-assets.com/2535875101/506705315.jpeg",
    href: "/collections/clocks",
    size: "small",
  },
  {
    name: "Candle & Home Fragrances",
    image: "https://ext.same-assets.com/2535875101/1921789625.jpeg",
    href: "/collections/candle-home-fragrances",
    size: "small",
  },
  {
    name: "Bathroom Accessories",
    image: "https://ext.same-assets.com/2535875101/151026826.jpeg",
    href: "/collections/bathroom-accessories",
    size: "small",
  },
];

export default function OnlineStorePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <section className="relative h-[40vh] md:h-[50vh] overflow-hidden">
        <Image
          src="https://ext.same-assets.com/2535875101/1872150356.jpeg"
          alt="Trending Products"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="font-heading text-white text-3xl md:text-5xl font-light">
            Trending Products
          </h1>
        </div>
      </section>

      {/* Product Categories Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4">
        {/* Large Home Accessories */}
        <Link
          href={trendingCategories[0].href}
          className="relative col-span-2 row-span-2 aspect-square md:aspect-auto md:h-full group overflow-hidden"
        >
          <Image
            src={trendingCategories[0].image}
            alt={trendingCategories[0].name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
          <div className="absolute bottom-8 left-8">
            <h2 className="font-heading text-white text-2xl md:text-3xl font-light">
              {trendingCategories[0].name}
            </h2>
          </div>
        </Link>

        {/* Small Categories */}
        {trendingCategories.slice(1).map((category) => (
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
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
            <div className="absolute inset-0 flex items-center justify-center p-4">
              <h2 className="font-heading text-white text-lg md:text-xl font-light text-center">
                {category.name}
              </h2>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
