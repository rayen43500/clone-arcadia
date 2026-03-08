import Image from "next/image";
import Link from "next/link";

const newsArticles = [
  {
    id: 1,
    title: "POLTRONA FRAU - Timeless Italian Craftmanship | A Monobrand Store at ARCADIA",
    excerpt: "Elegant and timeless home-office collection Not only sofas and armchairs...",
    image: "https://ext.same-assets.com/2535875101/2377598384.jpeg",
    href: "/news/poltrona-frau",
    date: "2025",
  },
  {
    id: 2,
    title: "Mutina at Arcadia",
    excerpt: "Mutina derives from the natural need to urge top designers...",
    image: "https://ext.same-assets.com/2535875101/1318066468.png",
    href: "/news/mutina",
    date: "2025",
  },
  {
    id: 3,
    title: "Flexform Collection",
    excerpt: "Discover the latest collection from Flexform at Arcadia...",
    image: "https://ext.same-assets.com/2535875101/2500260952.jpeg",
    href: "/news/flexform",
    date: "2024",
  },
];

export default function NewsPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-arcadia-lightGray py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <h1 className="font-heading text-3xl md:text-4xl">News</h1>
          <p className="text-arcadia-gray mt-4">
            Stay updated with the latest from Arcadia
          </p>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsArticles.map((article) => (
            <Link key={article.id} href={article.href} className="group">
              <div className="relative aspect-[4/3] mb-4 overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <span className="text-xs text-arcadia-gray">{article.date}</span>
              <h3 className="font-heading text-lg font-medium mt-2 mb-2 group-hover:text-arcadia-gray transition-colors">
                {article.title}
              </h3>
              <p className="text-sm text-arcadia-gray mb-3">{article.excerpt}</p>
              <span className="text-sm font-medium border-b border-arcadia-dark pb-1">
                Read more
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
