import Header from '../components/Header';
import Footer from '../components/Footer';
import { useContext, useState } from 'react';
import { AppContext } from '../App';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

export default function Contact() {
  const { siteSettings } = useContext(AppContext);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="min-h-screen">
      <Header />
      <div className="bg-primary text-white py-16 text-center">
        <h1 className="text-3xl font-bold">ارتباط با ما</h1>
        <p className="mt-2 opacity-80">ما آماده پاسخگویی به سوالات شما هستیم</p>
      </div>
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold text-primary mb-6">اطلاعات تماس</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4 bg-white p-4 rounded-xl shadow-sm">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">آدرس</h3>
                  <p className="text-gray-600 text-sm mt-1">{siteSettings.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-4 bg-white p-4 rounded-xl shadow-sm">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">تلفن</h3>
                  <p className="text-gray-600 text-sm mt-1">{siteSettings.phone}</p>
                </div>
              </div>
              <div className="flex items-start gap-4 bg-white p-4 rounded-xl shadow-sm">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">ایمیل</h3>
                  <p className="text-gray-600 text-sm mt-1">{siteSettings.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-4 bg-white p-4 rounded-xl shadow-sm">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">ساعات کاری</h3>
                  <p className="text-gray-600 text-sm mt-1">شنبه تا چهارشنبه: ۸ صبح تا ۴ بعدازظهر</p>
                </div>
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-primary mb-6">فرم تماس</h2>
            {submitted && (
              <div className="bg-secondary/10 text-secondary p-4 rounded-xl mb-4 text-center font-medium">
                ✓ پیام شما با موفقیت ارسال شد
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="نام و نام خانوادگی"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary transition-colors"
                required
              />
              <input
                type="email"
                placeholder="ایمیل"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary transition-colors"
                required
              />
              <input
                type="text"
                placeholder="موضوع"
                value={formData.subject}
                onChange={(e) => setFormData({...formData, subject: e.target.value})}
                className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary transition-colors"
                required
              />
              <textarea
                placeholder="پیام شما..."
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary transition-colors resize-none"
                required
              />
              <button
                type="submit"
                className="w-full bg-primary text-white py-3 rounded-xl font-medium hover:bg-primary-dark transition-colors flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                ارسال پیام
              </button>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
