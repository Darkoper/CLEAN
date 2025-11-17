'use client';

import { useEffect, useState } from 'react';
import { Loader2, AudioLines, FileText, Brain, Shield } from 'lucide-react';

interface AnalysisViewProps {
  videoFile: File | null;
}

export default function AnalysisView({ videoFile }: AnalysisViewProps) {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      id: 1,
      name: 'Audio Extraction',
      description: 'Separating audio from video stream',
      icon: AudioLines,
      duration: 1000
    },
    {
      id: 2,
      name: 'Speech-to-Text',
      description: 'Converting speech to analyzable text',
      icon: FileText,
      duration: 1500
    },
    {
      id: 3,
      name: 'Tone Analysis',
      description: 'Analyzing voice patterns and emotions',
      icon: Brain,
      duration: 1500
    },
    {
      id: 4,
      name: 'Risk Assessment',
      description: 'Calculating final risk score',
      icon: Shield,
      duration: 1000
    }
  ];

  useEffect(() => {
    let totalTime = 0;
    steps.forEach((step, index) => {
      setTimeout(() => {
        setCurrentStep(index);
      }, totalTime);
      totalTime += step.duration;
    });

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-purple-900 rounded-full mb-6">
          <Loader2 className="w-10 h-10 text-purple-300 animate-spin" />
        </div>
        <h2 className="font-serif-display text-5xl md:text-6xl font-normal text-white mb-4">
          Analyzing Content
        </h2>
        <p className="text-lg text-gray-300">
          {videoFile?.name}
        </p>
      </div>

      {/* Progress Bar */}
      <div className="mb-12">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-500">Progress</span>
          <span className="text-sm font-semibold text-purple-400">{progress}%</span>
        </div>
        <div className="w-full h-3 bg-zinc-900 rounded-full overflow-hidden">
          <div
            className="h-full bg-purple-700 transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {/* Analysis Steps */}
      <div className="space-y-4">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isActive = index === currentStep;
          const isCompleted = index < currentStep;

          return (
            <div
              key={step.id}
              className={`bg-zinc-900 border rounded-xl p-6 transition-all duration-500 ${
                isActive
                  ? 'border-purple-700 bg-purple-950'
                  : isCompleted
                  ? 'border-green-800 bg-green-950'
                  : 'border-zinc-800'
              }`}
            >
              <div className="flex items-center gap-4">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                    isActive
                      ? 'bg-purple-800'
                      : isCompleted
                      ? 'bg-green-800'
                      : 'bg-zinc-800'
                  }`}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-white mb-1">
                    {step.name}
                  </h3>
                  <p className="text-sm text-gray-400">{step.description}</p>
                </div>
                {isActive && (
                  <Loader2 className="w-6 h-6 text-purple-400 animate-spin" />
                )}
                {isCompleted && (
                  <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
                    <svg
                      className="w-4 h-4 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Info Box */}
      <div className="mt-8 bg-purple-950 border border-purple-900 rounded-xl p-6">
        <p className="text-sm text-purple-300 text-center">
          <strong>Transparent AI:</strong> All analysis steps are logged and can be reviewed for appeal purposes
        </p>
      </div>
    </div>
  );
}
