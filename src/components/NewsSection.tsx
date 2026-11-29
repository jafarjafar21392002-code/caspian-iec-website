import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ArrowLeft } from 'lucide-react';
import { AppContext } from '../App';

export default function NewsSection() {
  const { news } = useContext(AppContext);

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-primary">اخبار و رویدادها</h2>
            <div className="w-16 h-1 bg-accent mt-2 rounded-full" />
          </div>
          <Link to="/news" className="flex items-center gap-1 text-primary hover:text-primary-light transition-colors font-medium">
            مشاهده همه
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {news.slice(0, 3).map((item) => (
            <div key={item.id} className="bg-white rounded-xl overflow-hidden shadow-md card-hover">
              <div className="relative">
                <img src={item.image} alt={item.title} className="w-full h-48 object-cover" />
                <span className="absolute top-3 right-3 bg-primary text-white text-xs px-3 py-1 rounded-full">
                  {item.category}
                </span>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-800 leading-relaxed line-clamp-2">{item.title}</h3>
                <p className="text-gray-600 text-sm mt-2 line-clamp-2">{item.content}</p>
                <div className="flex justify-between items-center mt-4 pt-3 border-t border-gray-100">
                  <span className="flex items-center gap-1 text-xs text-gray-500">
                    <Calendar className="w-3 h-3" />
                    {item.date}
                  </span>
                  <button className="text-primary text-sm font-medium hover:text-primary-light transition-colors">
                    ادامه خبر ←
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
