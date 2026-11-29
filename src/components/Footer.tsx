import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';
import { AppContext } from '../App';

export default function Footer() {
  const { siteSettings } = useContext(AppContext);

  return (
    <footer className="bg-dark text-white">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-accent">{siteSettings.siteName}</h3>
            <p className="text-gray-400 text-sm leading-7">
              {siteSettings.siteDescription} - واقع در کیلومتر ۳۰ آزادراه قزوین تهران
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-accent">دسترسی سریع</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-white transition-colors text-sm">صفحه نخست</Link></li>
              <li><Link to="/news" className="text-gray-400 hover:text-white transition-colors text-sm">اخبار و رویدادها</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-white transition-colors text-sm">معرفی شهرک</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white transition-colors text-sm">ارتباط با ما</Link></li>
              <li><Link to="/admin/login" className="text-gray-400 hover:text-white transition-colors text-sm">پنل مدیریت</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-accent">اطلاعات تماس</h3>
            <div className="space-y-3">
              <p className="flex items-center gap-2 text-gray-400 text-sm">
                <MapPin className="w-4 h-4 text-accent" />
                {siteSettings.address}
              </p>
              <p className="flex items-center gap-2 text-gray-400 text-sm">
                <Phone className="w-4 h-4 text-accent" />
                {siteSettings.phone}
              </p>
              <p className="flex items-center gap-2 text-gray-400 text-sm">
                <Mail className="w-4 h-4 text-accent" />
                {siteSettings.email}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-700 py-4 text-center">
        <p className="text-gray-500 text-sm">
          © کلیه حقوق متعلق به {siteSettings.siteName} می‌باشد
        </p>
      </div>
    </footer>
  );
}
