'use client';

import { useState } from 'react';
import UploadSection from '@/components/UploadSection';
import AnalysisView from '@/components/AnalysisView';
import ResultView from '@/components/ResultView';
import BentoGrid from '@/components/BentoGrid';

export type RiskLevel = 'high' | 'medium' | 'low';

export interface AnalysisResult {
  riskLevel: RiskLevel;
  confidence: number;
  detectedIssues: string[];
  audioAnalysis: {
    tone: string;
    emotion: string;
    authenticity: string;
  };
  textAnalysis: {
    offensiveWords: string[];
    context: string;
  };
  timestamp: string;
  explanation: string;
}

export default function Home() {
  const [currentStep, setCurrentStep] = useState<'upload' | 'analyzing' | 'result'>('upload');
  const [uploadedVideo, setUploadedVideo] = useState<File | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);

  const handleVideoUpload = (file: File) => {
    setUploadedVideo(file);
    setCurrentStep('analyzing');
    
    // Simulate analysis process
    setTimeout(() => {
      // Mock analysis result
      const mockResult: AnalysisResult = {
        riskLevel: Math.random() > 0.7 ? 'high' : Math.random() > 0.4 ? 'medium' : 'low',
        confidence: 85 + Math.random() * 10,
        detectedIssues: [
          'Aggressive tone detected',
          'Potential offensive language',
          'Sarcastic undertones'
        ],
        audioAnalysis: {
          tone: 'Aggressive/Hostile',
          emotion: 'Anger detected (72%)',
          authenticity: 'Natural speech (98% confidence)'
        },
        textAnalysis: {
          offensiveWords: ['example1', 'example2'],
          context: 'Derogatory language targeting specific group'
        },
        timestamp: new Date().toISOString(),
        explanation: 'Content flagged due to combination of aggressive tone, hostile language patterns, and context suggesting targeted harassment.'
      };
      
      setAnalysisResult(mockResult);
      setCurrentStep('result');
    }, 5000);
  };

  const handleReset = () => {
    setCurrentStep('upload');
    setUploadedVideo(null);
    setAnalysisResult(null);
  };

  return (
    <main className="min-h-screen bg-black">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-serif-display text-4xl font-bold text-white">CLEAN</h1>
              <p className="text-sm text-gray-400 mt-1">Cyberbullying Language Evaluation AI Network</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-xs text-gray-500">Status</div>
                <div className="text-sm text-purple-400 flex items-center gap-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
                  Active
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {currentStep === 'upload' && (
          <UploadSection onUpload={handleVideoUpload} />
        )}
        
        {currentStep === 'analyzing' && (
          <AnalysisView videoFile={uploadedVideo} />
        )}
        
        {currentStep === 'result' && analysisResult && (
          <ResultView result={analysisResult} onReset={handleReset} />
        )}
      </div>

      {/* Stats and Info Section */}
      {currentStep === 'upload' && (
        <BentoGrid />
      )}

      {/* Footer */}
      <footer className="border-t border-zinc-800 bg-black mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-sm text-gray-500">
            CLEAN - JIMS Engineering Management Technical Campus, Greater Noida
          </p>
        </div>
      </footer>
    </main>
  );
}
