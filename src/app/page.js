import Banner from "@/components/home/Banner";
import TextSection from "@/components/home/TextSection";
import FeaturedCollection from "@/components/FeaturedCollection";
import PrintCollection from "@/components/print/PrintCollection";


export default function Home() {
  const featuredProducts = [
    {
      id: 1,
      name: "BM 376",
      image: "https://www.bymeter.ae/cdn/shop/files/6F1C96CD-9CCF-4163-A4D7-D092E2F5243A.jpg?v=1759458853",
      price: 65,
      link: "/products/bm-378",
      ratioPercent: "149.22%",
    },
    {
      id: 2,
      name: "BM 375",
      image: "https://www.bymeter.ae/cdn/shop/files/C2E70D1C-15EF-4149-93F6-3D2D466DEEC5.jpg?v=1759458852",
      price: 65,
      link: "/products/bm-377",
      ratioPercent: "149.61%",
    },
    {
      id: 3,
      name: "BM 374",
      image: "https://www.bymeter.ae/cdn/shop/files/0AE4734F-F2EB-4F0B-A371-AAAE66F7B22A.jpg?v=1759458853",
      price: 65,
      link: "/products/bm-376",
      ratioPercent: "149.07%",
    },
    {
      id: 4,
      name: "BM 373",
      image: "https://www.bymeter.ae/cdn/shop/files/B23FF002-2598-4BEA-8D25-E8637C7DE449.jpg?v=1759458852",
      price: 65,
      link: "/products/bm-375",
      ratioPercent: "150%",
    },
    {
      id: 5,
      name: "BM 372",
      image: "https://www.bymeter.ae/cdn/shop/files/B23FF002-2598-4BEA-8D25-E8637C7DE449.jpg?v=1759458852",
      price: 65,
      link: "/products/bm-374",
      ratioPercent: "150%",
    },
    {
      id: 6,
      name: "BM 371",
      image: "https://www.bymeter.ae/cdn/shop/files/51A6578D-277B-4FA5-8644-D33D3F971880.jpg?v=1759458852",
      price: 65,
      link: "/products/bm-373",
      ratioPercent: "149.61%",
    },
    {
      id: 7,
      name: "BM 370",
      image: "https://www.bymeter.ae/cdn/shop/files/E9B25970-8CD7-45C0-AC3A-59C321C6DCEB.jpg?v=1759458853",
      price: 65,
      link: "/products/bm-372",
      ratioPercent: "149.45%",
    },
    {
      id: 8,
      name: "BM 369",
      image: "https://www.bymeter.ae/cdn/shop/files/852688DA-97DC-4476-855F-5CA2572E0DED.jpg?v=1759458852",
      price: 65,
      link: "/products/bm-371",
      ratioPercent: "149.45%",
    },
  ];

  const printProducts = [
    {
      id: 1,
      name: "Printed Sample Pack",
      image:
        "https://www.bymeter.ae/cdn/shop/products/image_1f31328c-0f26-4398-8616-99e9c21aedbc.jpg?v=1740068631",
      price: 25,
      link: "/products/printed-swatches",
      ratioPercent: "100%",
    },
    {
      id: 2,
      name: "Spun Cotton Blend",
      image:
        "https://www.bymeter.ae/cdn/shop/products/image_5d2dd859-a23d-4003-8006-9e637e3190f4.jpg?v=1740071167",
      price: 58,
      link: "/products/spun-cotton-blend",
      ratioPercent: "100%",
    },
    {
      id: 3,
      name: "Armani Silk",
      image:
        "https://www.bymeter.ae/cdn/shop/products/image_5da9047c-4844-4268-bd0c-64585049a822.jpg?v=1740071168",
      price: 56.5,
      link: "/products/matte-crepe",
      ratioPercent: "100%",
    },
    {
      id: 4,
      name: "Linen Crepe",
      image:
        "https://www.bymeter.ae/cdn/shop/products/image_9efeb01e-50bf-486c-aff6-c7e58797ff63.jpg?v=1740071168",
      price: 60,
      link: "/products/linen-crepe",
      ratioPercent: "100%",
    },
  ];

  return (
    <div className="">
      <Banner />
      <TextSection />
      <FeaturedCollection
        title="Featured Patterns"
        products={featuredProducts}
        viewAllLink="/collections/featured-patterns"
      />
      <PrintCollection
        title="Print your own pattern"
        products={printProducts}
        viewAllLink="/collections/custom-patterns"
      />
    </div>
  );
}
