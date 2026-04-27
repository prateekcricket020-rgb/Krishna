import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, X, Send, Bot, Globe } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

interface Message {
  role: 'user' | 'model';
  text: string;
}

const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'hi', name: 'हिंदी' },
  { code: 'bn', name: 'বাংলা' },
];

export default function ChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [language, setLanguage] = useState(LANGUAGES[0]);
  const [showLangMenu, setShowLangMenu] = useState(false);
  
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Hello! I am your 24/7 AI Support Assistant for Krishna Editor. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  // Update greeting when language changes
  useEffect(() => {
    if (messages.length <= 1) {
      if (language.code === 'hi') {
        setMessages([{ role: 'model', text: 'नमस्ते! मैं कृष्णा एडिटर के लिए आपका 24/7 एआई सपोर्ट असिस्टेंट हूँ। मैं आज आपकी कैसे मदद कर सकता हूँ?' }]);
      } else if (language.code === 'bn') {
        setMessages([{ role: 'model', text: 'নমস্কার! আমি কৃষ্ণা এডিটরের জন্য আপনার 24/7 এআই সাপোর্ট অ্যাসিস্ট্যান্ট। আজ আমি আপনাকে কীভাবে সাহায্য করতে পারি?' }]);
      } else {
        setMessages([{ role: 'model', text: 'Hello! I am your 24/7 AI Support Assistant for Krishna Editor. How can I help you today?' }]);
      }
    }
  }, [language]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY });
      
      const contents = messages.slice(1).map(msg => ({
        role: msg.role,
        parts: [{ text: msg.text }]
      }));
      contents.push({ role: 'user', parts: [{ text: userMessage }] });

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: contents,
        config: {
          systemInstruction: `You are a helpful 24/7 AI support assistant for Krishna Editor, a professional video/photo editor and color grading studio. Assist clients with inquiries about editing packs, pricing, services, and contacting Krishna. Keep your answers concise and professional. IMPORTANT: You MUST communicate primarily in ${language.name}.`,
          temperature: 0.7,
        }
      });
      
      if (response.text) {
        setMessages(prev => [...prev, { role: 'model', text: response.text }]);
      } else {
        setMessages(prev => [...prev, { role: 'model', text: language.code === 'hi' ? 'क्षमा करें, मुझे अभी कनेक्ट होने में परेशानी हो रही है।' : 'Sorry, I am having trouble connecting right now.' }]);
      }
    } catch (error) {
      console.error("AI Error:", error);
      setMessages(prev => [...prev, { role: 'model', text: language.code === 'hi' ? 'क्षमा करें, आपके अनुरोध को प्रोसेस करते समय एक त्रुटि हुई।' : 'Sorry, an error occurred while processing your request.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 p-4 rounded-full bg-theme-primary text-white shadow-[0_0_15px_rgba(0,102,255,0.5)] hover:scale-110 transition-transform z-40 ${isOpen ? 'hidden' : 'block'}`}
      >
        <MessageCircle className="w-6 h-6" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 w-[90vw] max-w-[380px] sm:w-[380px] h-[500px] max-h-[80vh] bg-zinc-950 border border-theme-primary/30 rounded-2xl shadow-2xl flex flex-col z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 bg-theme-primary/10 border-b border-theme-primary/20 flex justify-between items-center relative">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-theme-primary/20 rounded-lg">
                  <Bot className="w-5 h-5 text-blue-500" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-sm">AI Assistant</h3>
                  <p className="text-zinc-400 text-xs text-theme-accent">24/7 Support</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <button
                    onClick={() => setShowLangMenu(!showLangMenu)}
                    className="p-2 hover:bg-white/5 rounded-lg text-zinc-400 hover:text-white transition-colors flex items-center gap-1"
                  >
                    <Globe className="w-4 h-4" />
                    <span className="text-xs font-medium uppercase">{language.code}</span>
                  </button>
                  
                  {showLangMenu && (
                    <div className="absolute right-0 top-full mt-1 bg-zinc-900 border border-white/10 rounded-lg shadow-xl overflow-hidden z-50">
                      {LANGUAGES.map(lang => (
                        <button
                          key={lang.code}
                          onClick={() => {
                            setLanguage(lang);
                            setShowLangMenu(false);
                          }}
                          className={`w-full text-left px-4 py-2 text-sm hover:bg-white/5 transition-colors ${language.code === lang.code ? 'text-theme-accent bg-theme-primary/10' : 'text-zinc-300'}`}
                        >
                          {lang.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 hover:bg-white/5 rounded-lg text-zinc-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] p-3 rounded-2xl ${
                      msg.role === 'user'
                        ? 'bg-theme-primary text-white rounded-tr-sm'
                        : 'bg-zinc-900 border border-white/5 text-zinc-200 rounded-tl-sm'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap leading-relaxed">
                      {msg.text}
                    </p>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="max-w-[80%] p-3 rounded-2xl bg-zinc-900 border border-white/5 text-zinc-400 rounded-tl-sm flex gap-1">
                    <span className="animate-bounce">.</span>
                    <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>.</span>
                    <span className="animate-bounce" style={{ animationDelay: '0.4s' }}>.</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 bg-zinc-950 border-t border-theme-primary/20">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSend();
                  }}
                  placeholder={language.code === 'hi' ? 'अपना संदेश लिखें...' : language.code === 'bn' ? 'আপনার বার্তা লিখুন...' : 'Type your message...'}
                  className="w-full bg-zinc-900 border border-white/10 text-white text-sm rounded-xl py-3 pl-4 pr-12 focus:outline-none focus:border-theme-primary transition-colors"
                />
                <button
                  onClick={handleSend}
                  disabled={isLoading || !input.trim()}
                  className="absolute right-2 p-1.5 text-blue-500 hover:bg-theme-primary/20 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
