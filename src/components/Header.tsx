import { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Phone, Mail, Settings } from 'lucide-react';
import { AppContext } from '../App';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { siteSettings } = useContext(AppContext);

  const navItems = [
    { label: 'صفحه نخست', path: '/' },
    { label: 'اخبار', path: '/news' },
    { label: 'معرفی شهرک', path: '/about' },
    { label: 'ارتباط با ما', path: '/contact' },
  ];

  return (
    <>
      {/* Top bar */}
      <div className="bg-primary-dark text-white py-2 px-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> {siteSettings.phone}</span>
            <span className="hidden md:flex items-center gap-1"><Mail className="w-3 h-3" /> {siteSettings.email}</span>
          </div>
          <Link to="/admin/login" className="flex items-center gap-1 hover:text-accent transition-colors">
            <Settings className="w-3 h-3" />
            پنل مدیریت
          </Link>
        </div>
      </div>

      {/* Main header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-3">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">ک</span>
              </div>
              <div>
                <h1 className="text-lg font-bold text-primary">{siteSettings.siteName}</h1>
                <p className="text-xs text-gray-500">{siteSettings.siteDescription}</p>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="px-4 py-2 rounded-lg text-gray-700 hover:bg-primary/10 hover:text-primary transition-all font-medium"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-gray-100"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t px-4 py-3 animate-fadeInUp">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="block py-3 px-4 rounded-lg text-gray-700 hover:bg-primary/10 hover:text-primary transition-all"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </header>
    </>
  );
}
