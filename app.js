import React, { useState, useEffect } from 'react';
import { 
  Heart, 
  Copy, 
  RefreshCw, 
  Briefcase, 
  Smile, 
  Zap, 
  Share2,
  Trash2,
  Quote
} from 'lucide-react';

// Database Kata-kata (Database Lokal)
const quotesData = {
  motivasi: [
    { text: "Jangan takut berjalan lambat, takutlah jika hanya berdiri diam.", author: "Pepatah Cina" },
    { text: "Cara terbaik untuk memprediksi masa depan adalah dengan menciptakannya.", author: "Peter Drucker" },
    { text: "Kesuksesan tidak datang dari apa yang Anda lakukan sesekali, tapi dari apa yang Anda lakukan secara konsisten.", author: "Marie Forleo" },
    { text: "Mimpi tidak akan menjadi kenyataan melalui sihir; itu membutuhkan keringat, tekad, dan kerja keras.", author: "Colin Powell" },
    { text: "Satu-satunya batasan untuk meraih mimpi kita adalah keragu-raguan kita akan hari ini.", author: "Franklin D. Roosevelt" },
    { text: "Jangan biarkan hari kemarin menyita terlalu banyak hari ini.", author: "Will Rogers" },
    { text: "Kegagalan adalah bumbu yang memberikan kesuksesan rasa.", author: "Truman Capote" },
    { text: "Orang bijak belajar ketika mereka bisa. Orang bodoh belajar ketika mereka terpaksa.", author: "Arthur Wellesley" },
    { text: "Hanya karena prosesmu lebih lama daripada yang lain, bukan berarti kamu gagal.", author: "Anonim" },
    { text: "Investasi terbaik yang bisa Anda lakukan adalah investasi pada diri sendiri.", author: "Warren Buffett" }
  ],
  percintaan: [
    { text: "Cinta itu bukan mencari seseorang yang sempurna, tapi melihat ketidaksempurnaan dengan cara yang sempurna.", author: "Sam Keen" },
    { text: "Aku mencintaimu bukan karena siapa kamu, tapi karena siapa aku ketika bersamamu.", author: "Roy Croft" },
    { text: "Jarak itu hanya ujian untuk melihat seberapa jauh cinta bisa berkelana.", author: "Anonim" },
    { text: "Cinta sejati itu memandang kelemahan, lalu dijadikan kelebihan untuk saling melengkapi.", author: "B.J. Habibie" },
    { text: "Hal paling indah di dunia tidak dapat dilihat atau disentuh, itu harus dirasakan dengan hati.", author: "Helen Keller" },
    { text: "Mencintai seseorang memberikan kita kekuatan, dicintai seseorang memberikan kita keberanian.", author: "Lao Tzu" },
    { text: "Sederhana saja, jika dia mencintaimu, dia akan berusaha. Jika tidak, dia akan beralasan.", author: "Anonim" },
    { text: "Rindu itu berat, biar aku saja. Kamu enggak akan kuat.", author: "Dilan 1990" },
    { text: "Cinta tidak butuh alasan. Karena jika butuh alasan, rasa itu akan hilang ketika alasannya tiada.", author: "Anonim" },
    { text: "Pasangan yang bahagia bukanlah dua orang yang sempurna, tapi dua orang yang saling memaafkan.", author: "Anonim" }
  ],
  karir: [
    { text: "Setinggi apapun pangkat yang dimiliki, Anda tetap seorang pegawai. Sekecil apapun usaha yang Anda punya, Anda adalah bosnya.", author: "Bob Sadino" },
    { text: "Peluang bisnis itu seperti bus, selalu ada yang datang berikutnya.", author: "Richard Branson" },
    { text: "Kerja keras mengalahkan bakat ketika bakat tidak bekerja keras.", author: "Tim Notke" },
    { text: "Jangan bekerja untuk uang, biarkan uang bekerja untuk Anda.", author: "Robert Kiyosaki" },
    { text: "Resiko terbesar adalah tidak mengambil resiko sama sekali.", author: "Mark Zuckerberg" },
    { text: "Kualitas adalah pekerjaan pertama. Tidak ada pengganti untuk itu.", author: "Henry Ford" },
    { text: "Pelanggan Anda yang paling tidak bahagia adalah sumber belajar terbesar Anda.", author: "Bill Gates" },
    { text: "Rahasia bisnis adalah mengetahui sesuatu yang tidak diketahui orang lain.", author: "Aristotle Onassis" },
    { text: "Sukses di karir bukan tentang seberapa banyak uang yang kamu hasilkan, tapi seberapa besar dampak yang kamu buat.", author: "Michelle Obama" },
    { text: "Fokuslah menjadi produktif, bukan sekadar sibuk.", author: "Tim Ferriss" }
  ],
  humor: [
    { text: "Uang tidak bisa membeli kebahagiaan, tapi menangis di dalam Mercedes lebih baik daripada di atas sepeda.", author: "Anonim" },
    { text: "Hidup itu seperti fotografi. Butuh negatif untuk berkembang.", author: "Anonim" },
    { text: "Jangan menuntut ilmu, karena ilmu tidak bersalah.", author: "Cak Lontong" },
    { text: "Dompetku seperti bawang, membukanya membuatku menangis.", author: "Anonim" },
    { text: "Saya sedang tidak malas. Saya sedang dalam mode hemat energi.", author: "Anonim" },
    { text: "Malam minggu hujan itu adalah doa para jomblo yang dikabulkan.", author: "Anonim" },
    { text: "Kerja keraslah sampai tetangga mengira kamu memelihara tuyul.", author: "Netizen" },
    { text: "Diet itu gampang, yang susah itu nahan laparnya.", author: "Pejuang Diet" },
    { text: "Masalah bisa membuat kita menjadi dewasa, maka sering-seringlah bermasalah.", author: "Motivator Sesat" },
    { text: "Cantik itu relatif, tergantung letak kamera dan intensitas cahaya.", author: "Fotografer" }
  ]
};

