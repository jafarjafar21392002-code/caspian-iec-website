import Header from '../components/Header';
import Footer from '../components/Footer';
import { useContext } from 'react';
import { AppContext } from '../App';

export default function News() {
  const { news } = useContext(AppContext);

  return (
    <div className="min-h-screen">
      <Header />
      <div className="bg-primary text-white py-16 text-center">
        <h1 className="text-3xl font-bold">اخبار و رویدادها</h1>
        <p className="mt-2 opacity-80">آخرین اخبار و رویدادهای شهرک صنعتی کاسپین</p>
      </div>
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {news.map((item) => (
            <div key={item.id} className="bg-white rounded-xl overflow-hidden shadow-lg card-hover">
              <img src={item.image} alt={item.title} className="w-full h-48 object-cover" />
              <div className="p-5">
                <span className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full">{item.category}</span>
                <h3 className="text-lg font-bold mt-3 text-gray-800 leading-relaxed">{item.title}</h3>
                <p className="text-gray-600 text-sm mt-2 line-clamp-3">{item.content}</p>
                <div className="flex justify-between items-center mt-4 pt-3 border-t">
                  <span className="text-xs text-gray-500">{item.date}</span>
                  <button className="text-primary text-sm font-medium hover:text-primary-light transition-colors">
                    ادامه مطلب ←
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
