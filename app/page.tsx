"use client";

import { useState } from "react";
import { Heart, MapPin, MessageCircle, Shield, Users } from "lucide-react";

const COUNTIES = [
  "Nairobi", "Mombasa", "Kisumu", "Kiambu", "Nakuru", "Uasin Gishu",
  "Kakamega", "Bungoma", "Machakos", "Kajiado", "Nyeri", "Meru"
];

export default function Home() {
  const [selectedCounty, setSelectedCounty] = useState("Nairobi");

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <header className="bg-gradient-to-br from-kenya-green via-black to-kenya-red text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4">Jipange 🇰🇪</h1>
          <p className="text-2xl mb-6">Meet people near you in Kenya</p>
          <p className="text-lg opacity-90 mb-8">
            Location-based dating. Match by county, distance, age, interests, and more.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-kenya-green px-8 py-3 rounded-full font-semibold text-lg hover:bg-gray-100">
              Get Started Free
            </button>
            <button className="border-2 border-white px-8 py-3 rounded-full font-semibold text-lg hover:bg-white/10">
              See How It Works
            </button>
          </div>
        </div>
      </header>

      {/* Features */}
      <section className="py-16 px-4 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">Why Jipange?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-white rounded-xl shadow">
            <MapPin className="mx-auto w-12 h-12 text-kenya-green mb-4" />
            <h3 className="text-xl font-semibold mb-2">Location-Based</h3>
            <p>Find people in your county or within a set distance. Nairobi, Mombasa, Kisumu and all 47 counties.</p>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow">
            <Heart className="mx-auto w-12 h-12 text-kenya-red mb-4" />
            <h3 className="text-xl font-semibold mb-2">Smart Matching</h3>
            <p>Filters for age, tribe, religion, lifestyle, student/professional/church mode.</p>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow">
            <MessageCircle className="mx-auto w-12 h-12 text-black mb-4" />
            <h3 className="text-xl font-semibold mb-2">Chat & Connect</h3>
            <p>Match, chat in real-time, and meet safely. M-Pesa for premium features.</p>
          </div>
        </div>
      </section>

      {/* County selector demo */}
      <section className="py-12 bg-gray-100 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-6">Browse by County</h2>
          <select
            value={selectedCounty}
            onChange={(e) => setSelectedCounty(e.target.value)}
            className="w-full max-w-xs mx-auto p-3 rounded-lg border text-lg"
          >
            {COUNTIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <p className="mt-4 text-gray-600">
            Showing nearby singles in <strong>{selectedCounty}</strong> County
          </p>
        </div>
      </section>

      {/* Safety */}
      <section className="py-16 px-4 max-w-4xl mx-auto text-center">
        <Shield className="mx-auto w-16 h-16 text-kenya-green mb-4" />
        <h2 className="text-3xl font-bold mb-4">Safe & Local</h2>
        <p className="text-lg text-gray-700">
          Report system, profile verification, and community guidelines designed for Kenya.
          Support for Sheng vibes and local preferences.
        </p>
      </section>

      <footer className="bg-black text-white py-8 text-center">
        <p>© 2026 Jipange - Connecting Kenya, one match at a time.</p>
      </footer>
    </div>
  );
}