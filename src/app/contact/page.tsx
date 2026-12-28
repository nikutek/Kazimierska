import { Mail, Instagram, Palette } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact sculptor Piotr Goławski about available artworks, commissions, exhibitions and collaborations. Studio: Kazimierska Oasis of Art, Bochotnica, Poland.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main className="relative min-h-screen bg-white flex items-center justify-center">
      <div className="max-w-4xl mx-auto px-6 lg:px-8 py-32">
        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="font-serif text-5xl md:text-7xl mb-6">Get in Touch</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            For inquiries about artworks, commissions, exhibitions, or
            collaborations
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto mb-20">
          {/* Email */}
          <a
            href="mailto:pg.pasja@wp.pl"
            className="group border-2 border-gray-200 p-8 rounded-sm hover:border-black transition-all duration-300"
          >
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-12 h-12 flex items-center justify-center bg-gray-100 rounded-full group-hover:bg-black transition-colors duration-300">
                <Mail className="w-6 h-6 text-gray-600 group-hover:text-white transition-colors duration-300" />
              </div>
              <div>
                <p className="text-sm tracking-wider uppercase text-gray-500 mb-2">
                  Email
                </p>
                <p className="text-lg group-hover:opacity-60 transition-opacity">
                  pg.pasja@wp.pl
                </p>
              </div>
            </div>
          </a>

          {/* Instagram */}
          <a
            href="https://www.instagram.com/golawski_goog"
            target="_blank"
            rel="noopener noreferrer"
            className="group border-2 border-gray-200 p-8 rounded-sm hover:border-black transition-all duration-300"
          >
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-12 h-12 flex items-center justify-center bg-gray-100 rounded-full group-hover:bg-black transition-colors duration-300">
                <Instagram className="w-6 h-6 text-gray-600 group-hover:text-white transition-colors duration-300" />
              </div>
              <div>
                <p className="text-sm tracking-wider uppercase text-gray-500 mb-2">
                  Instagram
                </p>
                <p className="text-lg group-hover:opacity-60 transition-opacity">
                  @golawski_goog
                </p>
              </div>
            </div>
          </a>

          {/* Pinterest */}
          <a
            href="https://pl.pinterest.com/piotr_golawski/"
            target="_blank"
            rel="noopener noreferrer"
            className="group border-2 border-gray-200 p-8 rounded-sm hover:border-black transition-all duration-300"
          >
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-12 h-12 flex items-center justify-center bg-gray-100 rounded-full group-hover:bg-black transition-colors duration-300">
                <PinterestIcon className="w-6 h-6 text-gray-600 group-hover:text-white transition-colors duration-300" />
              </div>
              <div>
                <p className="text-sm tracking-wider uppercase text-gray-500 mb-2">
                  Pinterest
                </p>
                <p className="text-lg group-hover:opacity-60 transition-opacity">
                  piotr_golawski
                </p>
              </div>
            </div>
          </a>

          {/* Artfacts */}
          <a
            href="https://artfacts.net/artist/piotr-golawski"
            target="_blank"
            rel="noopener noreferrer"
            className="group border-2 border-gray-200 p-8 rounded-sm hover:border-black transition-all duration-300"
          >
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-12 h-12 flex items-center justify-center bg-gray-100 rounded-full group-hover:bg-black transition-colors duration-300">
                <Palette className="w-6 h-6 text-gray-600 group-hover:text-white transition-colors duration-300" />
              </div>
              <div>
                <p className="text-sm tracking-wider uppercase text-gray-500 mb-2">
                  Artfacts
                </p>
                <p className="text-lg group-hover:opacity-60 transition-opacity">
                  Piotr Goławski
                </p>
              </div>
            </div>
          </a>
        </div>

        {/* Contact Form */}
        <div className="border-t border-gray-200 pt-16 max-w-3xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl mb-10 text-center">
            Send a message
          </h2>
          <ContactForm />
        </div>

        {/* Additional Info */}
        <div className="text-center space-y-8 border-t border-gray-200 pt-16 mt-16">
          <div>
            <p className="text-sm tracking-wider uppercase text-gray-500 mb-2">
              Studio
            </p>
            <p className="text-lg text-gray-700">
              Kazimierska Oasis of Art
              <br />
              Bochotnica, Poland
            </p>
          </div>
        </div>
      </div>

      <div className="group fixed bottom-4 right-4 z-20 text-right">
        <p className="text-xs text-gray-500 tracking-wide">created by Nikodem Goławski</p>
        <div className="mt-1 space-y-1 opacity-0 translate-y-1 pointer-events-none transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto">
          <a
            href="mailto:n.golawski@gmail.com"
            className="block text-xs text-gray-600 hover:text-black"
          >
            n.golawski@gmail.com
          </a>
          <a
            href="https://github.com/nikutek"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-xs text-gray-600 hover:text-black"
          >
            github.com/nikutek
          </a>
        </div>
      </div>
    </main>
  );
}

// lucide-react has no Pinterest icon
function PinterestIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z" />
    </svg>
  );
}
