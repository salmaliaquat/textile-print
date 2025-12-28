"use client";

import Link from "next/link";

export default function PrintCard({ product }) {
  return (
    <div className="card-wrapper underline-links-hover">
      <div
        className="card card--standard card--media"
        style={{ "--ratio-percent": product.ratioPercent || "100%" }}
      >
        <div className="card__inner color-background-2 ratio">
          <div className="card__media">
            <div className="media media--transparent media--hover-effect">
              <img
                src={product.image}
                alt={product.name}
                className="motion-reduce w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
          </div>

          <div className="card__content">
            <div className="card__information">
              <h3 className="card__heading h5">
                <Link href={product.link} className="full-unstyled-link">
                  {product.name}
                </Link>
              </h3>
              <div className="price mt-2">
                <span className="price-item price-item--regular">
                  From Dhs. {product.price} AED
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
