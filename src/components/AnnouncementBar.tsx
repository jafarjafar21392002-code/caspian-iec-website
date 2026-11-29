import { AlertTriangle } from 'lucide-react';

export default function AnnouncementBar() {
  return (
    <div className="bg-accent/10 border-b border-accent/30 py-2 px-4">
      <div className="max-w-6xl mx-auto flex items-center gap-2 text-sm">
        <AlertTriangle className="w-4 h-4 text-accent flex-shrink-0" />
        <p className="text-accent-dark font-medium">
          اطلاعیه: با توجه به احتمال اعمال محدودیت گاز در فصل سرما، واحدهای صنعتی نسبت به تأمین سوخت دوم اقدام نمایند.
        </p>
      </div>
    </div>
  );
}
