import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, User, Bot, ArrowRight, CornerDownLeft, Loader2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { careerCoachService } from '../../services/ai/careerCoachService';
import { CoachMessage } from '../../types';

export const CoachChat: React.FC = () => {
  const { user, navigateTo } = useApp();
  const [messages, setMessages] = useState<CoachMessage[]>([
    {
      id: 'msg-welcome',
      sender: 'coach',
      text: `Hello **${user.name.split(' ')[0]}**! 🇳🇬 I'm your Career AI Coach.

I've analyzed your profile in **${user.education.field}** with practical strengths in **${user.skills.slice(0, 3).join(', ')}**.

I can help you:
• Discover hidden job opportunities that fit your exact strengths
• Tailor your CV to beat applicant tracking systems in Nigeria
• Plan the fastest learning path for missing skills like **SEO** or **Analytics**
• Prepare for upcoming interviews with tech and agency employers

What would you like to explore today?`,
      timestamp: 'Just now',
      suggestedFollowUps: [
        'What jobs can I do with my skills?',
        'How can I improve my CV?',
        'What should I learn next?',
        'Am I ready for this job?',
      ],
    },
  ]);

  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputMessage;
    if (!text.trim() || isTyping) return;

    const userMsg: CoachMessage = {
      id: `usr-msg-${Date.now()}`,
      sender: 'user',
      text: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage('');
    setIsTyping(true);

    try {
      const response = await careerCoachService.sendMessage(text, user);
      const coachMsg: CoachMessage = {
        id: `coach-msg-${Date.now()}`,
        sender: 'coach',
        text: response.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedFollowUps: response.suggestedFollowUps,
        actionLink: response.actionLink,
      };
      setMessages((prev) => [...prev, coachMsg]);
    } catch (err) {
      console.error(err);
    } finally {
      setIsTyping(false);
    }
  };

  const renderFormattedText = (text: string) => {
    // Simple markdown-style formatter for bold and bullet lists
    const lines = text.split('\n');
    return lines.map((line, idx) => {
      let formattedLine = line;
      // Convert **text** to <strong>text</strong>
      const parts = line.split(/(\*\*.*?\*\*)/g);
      return (
        <p key={idx} className={line.startsWith('•') || line.startsWith('1.') || line.startsWith('2.') ? 'ml-2 my-1' : 'my-1 leading-relaxed'}>
          {parts.map((part, pIdx) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return <strong key={pIdx} className="font-bold text-slate-900">{part.slice(2, -2)}</strong>;
            }
            if (part.startsWith('*') && part.endsWith('*')) {
              return <em key={pIdx} className="italic text-emerald-800">{part.slice(1, -1)}</em>;
            }
            return part;
          })}
        </p>
      );
    });
  };

  return (
    <div className="flex flex-col h-[75vh] min-h-[520px] max-h-[700px] bento-card overflow-hidden">
      {/* Coach Chat Header */}
      <div className="px-4 sm:px-6 py-3.5 bento-card-dark text-white flex items-center justify-between border-b border-emerald-900/60 rounded-none">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-xs ring-2 ring-emerald-400/20">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-sm sm:text-base font-display">Simulated Career AI Coach</h3>
              <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                Online
              </span>
            </div>
            <p className="text-xs text-emerald-200/80 font-medium">Personalized for {user.name} ({user.state}, Nigeria)</p>
          </div>
        </div>

        <div className="text-right hidden sm:block">
          <span className="text-xs font-semibold text-emerald-300 bg-emerald-950/60 px-2.5 py-1 rounded-full border border-emerald-800/40">
            Readiness: {user.readinessScore}/100
          </span>
        </div>
      </div>

      {/* Messages Thread */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-slate-50/50">
        {messages.map((msg) => {
          const isCoach = msg.sender === 'coach';
          return (
            <div
              key={msg.id}
              className={`flex gap-3 max-w-3xl ${isCoach ? 'items-start' : 'items-start ml-auto flex-row-reverse'}`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                  isCoach
                    ? 'bg-emerald-700 text-white shadow-xs'
                    : 'bg-slate-800 text-white'
                }`}
              >
                {isCoach ? <Sparkles className="w-4 h-4" /> : user.name.charAt(0)}
              </div>

              <div className={`space-y-2 max-w-[88%] sm:max-w-[82%]`}>
                <div
                  className={`p-4 rounded-2xl text-sm ${
                    isCoach
                      ? 'bg-white border border-slate-200/90 text-slate-800 shadow-xs'
                      : 'bg-emerald-700 text-white shadow-xs font-medium'
                  }`}
                >
                  <div className={isCoach ? 'text-slate-700' : 'text-emerald-50'}>
                    {renderFormattedText(msg.text)}
                  </div>

                  {/* Action Link inside coach reply */}
                  {msg.actionLink && (
                    <div className="mt-3 pt-3 border-t border-slate-100 flex justify-start">
                      <button
                        onClick={() => navigateTo(msg.actionLink!.route)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200 transition-colors cursor-pointer"
                      >
                        <span>{msg.actionLink.label}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Suggested Followups */}
                {isCoach && msg.suggestedFollowUps && msg.suggestedFollowUps.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {msg.suggestedFollowUps.map((suggestion, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSendMessage(suggestion)}
                        className="text-xs bg-white hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 border border-slate-200 hover:border-emerald-300 px-3 py-1.5 rounded-full font-medium transition-all shadow-2xs active:scale-95 text-left"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                )}

                <div className={`text-[10px] text-slate-400 ${isCoach ? 'text-left pl-1' : 'text-right pr-1'}`}>
                  {msg.timestamp}
                </div>
              </div>
            </div>
          );
        })}

        {/* AI Typing Indicator */}
        {isTyping && (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-emerald-700 text-white flex items-center justify-center text-xs flex-shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="bg-white border border-slate-200 px-4 py-3 rounded-2xl shadow-xs flex items-center gap-2 text-xs font-semibold text-slate-500">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-600" />
              <span>Analyzing Nigerian career opportunities...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Chat Input Bar */}
      <div className="p-3 sm:p-4 bg-white border-t border-slate-200">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex items-center gap-2"
        >
          <input
            id="input-coach-chat"
            type="text"
            placeholder="Ask your coach (e.g. How can I improve my CV? What jobs fit me?)..."
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            disabled={isTyping}
            className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition-all disabled:opacity-50"
          />
          <button
            id="btn-send-coach-msg"
            type="submit"
            disabled={!inputMessage.trim() || isTyping}
            className="px-4 py-3 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl font-bold text-sm shadow-xs transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer flex items-center gap-1.5 flex-shrink-0"
          >
            <span className="hidden sm:inline">Send</span>
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
