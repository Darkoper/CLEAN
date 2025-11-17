'use client';

import { AnalysisResult } from '@/app/page';
import { 
  AlertCircle, 
  CheckCircle, 
  AlertTriangle, 
  Shield, 
  Volume2, 
  FileText,
  TrendingUp,
  RotateCcw,
  MessageSquare
} from 'lucide-react';

interface ResultViewProps {
  result: AnalysisResult;
  onReset: () => void;
}

export default function ResultView({ result, onReset }: ResultViewProps) {
  const getRiskColor = (level: string) => {
    switch (level) {
      case 'high':
        return {
          bg: 'bg-red-950',
          border: 'border-red-800',
          text: 'text-red-400',
          badge: 'bg-red-700'
        };
      case 'medium':
        return {
          bg: 'bg-yellow-950',
          border: 'border-yellow-800',
          text: 'text-yellow-400',
          badge: 'bg-yellow-700'
        };
      case 'low':
        return {
          bg: 'bg-green-950',
          border: 'border-green-800',
          text: 'text-green-400',
          badge: 'bg-green-700'
        };
      default:
        return {
          bg: 'bg-gray-500/10',
          border: 'border-gray-500',
          text: 'text-gray-400',
          badge: 'bg-gray-500'
        };
    }
  };

  const colors = getRiskColor(result.riskLevel);
  
  const getRiskIcon = () => {
    switch (result.riskLevel) {
      case 'high':
        return <AlertCircle className="w-12 h-12" />;
      case 'medium':
        return <AlertTriangle className="w-12 h-12" />;
      case 'low':
        return <CheckCircle className="w-12 h-12" />;
    }
  };

  const getActionMessage = () => {
    switch (result.riskLevel) {
      case 'high':
        return {
          title: 'Content Removed',
          message: 'This content has been immediately removed from the platform due to high-risk violations.',
          action: 'A human moderator will review this decision within 24 hours.'
        };
      case 'medium':
        return {
          title: 'Under Review',
          message: 'This content is temporarily hidden and sent to human moderators for detailed review.',
          action: 'You will be notified of the final decision within 48 hours.'
        };
      case 'low':
        return {
          title: 'Content Approved',
          message: 'This content meets community guidelines and will remain published.',
          action: 'The content will be monitored for any future issues.'
        };
    }
  };

  const actionInfo = getActionMessage();

  return (
    <div className="max-w-6xl mx-auto">
      {/* Risk Level Banner */}
      <div className={`${colors.bg} border-2 ${colors.border} rounded-2xl p-8 mb-8`}>
        <div className="flex items-start gap-6">
          <div className={`${colors.text}`}>
            {getRiskIcon()}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h2 className="font-serif-display text-4xl font-normal text-white">
                {actionInfo.title}
              </h2>
              <span className={`px-4 py-1 ${colors.badge} text-white text-sm font-semibold rounded-full uppercase`}>
                {result.riskLevel} Risk
              </span>
            </div>
            <p className="text-lg text-gray-300 mb-2">{actionInfo.message}</p>
            <p className="text-sm text-gray-400">{actionInfo.action}</p>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-400 mb-1">Confidence</div>
            <div className="text-3xl font-bold text-white">{result.confidence.toFixed(1)}%</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Audio Analysis */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-purple-900 rounded-lg flex items-center justify-center">
              <Volume2 className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white">Audio Analysis</h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <div className="text-sm text-gray-400 mb-1">Tone Detection</div>
              <div className="text-lg font-semibold text-white">{result.audioAnalysis.tone}</div>
            </div>
            <div>
              <div className="text-sm text-gray-400 mb-1">Emotion Recognition</div>
              <div className="text-lg font-semibold text-white">{result.audioAnalysis.emotion}</div>
            </div>
            <div>
              <div className="text-sm text-gray-400 mb-1">Authenticity Check</div>
              <div className="text-lg font-semibold text-white">{result.audioAnalysis.authenticity}</div>
            </div>
          </div>

          {/* Audio Waveform Visualization */}
          <div className="mt-6 h-24 bg-zinc-950 rounded-lg flex items-center justify-center gap-1 px-4">
            {Array.from({ length: 50 }).map((_, i) => (
              <div
                key={i}
                className="flex-1 bg-purple-700 rounded-full transition-all"
                style={{
                  height: `${Math.random() * 70 + 30}%`,
                  opacity: 0.8
                }}
              ></div>
            ))}
          </div>
        </div>

        {/* Text Analysis */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-purple-900 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white">Text Analysis</h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <div className="text-sm text-gray-400 mb-2">Context Analysis</div>
              <div className="text-sm text-white bg-zinc-950 rounded-lg p-3">
                {result.textAnalysis.context}
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-400 mb-2">Flagged Patterns</div>
              <div className="flex flex-wrap gap-2">
                {result.textAnalysis.offensiveWords.map((word, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-red-950 text-red-400 rounded-full text-sm border border-red-800"
                  >
                    {word}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Detected Issues */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 mb-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-purple-900 rounded-lg flex items-center justify-center">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-xl font-bold text-white">Detected Issues</h3>
        </div>
        
        <div className="space-y-3">
          {result.detectedIssues.map((issue, idx) => (
            <div key={idx} className="flex items-start gap-3 bg-zinc-950 rounded-lg p-4">
              <AlertCircle className="w-5 h-5 text-purple-400 mt-0.5" />
              <span className="text-white">{issue}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Explanation */}
      <div className="bg-purple-950 border border-purple-900 rounded-xl p-6 mb-8">
        <div className="flex items-start gap-3 mb-4">
          <Shield className="w-6 h-6 text-purple-400 mt-1" />
          <div>
            <h3 className="text-lg font-bold text-white mb-2">Why was this flagged?</h3>
            <p className="text-gray-300 leading-relaxed">{result.explanation}</p>
          </div>
        </div>
        <div className="text-xs text-gray-400 mt-4">
          Analysis completed at: {new Date(result.timestamp).toLocaleString()}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-4 justify-center">
        <button
          onClick={onReset}
          className="flex items-center gap-2 px-8 py-3 bg-purple-800 text-white rounded-lg font-semibold hover:bg-purple-700 transition-all transform hover:scale-105"
        >
          <RotateCcw className="w-5 h-5" />
          Analyze Another Reel
        </button>
        
        {result.riskLevel !== 'low' && (
          <button className="flex items-center gap-2 px-8 py-3 bg-zinc-800 border border-zinc-700 text-white rounded-lg font-semibold hover:bg-zinc-700 transition-all">
            <MessageSquare className="w-5 h-5" />
            Submit Appeal
          </button>
        )}
      </div>

      {/* Transparency Note */}
      <div className="mt-8 bg-purple-950 border border-purple-900 rounded-xl p-6 text-center">
        <p className="text-sm text-purple-300">
          <strong>Full Transparency:</strong> All moderation decisions are logged and available for review. 
          You have the right to appeal any decision within 7 days.
        </p>
      </div>
    </div>
  );
}
