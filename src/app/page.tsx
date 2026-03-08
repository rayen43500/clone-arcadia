import Image from "next/image";
import Link from "next/link";

const articles = [
  {
    id: 1,
    title: "POLTRONA FRAU - Timeless Italian Craftmanship | A Monobrand Store at ARCADIA",
    excerpt: "Elegant and timeless home-office collection Not only sofas and armchairs...",
    image: "https://ext.same-assets.com/2535875101/2377598384.jpeg",
    href: "/news/poltrona-frau",
  },
  {
    id: 2,
    title: "Mutina at Arcadia",
    excerpt: "Mutina derives from the natural need to urge top designers...",
    image: "https://ext.same-assets.com/2535875101/1318066468.png",
    href: "/news/mutina",
  },
];

const inspirationImages = [
  "https://ext.same-assets.com/2535875101/2500260952.jpeg",
  "https://ext.same-assets.com/2535875101/289783619.png",
  "https://ext.same-assets.com/2535875101/607816626.jpeg",
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[80vh] overflow-hidden">
        <Image
          src="https://ext.same-assets.com/2535875101/2445859216.jpeg"
          alt="Arcadia Showroom"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20" />
      </section>

      {/* About Arcadia Section */}
      <section className="bg-[#6B6B6B] text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="font-heading text-sm tracking-wider mb-8">About Arcadia</h2>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <h3 className="font-heading text-3xl md:text-4xl lg:text-5xl font-light leading-tight">
              Established in 1999, Arcadia has been Kuwait&apos;s leading high-end furniture retailer.
            </h3>
            <div className="text-right">
              <span className="font-heading text-lg tracking-wide">Our Company</span>
            </div>
          </div>
        </div>
      </section>

      {/* Room Inspiration Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center mb-12">
          <h2 className="font-heading text-2xl md:text-3xl mb-4">Room Inspiration</h2>
          <p className="text-arcadia-gray mb-6">
            Discover fresh ideas from our in-house designers and furniture brands to transform your own space
          </p>
          <Link
            href="/brands"
            className="inline-block text-sm font-medium border-b border-arcadia-dark pb-1 hover:opacity-70 transition-opacity"
          >
            DISCOVER
          </Link>
        </div>

        {/* Inspiration Gallery */}
        <div className="relative overflow-hidden">
          <div className="flex gap-4 px-4 md:px-8">
            {inspirationImages.map((img, index) => (
              <div key={img} className="relative flex-shrink-0 w-[80vw] md:w-[40vw] h-[50vh]">
                <Image
                  src={img}
                  alt={`Inspiration ${index + 1}`}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
          {/* Dots indicator */}
          <div className="flex justify-center gap-2 mt-6">
            <span className="w-2 h-2 rounded-full bg-arcadia-dark" />
            <span className="w-2 h-2 rounded-full bg-gray-300" />
            <span className="w-2 h-2 rounded-full bg-gray-300" />
          </div>
        </div>
      </section>

      {/* Articles Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {articles.map((article) => (
              <Link key={article.id} href={article.href} className="group">
                <div className="relative aspect-[4/3] mb-4 overflow-hidden">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="font-heading text-lg md:text-xl font-medium mb-2">
                  {article.title}
                </h3>
                <p className="text-sm text-arcadia-gray mb-3">{article.excerpt}</p>
                <span className="text-sm font-medium border-b border-arcadia-dark pb-1">
                  Read more
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-arcadia-beige py-16 md:py-24">
        <div className="max-w-xl mx-auto px-4 text-center">
          <h2 className="font-heading text-2xl md:text-3xl mb-8">
            Sign up for exclusive offers and more
          </h2>
          <form className="flex items-center border-b border-arcadia-dark max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 bg-transparent py-3 outline-none text-sm placeholder:text-arcadia-gray"
            />
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium tracking-wider hover:opacity-70 transition-opacity"
            >
              SUBSCRIBE
            </button>
          </form>
        </div>
      </section>

      {/* Quick Links Section */}
      <section className="grid md:grid-cols-2">
        <Link
          href="/news"
          className="bg-arcadia-lightGray py-16 md:py-24 text-center hover:bg-gray-200 transition-colors"
        >
          <h3 className="font-heading text-2xl mb-2">News</h3>
          <span className="text-sm text-arcadia-gray">Go to News</span>
        </Link>
        <Link
          href="/contact"
          className="bg-arcadia-warmGray py-16 md:py-24 text-center text-white hover:opacity-90 transition-opacity"
        >
          <h3 className="font-heading text-2xl mb-2">Contact Us</h3>
        </Link>
      </section>
    </div>
  );
}
