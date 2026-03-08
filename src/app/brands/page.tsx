import Link from "next/link";

const brands = [
  "ADIELLE", "ALTAMAREA", "ARRITAL", "BAROVIER & TOSO", "BOFFI",
  "CASSINA", "CLASSICON", "COLLECTION PARTICULIERE", "DECASTELLI",
  "DELCOURT COLLECTION", "DEPADOVA", "FLEXFORM", "FRITZ HANSEN",
  "GALLOTTI&RADICE", "GUBI", "HOUSE OF FINN JUHL", "MOROSO",
  "MUTINA", "OFYR", "PAOLA LENTI", "PIERRE AUGUSTIN ROSE",
  "POLTRONA FRAU", "PROMEMORIA", "RIMADESIO", "RODA",
  "RS BARCELONA", "SALVATORI", "SCHWUNG", "TACCHINI",
  "TECKELL", "VENINI", "VERDI"
];

export default function BrandsPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-arcadia-lightGray py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <h1 className="font-heading text-3xl md:text-4xl">Our Brands</h1>
          <p className="text-arcadia-gray mt-4 max-w-2xl mx-auto">
            Discover our curated selection of world-renowned luxury furniture and design brands
          </p>
        </div>
      </section>

      {/* Brands Grid */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {brands.map((brand) => (
            <Link
              key={brand}
              href={`/brands/${brand.toLowerCase().replace(/[&\s]/g, "-")}`}
              className="group p-8 border border-gray-200 hover:border-arcadia-dark transition-colors text-center"
            >
              <h2 className="font-heading text-sm md:text-base tracking-wider text-arcadia-gray group-hover:text-arcadia-dark transition-colors">
                {brand}
              </h2>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
