import Header from '@/components/Header';
import AICard from '@/components/AICard';
import { aiData } from '@/lib/data';

export default function AICardsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-center mb-8">All AI Tools</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {aiData.map((ai) => (
            <AICard key={ai.id} ai={ai} />
          ))}
        </div>
      </main>
    </div>
  );
}