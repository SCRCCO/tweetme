import React, { useState, useEffect } from 'react';
import { Twitter, Sparkles, Copy, RefreshCw, Feather, Menu, Settings, Key, Info, Zap, Globe2, CheckCircle2, ExternalLink, Newspaper } from 'lucide-react';
import { TOPICS } from './constants';
import { generateTweet } from './services/geminiService';
import { Button, Input, Card, Drawer, Switch } from './components/UI';
import { LoadingState, GeneratedContent } from './types';

const App: React.FC = () => {
  // State
  const [twitterKey, setTwitterKey] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [customTopic, setCustomTopic] = useState('');
  
  // New States for Realtime features
  const [useRealTime, setUseRealTime] = useState(false);
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null);
  
  const [status, setStatus] = useState<LoadingState>('idle');
  const [copied, setCopied] = useState(false);
  
  // Animation State
  const [textIndex, setTextIndex] = useState(0);
  const rotatingTexts = ["Viralità", "Notizie", "Stupore", "Trend"];

  useEffect(() => {
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % rotatingTexts.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Handlers
  const handleGenerate = async () => {
    if (!selectedTopicId && !customTopic.trim()) return;

    setStatus('generating');
    setGeneratedContent(null);
    setCopied(false);

    try {
      const topic = TOPICS.find(t => t.id === selectedTopicId);
      const promptContext = topic ? topic.promptContext : '';
      
      const result = await generateTweet(promptContext, customTopic, useRealTime);
      setGeneratedContent(result);
      setStatus('success');
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  };

  const handleCopy = () => {
    if (generatedContent?.text) {
      navigator.clipboard.writeText(generatedContent.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSimulatePost = () => {
    if (!twitterKey) {
      setIsMenuOpen(true);
      alert("Configura prima la tua API Key nelle impostazioni per continuare.");
      return;
    }
    alert("✨ Post inviato con successo! (Simulazione)");
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-slate-900 selection:text-white flex flex-col">
      
      {/* --- Navbar --- */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-5xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer" onClick={() => window.scrollTo({top:0, behavior:'smooth'})}>
            <div className="bg-slate-900 text-white p-2 rounded-xl group-hover:scale-105 transition-transform">
              <Feather className="w-5 h-5" strokeWidth={3} />
            </div>
            <span className="font-bold text-xl tracking-tight">tweetme</span>
          </div>
          
          <button 
            onClick={() => setIsMenuOpen(true)}
            className="p-3 hover:bg-slate-50 rounded-full transition-colors relative"
          >
            <Menu className="w-6 h-6 text-slate-900" />
            {!twitterKey && (
              <span className="absolute top-3 right-3 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            )}
          </button>
        </div>
      </nav>

      {/* --- Side Drawer / Menu --- */}
      <Drawer isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} title="Menu & Impostazioni">
        <div className="space-y-8">
          
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <Settings className="w-4 h-4" /> Configurazione
            </h3>
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-3">
               <div className="flex items-start gap-3">
                 <div className="p-2 bg-white rounded-lg shadow-sm">
                   <Key className="w-5 h-5 text-slate-400" />
                 </div>
                 <div className="flex-1">
                   <label className="block text-sm font-semibold text-slate-900 mb-1">Twitter API Key</label>
                   <Input 
                      type="password" 
                      placeholder="sk-..." 
                      value={twitterKey}
                      onChange={(e) => setTwitterKey(e.target.value)}
                      className="bg-white"
                   />
                   <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                     Necessaria solo per la pubblicazione diretta. Per generare contenuti, non è richiesta.
                   </p>
                 </div>
               </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <Info className="w-4 h-4" /> About
            </h3>
            <div className="p-4 rounded-2xl border border-slate-100 bg-white">
              <p className="text-sm text-slate-600 leading-relaxed">
                Tweetme utilizza l'intelligenza artificiale avanzata per trasformare argomenti semplici in contenuti virali e accattivanti, pronti per essere condivisi con il mondo.
              </p>
              <div className="mt-4 pt-4 border-t border-slate-50 flex justify-between items-center">
                 <span className="text-xs font-medium text-slate-400">Versione 2.1 (Real-Time)</span>
                 <span className="text-xs font-bold text-slate-900">Made with ❤️ by AI</span>
              </div>
            </div>
          </div>

        </div>
      </Drawer>

      {/* --- Main Content --- */}
      <main className="flex-1 flex flex-col items-center justify-center pt-32 pb-12 px-4 sm:px-6 relative">
        
        {/* Animated Background Blobs */}
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-blue-50 rounded-full blur-3xl -z-10 animate-float opacity-60" />
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-indigo-50 rounded-full blur-3xl -z-10 animate-float opacity-60" style={{ animationDelay: '2s' }} />

        <div className="w-full max-w-2xl space-y-12">
          
          {/* Hero Section */}
          <div className="text-center space-y-2">
            <h1 className="text-5xl sm:text-6xl font-bold text-slate-900 tracking-tighter">
              Crea <span className="relative inline-block w-[280px] sm:w-[350px] text-left">
                 {rotatingTexts.map((word, index) => (
                   <span 
                     key={index} 
                     className={`absolute left-0 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 transition-all duration-500 ease-in-out transform
                      ${index === textIndex ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                   >
                     {word}
                   </span>
                 ))}
                 {/* Invisible placeholder to keep width */}
                 <span className="opacity-0">Placeholder</span>
              </span>
            </h1>
            <p className="text-slate-400 text-lg sm:text-xl font-light max-w-lg mx-auto leading-relaxed">
              Dall'idea al post perfetto. Ora con ricerca news in tempo reale.
            </p>
          </div>

          {/* Generator Card */}
          <Card className="relative z-10 transition-shadow duration-500 hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.05)]">
            <div className="space-y-8">
              
              <div className="space-y-5">
                <div className="flex items-center justify-between px-1">
                  <label className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                    Seleziona Argomento
                  </label>
                  {(selectedTopicId || customTopic) && (
                    <button 
                      onClick={() => { setSelectedTopicId(null); setCustomTopic(''); }}
                      className="text-xs font-semibold text-slate-400 hover:text-slate-900 transition-colors uppercase tracking-wider"
                    >
                      Reset
                    </button>
                  )}
                </div>
                
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {TOPICS.map((topic) => (
                    <button
                      key={topic.id}
                      onClick={() => {
                        setSelectedTopicId(topic.id);
                        setCustomTopic('');
                      }}
                      className={`group relative p-5 rounded-2xl border transition-all duration-300 flex flex-col items-center justify-center gap-3 overflow-hidden
                        ${selectedTopicId === topic.id 
                          ? 'bg-slate-900 border-slate-900 text-white shadow-xl shadow-slate-900/10' 
                          : 'bg-white border-slate-100 text-slate-500 hover:border-slate-200 hover:bg-slate-50 hover:text-slate-900'
                        }`}
                    >
                      <span className="text-3xl filter transition-transform duration-300 group-hover:scale-110">{topic.icon}</span>
                      <span className="text-sm font-semibold tracking-tight">{topic.label}</span>
                    </button>
                  ))}
                </div>

                <div className="relative py-2">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-slate-100"></div>
                  </div>
                  <div className="relative flex justify-center text-xs uppercase tracking-widest">
                    <span className="bg-white px-4 text-slate-300 font-bold">Custom</span>
                  </div>
                </div>

                <Input 
                  placeholder="Di cosa vuoi parlare oggi?" 
                  value={customTopic}
                  onChange={(e) => {
                    setCustomTopic(e.target.value);
                    setSelectedTopicId(null);
                  }}
                  icon={<Globe2 className="w-5 h-5" />}
                  className="text-lg py-5 pl-12"
                />
              </div>

              {/* Advanced Options Toggle */}
              <div className="bg-slate-50 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border border-slate-100">
                <div className="flex items-center gap-3">
                   <div className={`p-2 rounded-xl transition-colors ${useRealTime ? 'bg-blue-100 text-blue-600' : 'bg-white text-slate-400'}`}>
                     <Newspaper className="w-5 h-5" />
                   </div>
                   <div>
                     <p className="text-sm font-bold text-slate-900">Usa Dati in Tempo Reale</p>
                     <p className="text-xs text-slate-500">Cerca notizie fresche e trend attuali.</p>
                   </div>
                </div>
                <Switch 
                  checked={useRealTime} 
                  onChange={setUseRealTime} 
                  label={useRealTime ? "ATTIVO" : "SPENTO"} 
                />
              </div>

              <Button 
                className="w-full h-20 text-lg rounded-[1.2rem]" 
                onClick={handleGenerate}
                isLoading={status === 'generating'}
                disabled={!selectedTopicId && !customTopic}
                variant="black"
              >
                {status === 'generating' ? (
                  <span className="flex items-center gap-2">L'IA sta ricercando...</span>
                ) : (
                  <span className="flex items-center gap-3">
                     Genera il Post <Zap className="w-5 h-5 fill-current text-yellow-400" />
                  </span>
                )}
              </Button>
            </div>
          </Card>

          {/* Result Section */}
          {generatedContent && (
            <div className="animate-fade-in-up pb-12">
              <div className="bg-white rounded-[2.5rem] border border-blue-100 p-8 sm:p-10 shadow-[0_20px_60px_-15px_rgba(59,130,246,0.1)] relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500"></div>
                
                <div className="space-y-8 relative z-10">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
                        <Sparkles className="w-5 h-5 text-blue-600 fill-current" />
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900 text-sm">Tweet Generato</h3>
                        <p className="text-xs text-slate-400 flex items-center gap-1">
                          {useRealTime ? (
                             <span className="text-green-600 flex items-center gap-1 font-medium"><Globe2 className="w-3 h-3" /> Basato su fonti reali</span>
                          ) : (
                             "Modalità Ispirazione"
                          )}
                        </p>
                      </div>
                    </div>
                    <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${generatedContent.text.length > 260 ? 'bg-amber-50 text-amber-600' : 'bg-slate-50 text-slate-500'}`}>
                      {generatedContent.text.length} / 280
                    </span>
                  </div>

                  <p className="text-2xl sm:text-3xl text-slate-800 leading-relaxed font-medium tracking-tight">
                    {generatedContent.text}
                  </p>

                  {/* Sources Display */}
                  {generatedContent.sources && generatedContent.sources.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-2">
                       {generatedContent.sources.map((source, idx) => (
                         <a 
                           key={idx} 
                           href={source.url} 
                           target="_blank" 
                           rel="noopener noreferrer"
                           className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full hover:bg-blue-100 transition-colors max-w-[200px] truncate"
                         >
                           <ExternalLink className="w-3 h-3 flex-shrink-0" />
                           <span className="truncate">{source.title || 'Fonte Web'}</span>
                         </a>
                       ))}
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-slate-50">
                    <Button 
                      variant="secondary" 
                      className="flex-1 py-4 hover:border-slate-300"
                      onClick={handleCopy}
                    >
                      {copied ? (
                        <span className="flex items-center text-green-600 font-bold">
                          <CheckCircle2 className="w-5 h-5 mr-2" />
                          Copiato negli appunti
                        </span>
                      ) : (
                        <span className="flex items-center">
                          <Copy className="w-5 h-5 mr-2" />
                          Copia Testo
                        </span>
                      )}
                    </Button>
                    
                    <Button 
                      variant="primary" 
                      className="flex-1 py-4 bg-[#000000] hover:bg-[#1a1a1a] text-white shadow-none"
                      onClick={handleSimulatePost}
                    >
                      <Twitter className="w-5 h-5 mr-2 fill-current" />
                      Pubblica su X
                    </Button>

                    <button 
                      onClick={handleGenerate}
                      disabled={status === 'generating'}
                      className="p-4 rounded-2xl bg-slate-50 text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition-all"
                      title="Rigenera"
                    >
                      <RefreshCw className={`w-6 h-6 ${status === 'generating' ? 'animate-spin' : ''}`} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;