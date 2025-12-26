"use client";

import { Instagram } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-gray-100 text-gray-700 mt-16">
            <div className="max-w-7xl mx-auto px-6 py-12">

                {/* Top Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

                    {/* Quick Links */}
                    <div>
                        <h2 className="text-lg font-semibold mb-4">Quick Links</h2>
                        <ul className="space-y-2">
                            <li>
                                <a href="/search" className="hover:text-black transition">
                                    Search
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Mission */}
                    <div>
                        <h2 className="text-lg font-semibold mb-4">Our Mission</h2>
                        <p className="text-sm">
                            To be your on-demand textile printing solution.
                        </p>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h2 className="text-lg font-semibold mb-4">
                            Subscribe to our emails
                        </h2>
                        <form className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Email"
                                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-black"
                                required
                            />
                            <button
                                type="submit"
                                className="bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800 transition"
                            >
                                →
                            </button>
                        </form>
                    </div>

                </div>

                {/* Divider */}
                <div className="border-t border-gray-300 my-10"></div>

                {/* Bottom Section */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">

                    {/* Social */}
                    <div className="flex gap-4 items-center">
                        <a
                            href="https://www.instagram.com/bymeter.fabrics/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 hover:text-black transition"
                        >
                            <Instagram size={20} />
                            <span>Instagram</span>
                        </a>
                    </div>


                    {/* Copyright */}
                    <div className="text-center md:text-right">
                        <p>
                            © 2025{" "}
                            <a href="/" className="hover:underline">
                                bymeter.ae
                            </a>
                        </p>
                        <p>
                            Powered by{" "}
                            <a
                                href="https://www.shopify.com"
                                target="_blank"
                                className="hover:underline"
                            >
                                Shopify
                            </a>
                        </p>
                    </div>

                </div>
            </div>
        </footer>
    );
}
