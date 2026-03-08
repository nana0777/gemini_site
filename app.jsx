import React, { useState, useEffect } from 'react';
import { Camera, MapPin, Users, Mail, Instagram, Twitter, ExternalLink, X, ChevronRight, Menu } from 'lucide-react';

// --- Mock Data ---
const PHOTOS = [
  {
    id: 1,
    title: "After the Rain",
    category: "city",
    url: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&q=80&w=1200",
    description: "新宿の雨上がり。濡れた路面がネオンを映し出す瞬間。"
  },
  {
    id: 2,
    title: "Sunday Market",
    category: "people",
    url: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=1200",
    description: "活気あふれる日曜日のマーケット。人々の笑い声が聞こえてきそうな風景。"
  },
  {
    id: 3,
    title: "Golden Hour Crossing",
    category: "city",
    url: "https://images.unsplash.com/photo-1449156001935-d286052246be?auto=format&fit=crop&q=80&w=1200",
    description: "夕暮れ時に染まる交差点。家路を急ぐ人々と光のコントラスト。"
  },
  {
    id: 4,
    title: "Community Garden",
    category: "people",
    url: "https://images.unsplash.com/photo-1543269664-76bc3997d9ea?auto=format&fit=crop&q=80&w=1200",
    description: "都会のオアシスで集う人々。植物を通じて生まれる交流。"
  },
  {
    id: 5,
    title: "Alleyway Secrets",
    category: "city",
    url: "https://images.unsplash.com/photo-1514924013411-cbf25faa35bb?auto=format&fit=crop&q=80&w=1200",
    description: "迷い込んだ裏路地で見つけた、静かな時間。"
  },
  {
    id: 6,
    title: "Cafe Dialogue",
    category: "people",
    url: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=1200",
    description: "一杯のコーヒーを囲んで交わされる言葉。"
  },
  {
    id: 7,
    title: "Station Pulse",
    category: "city",
    url: "https://images.unsplash.com/photo-1520106212299-d99c443e4568?auto=format&fit=crop&q=80&w=1200",
    description: "駅のホームから眺める街の鼓動。"
  },
  {
    id: 8,
    title: "Festival Night",
    category: "people",
    url: "https://images.unsplash.com/photo-1467307983825-619715426c70?auto=format&fit=crop&q=80&w=1200",
    description: "祭りの夜。人々の熱量が一体となる瞬間。"
  }
];

const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'city', label: 'Cityscapes' },
  { id: 'people', label: 'Gatherings' }
];

