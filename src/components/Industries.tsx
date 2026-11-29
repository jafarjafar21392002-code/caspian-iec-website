import { FlaskConical, UtensilsCrossed, Wrench, Shirt, Zap, Gem, Newspaper, Hammer } from 'lucide-react';

const industries = [
  { icon: FlaskConical, label: 'شیمیایی', color: 'text-blue-600', bg: 'bg-blue-50' },
  { icon: UtensilsCrossed, label: 'غذایی', color: 'text-orange-600', bg: 'bg-orange-50' },
  { icon: Wrench, label: 'کارگاهی و خدماتی', color: 'text-gray-600', bg: 'bg-gray-50' },
  { icon: Shirt, label: 'نساجی', color: 'text-purple-600', bg: 'bg-purple-50' },
  { icon: Zap, label: 'برق و الکترونیک', color: 'text-yellow-600', bg: 'bg-yellow-50' },
  { icon: Gem, label: 'کانی غیر فلزی', color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { icon: Newspaper, label: 'سلولزی', color: 'text-amber-700', bg: 'bg-amber-50' },
  { icon: Hammer, label: 'فلزی', color: 'text-red-600', bg: 'bg-red-50' },
];

export default function Industries() {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-primary">کاربری شرکت‌های مستقر در شهرک</h2>
          <div className="w-16 h-1 bg-accent mx-auto mt-2 rounded-full" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {industries.map((item, index) => (
            <div
              key={index}
              className={`${item.bg} rounded-xl p-6 text-center card-hover cursor-pointer`}
            >
              <item.icon className={`w-10 h-10 mx-auto ${item.color}`} />
              <p className="mt-3 font-medium text-gray-700">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
