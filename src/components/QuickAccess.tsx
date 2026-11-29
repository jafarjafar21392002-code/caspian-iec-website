import { Link } from 'react-router-dom';
import { CreditCard, MessageSquare, Building2, Megaphone, Scale, Image, Phone, Plug, Download } from 'lucide-react';

const quickLinks = [
  { icon: CreditCard, label: 'پرداخت بدهی', color: 'bg-blue-500' },
  { icon: MessageSquare, label: 'ارتباط با مدیرعامل', color: 'bg-green-500' },
  { icon: Building2, label: 'لیست واحدهای صنعتی', color: 'bg-purple-500' },
  { icon: Megaphone, label: 'ثبت تبلیغات', color: 'bg-orange-500' },
  { icon: Scale, label: 'مناقصه و مزایده', color: 'bg-red-500' },
  { icon: Image, label: 'گالری تصاویر', color: 'bg-teal-500' },
  { icon: Phone, label: 'تماس‌های اضطراری', color: 'bg-yellow-500' },
  { icon: Plug, label: 'درخواست انشعاب', color: 'bg-indigo-500' },
  { icon: Download, label: 'دانلود اپلیکیشن', color: 'bg-pink-500' },
];

export default function QuickAccess() {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-primary">دسترسی سریع</h2>
          <div className="w-16 h-1 bg-accent mx-auto mt-2 rounded-full" />
        </div>
        <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-3">
          {quickLinks.map((link, index) => (
            <Link
              key={index}
              to="/"
              className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-gray-50 transition-all card-hover group"
            >
              <div className={`${link.color} p-3 rounded-xl text-white group-hover:scale-110 transition-transform`}>
                <link.icon className="w-6 h-6" />
              </div>
              <span className="text-xs text-center text-gray-700 font-medium">{link.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
