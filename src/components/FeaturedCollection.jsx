"use client";

import ProductCard from "./ProductCard";

export default function FeaturedCollection({ title, products, viewAllLink }) {
  return (
    <div className="collection page-width section-template--featured p-10">
      <div className="title-wrapper-with-link title-wrapper--no-top-margin">
        <h2 className="title h2 text-2xl font-mono">{title}</h2>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {viewAllLink && (
        <div className="center mt-15 text-center p-5">
          <a href={viewAllLink} className="button p-5 bg-black text-white  px-8 rounded-lg">
            View all
          </a>
        </div>
      )}
    </div>
  );
}
