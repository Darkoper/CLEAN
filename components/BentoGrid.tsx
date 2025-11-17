'use client';

import { Shield, Users, TrendingUp, AlertTriangle, Eye, Clock } from 'lucide-react';
import HateSpeechChart from './HateSpeechChart';
import ContentTypeChart from './ContentTypeChart';
import TrendChart from './TrendChart';

export default function BentoGrid() {
  return (
    <div className="w-full max-w-7xl mx-auto py-16 px-4">
      {/* Section Header */}
      <div className="text-center mb-12">
        <h2 className="font-serif-display text-5xl md:text-6xl text-white mb-4">
          Why Content Moderation Matters
        </h2>
        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
          Understanding the scale and impact of harmful content on social media platforms
        </p>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {/* Large Card - Hate Speech by Platform */}
        <div className="lg:col-span-2 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:border-purple-900 transition-colors">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-purple-900 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-purple-300" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Hate Speech by Platform</h3>
              <p className="text-sm text-gray-500">Percentage of reported content</p>
            </div>
          </div>
          <div className="h-64">
            <HateSpeechChart />
          </div>
        </div>

        {/* Stats Card 1 */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:border-purple-900 transition-colors">
          <div className="w-12 h-12 bg-purple-900 rounded-xl flex items-center justify-center mb-4">
            <Users className="w-6 h-6 text-purple-300" />
          </div>
          <h3 className="text-3xl font-bold text-white mb-2">2.3M+</h3>
          <p className="text-gray-400 text-sm mb-3">Daily Active Users Affected</p>
          <p className="text-xs text-gray-500">Users exposed to harmful content daily across all platforms</p>
        </div>

        {/* Stats Card 2 */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:border-purple-900 transition-colors">
          <div className="w-12 h-12 bg-purple-900 rounded-xl flex items-center justify-center mb-4">
            <AlertTriangle className="w-6 h-6 text-purple-300" />
          </div>
          <h3 className="text-3xl font-bold text-white mb-2">68%</h3>
          <p className="text-gray-400 text-sm mb-3">Manual Review Burnout</p>
          <p className="text-xs text-gray-500">Content moderators experiencing mental health issues</p>
        </div>

        {/* Content Type Distribution */}
        <div className="lg:col-span-2 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:border-purple-900 transition-colors">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-purple-900 rounded-lg flex items-center justify-center">
              <Eye className="w-5 h-5 text-purple-300" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Types of Harmful Content</h3>
              <p className="text-sm text-gray-500">Distribution of reported violations</p>
            </div>
          </div>
          <div className="h-64">
            <ContentTypeChart />
          </div>
        </div>

        {/* Stats Card 3 */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:border-purple-900 transition-colors">
          <div className="w-12 h-12 bg-purple-900 rounded-xl flex items-center justify-center mb-4">
            <Clock className="w-6 h-6 text-purple-300" />
          </div>
          <h3 className="text-3xl font-bold text-white mb-2">12 min</h3>
          <p className="text-gray-400 text-sm mb-3">Average Detection Time</p>
          <p className="text-xs text-gray-500">Traditional systems take 12+ minutes to flag harmful content</p>
        </div>

        {/* Trend Chart */}
        <div className="lg:col-span-3 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:border-purple-900 transition-colors">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-purple-900 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-purple-300" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Cyberbullying Reports Trend</h3>
              <p className="text-sm text-gray-500">Monthly increase in reported incidents (2024)</p>
            </div>
          </div>
          <div className="h-64">
            <TrendChart />
          </div>
        </div>

        {/* Why Report Card 1 */}
        <div className="bg-gradient-to-br from-purple-950 to-zinc-900 border border-purple-900 rounded-2xl p-6">
          <Shield className="w-8 h-8 text-purple-300 mb-4" />
          <h3 className="text-xl font-semibold text-white mb-3">Protect Vulnerable Users</h3>
          <p className="text-sm text-gray-400">
            Early reporting prevents escalation of harassment and protects mental health of young users who are 3x more likely to be targeted.
          </p>
        </div>

        {/* Why Report Card 2 */}
        <div className="bg-gradient-to-br from-purple-950 to-zinc-900 border border-purple-900 rounded-2xl p-6">
          <Users className="w-8 h-8 text-purple-300 mb-4" />
          <h3 className="text-xl font-semibold text-white mb-3">Build Safer Communities</h3>
          <p className="text-sm text-gray-400">
            Every report helps train better AI models and creates a safer digital environment for everyone in the community.
          </p>
        </div>

        {/* Why Report Card 3 */}
        <div className="bg-gradient-to-br from-purple-950 to-zinc-900 border border-purple-900 rounded-2xl p-6">
          <AlertTriangle className="w-8 h-8 text-purple-300 mb-4" />
          <h3 className="text-xl font-semibold text-white mb-3">Prevent Real-World Harm</h3>
          <p className="text-sm text-gray-400">
            42% of cyberbullying victims experience real-world consequences. Reporting can prevent serious harm and save lives.
          </p>
        </div>
      </div>
    </div>
  );
}
