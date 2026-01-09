
import React, { useState, useCallback } from 'react';
import { QUESTIONS } from './constants';
import { QuizAnswer, QuizResult } from './types';
import { getBreedRecommendations } from './services/geminiService';
import PawIcon from './components/PawIcon';

const App: React.FC = () => {
  const [step, setStep] = useState<'welcome' | 'quiz' | 'loading' | 'result'>('welcome');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [result, setResult] = useState<QuizResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const startQuiz = () => {
    setStep('quiz');
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setError(null);
  };

  const handleAnswer = (value: string) => {
    const newAnswers = [...answers, { questionId: QUESTIONS[currentQuestionIndex].id, value }];
    setAnswers(newAnswers);

    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      submitQuiz(newAnswers);
    }
  };

  const submitQuiz = async (finalAnswers: QuizAnswer[]) => {
    setStep('loading');
    try {
      const recommendations = await getBreedRecommendations(finalAnswers);
      setResult(recommendations);
      setStep('result');
    } catch (err) {
      setError("Bark! Something went wrong. Let's try that again.");
      setStep('welcome');
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background paw prints */}
      <div className="absolute top-10 left-10 opacity-10 rotate-12"><PawIcon size={120} /></div>
      <div className="absolute bottom-20 right-10 opacity-10 -rotate-45"><PawIcon size={180} /></div>
      <div className="absolute top-1/2 left-1/4 opacity-5 rotate-90"><PawIcon size={80} /></div>

      <main className="w-full max-w-2xl bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 md:p-12 relative z-10 border-4 border-[#E6D5C3]">
        {step === 'welcome' && (
          <div className="text-center space-y-6">
            <div className="flex justify-center mb-6">
              <div className="bg-[#8B4513] text-white p-4 rounded-full shadow-lg">
                <PawIcon size={48} />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-[#5D4037]">Pawsitive Match</h1>
            <p className="text-lg text-[#6D4C41] leading-relaxed">
              Every pup is unique, and so are you. Take our playful quiz to discover which dog breed fits your lifestyle, personality, and home.
            </p>
            <button 
              onClick={startQuiz}
              className="bg-[#8B4513] hover:bg-[#6D4C41] text-white px-8 py-4 rounded-2xl text-xl font-semibold transition-all transform hover:scale-105 shadow-md active:scale-95"
            >
              Start Your Journey 🐾
            </button>
            {error && <p className="text-red-600 mt-4 font-medium">{error}</p>}
          </div>
        )}

        {step === 'quiz' && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-bold text-[#8B4513] uppercase tracking-wider">
                Question {currentQuestionIndex + 1} of {QUESTIONS.length}
              </span>
              <div className="w-32 h-2 bg-[#E6D5C3] rounded-full overflow-hidden">
                <div 
                  className="h-full bg-[#8B4513] transition-all duration-300" 
                  style={{ width: `${((currentQuestionIndex + 1) / QUESTIONS.length) * 100}%` }}
                />
              </div>
            </div>
            
            <h2 className="text-3xl font-bold text-[#5D4037]">
              {QUESTIONS[currentQuestionIndex].text}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {QUESTIONS[currentQuestionIndex].options.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleAnswer(option.value)}
                  className="group flex items-center p-5 rounded-2xl border-2 border-[#E6D5C3] hover:border-[#8B4513] hover:bg-[#FDF8F3] transition-all text-left space-x-4 bg-white/50"
                >
                  <span className="text-3xl group-hover:scale-110 transition-transform">{option.icon}</span>
                  <span className="text-lg font-semibold text-[#5D4037]">{option.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 'loading' && (
          <div className="text-center space-y-8 py-12">
            <div className="relative inline-block">
              <div className="animate-spin rounded-full h-24 w-24 border-t-4 border-b-4 border-[#8B4513]"></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[#8B4513]">
                <PawIcon size={32} />
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-[#5D4037]">Sniffing out your best match...</h3>
              <p className="text-[#6D4C41] mt-2 italic">Consulting with the top dogs at Gemini HQ</p>
            </div>
          </div>
        )}

        {step === 'result' && result && (
          <div className="space-y-8 animate-in slide-in-from-bottom-10 duration-700">
            <div className="text-center space-y-4">
              <div className="inline-block bg-[#D2691E] text-white p-2 px-4 rounded-full text-sm font-bold mb-2">
                RESULTS ARE IN!
              </div>
              <h2 className="text-3xl font-bold text-[#5D4037]">Your Canine Soulmates</h2>
              <p className="text-lg text-[#6D4C41] italic">"{result.summary}"</p>
            </div>

            <div className="space-y-6">
              {result.breeds.map((breed, idx) => (
                <div 
                  key={idx} 
                  className="bg-[#FDF8F3] p-6 rounded-3xl border-2 border-[#E6D5C3] hover:shadow-md transition-shadow"
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-[#8B4513] mb-2">{breed.name}</h3>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {breed.traits.map((trait, tIdx) => (
                          <span key={tIdx} className="bg-white px-3 py-1 rounded-full text-xs font-bold text-[#6D4C41] border border-[#E6D5C3]">
                            {trait}
                          </span>
                        ))}
                      </div>
                      <p className="text-[#5D4037] leading-relaxed mb-4">
                        {breed.explanation}
                      </p>
                    </div>
                    <div className="flex flex-row md:flex-col gap-2 shrink-0">
                       <div className="bg-[#E6D5C3] px-4 py-2 rounded-xl text-center">
                          <p className="text-[10px] uppercase font-bold text-[#8B4513]">Energy</p>
                          <p className="font-bold text-[#5D4037]">{breed.energyLevel}</p>
                       </div>
                       <div className="bg-[#E6D5C3] px-4 py-2 rounded-xl text-center">
                          <p className="text-[10px] uppercase font-bold text-[#8B4513]">Size</p>
                          <p className="font-bold text-[#5D4037]">{breed.size}</p>
                       </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col items-center pt-6 space-y-4">
              <button 
                onClick={startQuiz}
                className="w-full md:w-auto bg-[#8B4513] text-white px-10 py-4 rounded-2xl font-bold shadow-lg hover:bg-[#6D4C41] transition-colors"
              >
                Retake Quiz
              </button>
              <p className="text-sm text-[#8D6E63]">
                Remember: Breed characteristics are general. Every individual dog is different!
              </p>
            </div>
          </div>
        )}
      </main>

      <footer className="mt-8 text-[#8D6E63] text-sm text-center">
        <p>© 2024 Pawsitive Match. Made with ❤️ for dog lovers everywhere.</p>
      </footer>
    </div>
  );
};

export default App;