// Konfigurasi Tema per Kategori
const categoryConfig = {
  motivasi: {
    label: "Motivasi",
    icon: <Zap size={20} />,
    color: "bg-blue-600",
    lightColor: "bg-blue-100",
    textColor: "text-blue-600",
    gradient: "from-blue-500 to-indigo-600"
  },
  percintaan: {
    label: "Percintaan",
    icon: <Heart size={20} />,
    color: "bg-rose-500",
    lightColor: "bg-rose-100",
    textColor: "text-rose-500",
    gradient: "from-rose-400 to-red-600"
  },
  karir: {
    label: "Karir & Bisnis",
    icon: <Briefcase size={20} />,
    color: "bg-emerald-600",
    lightColor: "bg-emerald-100",
    textColor: "text-emerald-600",
    gradient: "from-emerald-500 to-teal-700"
  },
  humor: {
    label: "Humor",
    icon: <Smile size={20} />,
    color: "bg-amber-500",
    lightColor: "bg-amber-100",
    textColor: "text-amber-600",
    gradient: "from-amber-400 to-orange-500"
  }
};

export default function App() {
  const [activeCategory, setActiveCategory] = useState('motivasi');
  const [currentQuote, setCurrentQuote] = useState(quotesData['motivasi'][0]);
  const [favorites, setFavorites] = useState([]);
  const [isAnimating, setIsAnimating] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  // Generate Quote Baru
  const generateQuote = () => {
    setIsAnimating(true);
    setTimeout(() => {
      const quotes = quotesData[activeCategory];
      let newQuote;
      do {
        const randomIndex = Math.floor(Math.random() * quotes.length);
        newQuote = quotes[randomIndex];
      } while (newQuote.text === currentQuote.text && quotes.length > 1);
      
      setCurrentQuote(newQuote);
      setIsAnimating(false);
    }, 300);
  };

  // Ganti Kategori
  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    const quotes = quotesData[category];
    setCurrentQuote(quotes[Math.floor(Math.random() * quotes.length)]);
  };

  // Copy to Clipboard
  const handleCopy = () => {
    const textToCopy = `"${currentQuote.text}" - ${currentQuote.author}`;
    navigator.clipboard.writeText(textToCopy).then(() => {
      showToast("Berhasil disalin!");
    });
  };

  // Toggle Favorite
  const toggleFavorite = () => {
    const isFav = favorites.some(fav => fav.text === currentQuote.text);
    if (isFav) {
      setFavorites(favorites.filter(fav => fav.text !== currentQuote.text));
      showToast("Dihapus dari favorit");
    } else {
      setFavorites([...favorites, { ...currentQuote, category: activeCategory }]);
      showToast("Disimpan ke favorit");
    }
  };

  // Remove specific favorite
  const removeFavorite = (text) => {
    setFavorites(favorites.filter(fav => fav.text !== text));
  };

  // Show Toast
  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2000);
  };

  const isCurrentFavorite = favorites.some(fav => fav.text === currentQuote.text);
  const theme = categoryConfig[activeCategory];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans flex flex-col items-center p-4 md:p-8">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-5 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-6 py-2 rounded-full shadow-lg z-50 animate-fade-in-down transition-all duration-300">
          {toastMessage}
        </div>
      )}

      {/* Header */}
      <header className="mb-8 text-center">
        <h1 className={`text-4xl font-extrabold mb-2 bg-clip-text text-transparent bg-gradient-to-r ${theme.gradient}`}>
          Inspirasi & Tawa
        </h1>
        <p className="text-gray-500">Temukan kata-kata terbaik untuk setiap suasana hatimu</p>
      </header>

      {/* Main Card */}
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 mb-8 transition-all duration-500 hover:shadow-2xl">
        
        {/* Category Tabs */}
        <div className="flex overflow-x-auto p-2 bg-gray-50/50 border-b border-gray-100 scrollbar-hide">
          {Object.keys(categoryConfig).map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300 whitespace-nowrap mx-1
                ${activeCategory === cat 
                  ? `${categoryConfig[cat].lightColor} ${categoryConfig[cat].textColor} shadow-sm ring-1 ring-inset ring-opacity-20` 
                  : 'text-gray-500 hover:bg-gray-100'}`}
            >
              {categoryConfig[cat].icon}
              {categoryConfig[cat].label}
            </button>
          ))}
        </div>

        {/* Quote Display Area */}
        <div className={`p-8 md:p-12 min-h-[300px] flex flex-col justify-center items-center text-center relative
          ${isAnimating ? 'opacity-50 scale-95' : 'opacity-100 scale-100'} transition-all duration-300 ease-in-out`}>
          
          <Quote className={`absolute top-6 left-6 w-12 h-12 opacity-10 ${theme.textColor}`} />
          
          <div className="relative z-10">
            <h2 className={`text-2xl md:text-3xl font-bold leading-tight mb-6 text-gray-800`}>
              "{currentQuote.text}"
            </h2>
            <p className={`text-lg font-medium italic ${theme.textColor}`}>
              — {currentQuote.author}
            </p>
          </div>

          <Quote className={`absolute bottom-6 right-6 w-12 h-12 opacity-10 rotate-180 ${theme.textColor}`} />
        </div>

        {/* Action Bar */}
        <div className="bg-gray-50 p-6 flex flex-wrap gap-4 justify-center items-center border-t border-gray-100">
          <button 
            onClick={generateQuote}
            className={`flex items-center gap-2 px-8 py-3 rounded-full text-white font-bold shadow-lg transform transition hover:scale-105 active:scale-95 bg-gradient-to-r ${theme.gradient}`}
          >
            <RefreshCw size={20} className={isAnimating ? 'animate-spin' : ''} />
            Kata Baru
          </button>
          
          <div className="flex gap-2">
            <button 
              onClick={handleCopy}
              className="p-3 rounded-full bg-white text-gray-600 shadow-md hover:bg-gray-100 transition border border-gray-200"
              title="Salin Teks"
            >
              <Copy size={20} />
            </button>
            <button 
              onClick={toggleFavorite}
              className={`p-3 rounded-full bg-white shadow-md hover:bg-gray-100 transition border border-gray-200 ${isCurrentFavorite ? 'text-red-500' : 'text-gray-600'}`}
              title="Simpan ke Favorit"
            >
              <Heart size={20} fill={isCurrentFavorite ? "currentColor" : "none"} />
            </button>
          </div>
        </div>
      </div>

      {/* Favorites Section */}
      {favorites.length > 0 && (
        <div className="w-full max-w-2xl animate-fade-in-up">
          <div className="flex items-center gap-2 mb-4 px-2">
            <Heart className="text-red-500" size={20} fill="currentColor"/>
            <h3 className="text-xl font-bold text-gray-700">Disimpan ({favorites.length})</h3>
          </div>
          
          <div className="grid gap-4">
            {favorites.map((fav, index) => (
              <div key={index} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-start gap-4 hover:shadow-md transition">
                <div className="flex-1">
                  <span className={`inline-block px-2 py-1 rounded text-xs font-bold mb-2 ${categoryConfig[fav.category].lightColor} ${categoryConfig[fav.category].textColor}`}>
                    {categoryConfig[fav.category].label}
                  </span>
                  <p className="text-gray-700 font-medium mb-1">"{fav.text}"</p>
                  <p className="text-sm text-gray-500">— {fav.author}</p>
                </div>
                <div className="flex flex-col gap-2">
                   <button 
                    onClick={() => {
                       navigator.clipboard.writeText(`"${fav.text}" - ${fav.author}`);
                       showToast("Disalin dari favorit!");
                    }}
                    className="text-gray-400 hover:text-gray-600 p-1"
                  >
                    <Copy size={18} />
                  </button>
                  <button 
                    onClick={() => removeFavorite(fav.text)}
                    className="text-gray-300 hover:text-red-500 p-1"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <footer className="mt-12 text-center text-gray-400 text-sm pb-8">
        <p>© 2023 Generator Kata Bijak. Dibuat dengan React.</p>
      </footer>
    </div>
  );
}
