"use client";

import React from "react";

export default function HowToOrder() {
  return (
    <section className="py-6 md:py-10">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className=" text-4xl md:text-4xl font-mono mb-6 text-center">
          How to order
        </h1>

        <div className="prose prose-lg mx-auto">
          {/* Customers Section */}
          <h2 className="font-semibold underline">For Customers:</h2>
          <ol className="list-decimal list-inside mt-2 space-y-1">
            <li>Select textile material</li>
            <li>Select Quantity</li>
            <li>Upload pattern or choose from our featured patterns</li>
            <li>Check out</li>
          </ol>

          {/* Business Owners Section */}
          <h2 className="font-semibold underline mt-6">For Business owners:</h2>
          <p className="italic mt-2">
            Contact us to get special rates for orders over 22 meters of the same pattern or 44 meters of different patterns.
          </p>
          <p className="mt-2">Otherwise:</p>
          <ol className="list-decimal list-inside mt-2 space-y-1">
            <li>Select textile material</li>
            <li>Select Quantity</li>
            <li>Upload pattern or choose from our featured patterns</li>
            <li>Check out</li>
          </ol>
        </div>
      </div>
    </section>
  );
}
