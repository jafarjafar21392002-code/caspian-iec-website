import { useContext } from 'react';
import { User } from 'lucide-react';
import { AppContext } from '../App';

export default function BoardMembers() {
  const { boardMembers } = useContext(AppContext);

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-primary">اعضای هیات مدیره</h2>
          <div className="w-16 h-1 bg-accent mx-auto mt-2 rounded-full" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {boardMembers.map((member) => (
            <div key={member.id} className="bg-white rounded-xl p-6 text-center card-hover shadow-sm">
              <div className="w-20 h-20 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <User className="w-10 h-10 text-primary" />
              </div>
              <h3 className="font-bold text-gray-800">{member.name}</h3>
              <p className="text-sm text-primary mt-1">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
