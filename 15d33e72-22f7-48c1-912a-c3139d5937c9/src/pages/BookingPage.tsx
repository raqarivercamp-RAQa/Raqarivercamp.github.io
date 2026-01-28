import React from 'react';
import { TentIcon, WavesIcon, TreePineIcon, SunIcon } from 'lucide-react';
import { BookingForm } from '../components/BookingForm';
export function BookingPage() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-stone-100 to-emerald-50">
      {/* Hero Section */}
      <header className="relative overflow-hidden bg-gradient-to-br from-emerald-800 via-emerald-700 to-teal-600">
        {/* Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-600/30 rounded-full blur-3xl" />
          <div className="absolute top-1/2 -left-24 w-72 h-72 bg-teal-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-emerald-900/50 to-transparent" />

          {/* Floating nature icons */}
          <TreePineIcon className="absolute top-20 left-[10%] w-8 h-8 text-emerald-400/20" />
          <TreePineIcon className="absolute top-32 left-[15%] w-6 h-6 text-emerald-400/15" />
          <WavesIcon className="absolute bottom-20 right-[20%] w-12 h-12 text-teal-400/20" />
          <SunIcon className="absolute top-16 right-[15%] w-10 h-10 text-amber-400/20" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="text-center">
            {/* Logo/Brand */}
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-sm rounded-2xl mb-6 shadow-lg">
              <TentIcon className="w-10 h-10 text-white" />
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 tracking-tight">
              RAQA RIVER CAMP
            </h1>

            <p className="text-lg sm:text-xl text-emerald-100 max-w-2xl mx-auto mb-6">
              Nikmati pengalaman berkemah yang tak terlupakan di tepi sungai
              dengan suasana alam yang asri dan menenangkan
            </p>

            {/* Feature badges */}
            <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 backdrop-blur-sm rounded-full text-emerald-100">
                <TreePineIcon className="w-4 h-4" />
                Alam Asri
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 backdrop-blur-sm rounded-full text-emerald-100">
                <WavesIcon className="w-4 h-4" />
                Tepi Sungai
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 backdrop-blur-sm rounded-full text-emerald-100">
                <TentIcon className="w-4 h-4" />
                Camping Nyaman
              </span>
            </div>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto">

            <path
              d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
              className="fill-stone-100" />

          </svg>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative -mt-8 pb-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <BookingForm />
        </div>

        {/* Additional Info */}
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 text-center">
            <h3 className="font-semibold text-emerald-900 mb-2">
              Butuh Bantuan?
            </h3>
            <p className="text-emerald-700 text-sm">
              Hubungi kami untuk informasi lebih lanjut atau pertanyaan seputar
              reservasi
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-sm">
              <a
                href="tel:+6281234567890"
                className="inline-flex items-center gap-2 text-emerald-700 hover:text-emerald-900 transition-colors">

                <span className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
                  📞
                </span>
                +62 822-9292-5460
              </a>
              <a
                href="https://wa.me/6282292925460"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-emerald-700 hover:text-emerald-900 transition-colors">

                <span className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
                  💬
                </span>
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-emerald-900 text-emerald-100 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <TentIcon className="w-5 h-5" />
            <span className="font-semibold">RAQA RIVER CAMP</span>
          </div>
          <p className="text-emerald-300 text-sm">
            © 2026 RAQA RIVER CAMP. Semua hak dilindungi.
          </p>
        </div>
      </footer>
    </div>);

}