export default function App() {
  const [filter, setFilter] = useState('all');
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Scroll visibility effect for Navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredPhotos = filter === 'all' 
    ? PHOTOS 
    : PHOTOS.filter(p => p.category === filter);

  return (
    <div className="min-h-screen bg-[#fafafa] text-[#1a1a1a] font-sans selection:bg-black selection:text-white">
      
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-8'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold tracking-tighter uppercase">Urban Echoes</h1>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8 text-sm font-medium uppercase tracking-widest">
            <a href="#home" className="hover:opacity-50 transition-opacity">Home</a>
            <a href="#works" className="hover:opacity-50 transition-opacity">Works</a>
            <a href="#about" className="hover:opacity-50 transition-opacity">About</a>
            <a href="#contact" className="hover:opacity-50 transition-opacity">Contact</a>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav Overlay */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-white border-t p-6 flex flex-col space-y-4 md:hidden animate-in fade-in slide-in-from-top-4">
            <a href="#home" onClick={() => setIsMenuOpen(false)}>Home</a>
            <a href="#works" onClick={() => setIsMenuOpen(false)}>Works</a>
            <a href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
            <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero Background" 
            className="w-full h-full object-cover brightness-75 scale-105 animate-pulse-slow"
          />
        </div>
        <div className="relative z-10 text-center text-white px-6">
          <span className="block mb-4 text-xs tracking-[0.3em] uppercase opacity-80 animate-in fade-in duration-1000">Photography Portfolio</span>
          <h2 className="text-5xl md:text-8xl font-light tracking-tight mb-8">街の鼓動を、記憶する。</h2>
          <a href="#works" className="inline-flex items-center gap-2 border border-white/40 hover:bg-white hover:text-black transition-all px-8 py-4 rounded-full text-sm uppercase tracking-widest backdrop-blur-sm">
            View Works <ChevronRight size={16} />
          </a>
        </div>
      </section>

      {/* Filter & Gallery Section */}
      <section id="works" className="py-24 px-6 container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h3 className="text-3xl font-light mb-2">Portfolio</h3>
            <p className="text-gray-500 max-w-sm">都市の静寂と、人々のエネルギー。一瞬の表情を切り取った作品群です。</p>
          </div>
          
          <div className="flex gap-6 overflow-x-auto pb-2 w-full md:w-auto">
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className={`whitespace-nowrap pb-1 text-sm tracking-widest uppercase transition-all ${filter === cat.id ? 'border-b-2 border-black font-bold' : 'text-gray-400 hover:text-black'}`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPhotos.map((photo, index) => (
            <div 
              key={photo.id}
              className="group relative cursor-pointer overflow-hidden rounded-xl bg-gray-100 aspect-[4/5] animate-in fade-in slide-in-from-bottom-4"
              style={{ animationDelay: `${index * 100}ms` }}
              onClick={() => setSelectedPhoto(photo)}
            >
              <img 
                src={photo.url} 
                alt={photo.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                onError={(e) => { e.target.src = 'https://via.placeholder.com/800x1000?text=Image+Not+Found'; }}
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8 text-white">
                <p className="text-xs uppercase tracking-widest mb-1 opacity-70">{photo.category === 'city' ? 'Cityscape' : 'Gathering'}</p>
                <h4 className="text-xl font-medium">{photo.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-gray-50">
              <img 
                src="https://images.unsplash.com/photo-1554080353-a576cf803bda?auto=format&fit=crop&q=80&w=1200" 
                alt="Photographer profile" 
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <span className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-4 block">The Photographer</span>
              <h3 className="text-4xl font-light mb-8">Kaito Tanaka</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                東京を拠点に活動するフォトグラファー。街路のディテールと、そこで展開される人間ドラマの交差点をテーマに制作を続けています。
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                単なる記録としてではなく、その場に流れていた空気感や、見落とされがちな美しさを永続的なイメージに変換することを目指しています。
              </p>
              <div className="flex gap-6">
                <a href="#" className="p-3 bg-gray-100 rounded-full hover:bg-black hover:text-white transition-all">
                  <Instagram size={20} />
                </a>
                <a href="#" className="p-3 bg-gray-100 rounded-full hover:bg-black hover:text-white transition-all">
                  <Twitter size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-black text-white">
        <div className="container mx-auto max-w-4xl text-center">
          <h3 className="text-4xl font-light mb-8">Let's Capture Stories Together</h3>
          <p className="text-gray-400 mb-12">撮影の依頼、展示の相談、またはただの挨拶でも。お気軽にご連絡ください。</p>
          
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-white/5 p-8 rounded-2xl flex flex-col items-center">
              <Mail className="mb-4 text-gray-400" />
              <p className="text-sm uppercase tracking-widest text-gray-500 mb-2">Email</p>
              <a href="mailto:hello@example.com" className="hover:text-gray-400 transition-colors">hello@urban-echoes.com</a>
            </div>
            <div className="bg-white/5 p-8 rounded-2xl flex flex-col items-center">
              <MapPin className="mb-4 text-gray-400" />
              <p className="text-sm uppercase tracking-widest text-gray-500 mb-2">Location</p>
              <p>Tokyo / Online</p>
            </div>
          </div>
          
          <div className="text-xs text-gray-600 uppercase tracking-widest">
            c 2024 Urban Echoes. All Rights Reserved.
          </div>
        </div>
      </section>

      {/* Lightbox / Modal */}
      {selectedPhoto && (
        <div 
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-12 animate-in fade-in"
          onClick={() => setSelectedPhoto(null)}
        >
          <button 
            className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors"
            onClick={() => setSelectedPhoto(null)}
          >
            <X size={32} />
          </button>
          
          <div className="max-w-6xl w-full flex flex-col md:flex-row gap-8 items-center" onClick={(e) => e.stopPropagation()}>
            <div className="w-full md:w-2/3 h-[50vh] md:h-[80vh]">
              <img 
                src={selectedPhoto.url} 
                alt={selectedPhoto.title} 
                className="w-full h-full object-contain"
              />
            </div>
            <div className="w-full md:w-1/3 text-white space-y-4">
              <span className="text-xs tracking-[0.2em] uppercase text-gray-500">
                {selectedPhoto.category === 'city' ? 'Cityscape' : 'Gathering'}
              </span>
              <h4 className="text-3xl font-light">{selectedPhoto.title}</h4>
              <p className="text-gray-400 leading-relaxed text-sm">
                {selectedPhoto.description}
              </p>
              <div className="pt-4 flex gap-4">
                <button className="text-xs uppercase tracking-widest border-b border-white/20 pb-1 hover:border-white transition-all">Details</button>
                <button className="text-xs uppercase tracking-widest border-b border-white/20 pb-1 hover:border-white transition-all">Download</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Global Styles */}
      <style>{`
        @keyframes pulse-slow {
          0%, 100% { transform: scale(1.05); }
          50% { transform: scale(1.1); }
        }
        .animate-pulse-slow {
          animation: pulse-slow 20s ease-in-out infinite;
        }
        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </div>
  );
}