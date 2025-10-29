import { Navbar } from './components/Navbar';
import { SkillCard } from './components/SkillCard';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { MessageSquare, Star, Puzzle, Mail } from 'lucide-react';

export default function App() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section 
        id="home" 
        className="pt-24 pb-16 md:pt-32 md:pb-24 px-6"
        style={{
          background: 'linear-gradient(135deg, #6366F1 0%, #EEF2FF 100%)',
        }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8 flex justify-center">
            <div 
              className="w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden"
              style={{ border: '6px solid white' }}
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1600178572204-6ac8886aae63?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBzdHVkZW50JTIwcG9ydHJhaXR8ZW58MXx8fHwxNzYxNjgwMjA4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Fitri Aisyah"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          
          <h1 className="mb-4" style={{ color: 'white' }}>
            Halo, Saya Fitri Aisyah
          </h1>
          
          <p className="mb-8 max-w-2xl mx-auto" style={{ color: 'white', opacity: 0.95 }}>
            Mahasiswi yang tertarik di bidang desain antarmuka dan dunia bisnis.
          </p>
          
          <button
            onClick={() => scrollToSection('contact')}
            className="px-8 py-3 rounded-full transition-all duration-300 hover:opacity-90 hover:scale-105 shadow-lg inline-flex items-center gap-2"
            style={{ 
              backgroundColor: '#6366F1',
              color: 'white'
            }}
          >
            <Mail className="w-5 h-5" />
            Hubungi Saya
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 md:py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="mb-8" style={{ color: '#6366F1' }}>
            Tentang Saya
          </h2>
          
          <p className="max-w-2xl mx-auto" style={{ color: '#6B7280' }}>
            Saya adalah seorang mahasiswi yang memiliki passion kuat dalam bidang desain antarmuka pengguna (UI Design) 
            dan dunia bisnis digital. Saya percaya bahwa desain yang baik dapat menciptakan pengalaman pengguna yang 
            luar biasa, dan saya bersemangat untuk terus belajar dan berkolaborasi dalam proyek-proyek kreatif yang 
            dapat memberikan dampak positif. Dengan kombinasi kreativitas dan pemahaman bisnis, saya berusaha untuk 
            menciptakan solusi yang tidak hanya menarik secara visual, tetapi juga efektif secara strategis.
          </p>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-16 md:py-24 px-6" style={{ backgroundColor: '#F9FAFB' }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="mb-12 text-center" style={{ color: '#6366F1' }}>
            Keahlian
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <SkillCard 
              icon={<MessageSquare className="w-8 h-8" />}
              title="Public Speaking"
            />
            <SkillCard 
              icon={<Star className="w-8 h-8" />}
              title="Leadership"
            />
            <SkillCard 
              icon={<Puzzle className="w-8 h-8" />}
              title="Problem Solving"
            />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 md:py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="mb-8" style={{ color: '#6366F1' }}>
            Hubungi Saya
          </h2>
          
          <p className="mb-8 max-w-2xl mx-auto" style={{ color: '#6B7280' }}>
            Saya terbuka untuk kolaborasi, diskusi proyek, atau sekadar bertukar pikiran tentang desain dan bisnis. 
            Jangan ragu untuk menghubungi saya!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:fitri.aisyah@example.com"
              className="px-8 py-3 rounded-full transition-all duration-300 hover:opacity-90 hover:scale-105 shadow-md inline-flex items-center justify-center gap-2"
              style={{ 
                backgroundColor: '#6366F1',
                color: 'white'
              }}
            >
              <Mail className="w-5 h-5" />
              Email Saya
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto text-center">
          <p style={{ color: '#6B7280' }}>
            © 2025 Fitri Aisyah | Dibuat dengan React & Tailwind CSS
          </p>
        </div>
      </footer>
    </div>
  );
}
