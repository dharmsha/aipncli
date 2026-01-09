import { notFound } from 'next/navigation';
import { aiData } from '@/lib/data';
import Header from '@/components/Header';
import Link from 'next/link';

interface PageProps {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  return aiData.map((ai) => ({
    id: ai.id.toString(),
  }));
}

export default async function AIDetailPage({ params }: PageProps) {
  const { id } = await params;
  const ai = aiData.find((item) => item.id === parseInt(id));

  if (!ai) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Header />
      
      <main className="container mx-auto px-4 py-12">
        <Link 
          href="/" 
          className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-8"
        >
          ← Back to Dashboard
        </Link>
        
        <div className={`${ai.color} border-2 rounded-2xl p-8 max-w-4xl mx-auto`}>
          <div className="flex items-center gap-4 mb-6">
            <div className="text-6xl">{ai.icon}</div>
            <div>
              <h1 className="text-4xl font-bold text-gray-900">{ai.name}</h1>
              <p className="text-xl text-gray-700">{ai.description}</p>
            </div>
          </div>
          
          <div className="mt-8 bg-white/50 rounded-xl p-6">
            <h2 className="text-2xl font-bold mb-4">AI Details</h2>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-4 rounded-lg">
                  <h3 className="font-semibold text-lg">Features</h3>
                  <ul className="mt-2 space-y-2">
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                      Natural Language Processing
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                      Context Understanding
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                      Multi-language Support
                    </li>
                  </ul>
                </div>
                
                <div className="bg-white p-4 rounded-lg">
                  <h3 className="font-semibold text-lg">Use Cases</h3>
                  <ul className="mt-2 space-y-2">
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      Content Creation
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      Code Assistance
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      Image Generation
                    </li>
                  </ul>
                </div>
              </div>
              
              <div className="mt-6 bg-white p-6 rounded-lg">
                <h3 className="font-semibold text-lg mb-3">Try it out</h3>
                <textarea 
                  className="w-full p-4 border rounded-lg mb-4"
                  placeholder="Enter your query here..."
                  rows={4}
                />
                <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
                  Generate Response
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}