import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[40vh] md:h-[50vh] overflow-hidden">
        <Image
          src="https://ext.same-assets.com/2535875101/3759903168.jpeg"
          alt="About Arcadia"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/30" />
      </section>

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4">
        <nav className="text-sm text-arcadia-gray">
          <a href="/" className="hover:text-arcadia-dark">Home</a>
          <span className="mx-2">/</span>
          <span className="text-arcadia-dark">About Us</span>
        </nav>
      </div>

      {/* Content Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Text Content */}
          <div>
            <h1 className="font-heading text-3xl md:text-4xl mb-8">About Arcadia</h1>
            <div className="w-16 h-0.5 bg-arcadia-dark mb-8" />
            <p className="text-arcadia-gray leading-relaxed text-lg">
              &quot;Established in 1999, Arcadia has been Kuwait&apos;s leading high-end furniture retailer.
              Seen by many as a portal to a wonderful selection for luxury living items, it strives to
              provide its customers with inspiring design ideas and a vast selection of carefully selected
              pieces that promise to fulfill everyone&apos;s dream for a unique space. Passionate when it
              comes to quality, Arcadia offers its customers a variety of carefully selected products
              and exclusive pieces. Hence, it&apos;s initiated a working relationship with the world&apos;s
              best renowned manufacturers of contemporary furniture, lighting and accessories. Arcadia
              also offers its customers expert advices from bespoke trained staff on the kind of
              furniture and home accessories. Its full service store is open to retail customers,
              and architecture and design trade customers.&quot;
            </p>
          </div>

          {/* Images */}
          <div className="space-y-6">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="https://ext.same-assets.com/2535875101/3210106270.jpeg"
                alt="Arcadia Showroom"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="https://ext.same-assets.com/2535875101/569599864.jpeg"
                alt="Arcadia Interior"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
