'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md z-50 border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">📚</span>
            <span className="font-bold text-xl text-gray-900">TOEFL5000</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#features" className="text-gray-600 hover:text-primary transition">Features</a>
            <a href="#screenshots" className="text-gray-600 hover:text-primary transition">Screenshots</a>
            <a href="#privacy" className="text-gray-600 hover:text-primary transition">Privacy</a>
            <a 
              href="https://apps.apple.com" 
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-white px-5 py-2 rounded-full font-medium hover:bg-orange-600 transition"
            >
              Download
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-b from-orange-50 to-white">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-full text-sm font-medium mb-4">
                📱 iOS App Only
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Master <span className="text-primary">5000</span> TOEFL Words
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                The ultimate vocabulary builder for TOEFL preparation. Learn all essential 5000 words with smart flashcards, quizzes, and progress tracking.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <a 
                  href="https://apps.apple.com" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gray-900 text-white px-8 py-4 rounded-xl font-medium hover:bg-gray-800 transition flex items-center justify-center gap-2"
                >
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                  </svg>
                  Download on App Store
                </a>
                <a 
                  href="#features"
                  className="border-2 border-gray-200 text-gray-700 px-8 py-4 rounded-xl font-medium hover:border-primary hover:text-primary transition"
                >
                  Learn More
                </a>
              </div>
            </div>
            <div className="flex-1 flex justify-center">
              <div className="relative">
                <div className="w-72 h-[500px] bg-gradient-to-br from-primary to-orange-400 rounded-[3rem] p-3 shadow-2xl">
                  <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden">
                    <div className="bg-primary h-64 flex flex-col items-center justify-center text-white p-6">
                      <div className="text-7xl mb-4">📚</div>
                      <h2 className="text-2xl font-bold mb-2">TOEFL5000</h2>
                      <p className="text-white/80 text-sm text-center">Master 5000 Words</p>
                    </div>
                    <div className="p-4 space-y-3">
                      <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-xl">
                        <span className="text-2xl">🎯</span>
                        <div>
                          <p className="font-medium text-gray-900">Progress</p>
                          <p className="text-sm text-gray-500">1,234 / 5,000 words</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-green-50 rounded-xl">
                        <span className="text-2xl">✅</span>
                        <div>
                          <p className="font-medium text-gray-900">Mastered</p>
                          <p className="text-sm text-gray-500">432 words</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl">
                        <span className="text-2xl">📊</span>
                        <div>
                          <p className="font-medium text-gray-900">Streak</p>
                          <p className="text-sm text-gray-500">7 days</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold text-primary mb-2">5000</p>
              <p className="text-gray-400">Essential Words</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-white mb-2">100%</p>
              <p className="text-gray-400">Offline Support</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-white mb-2">Smart</p>
              <p className="text-gray-400">Spaced Repetition</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-white mb-2">Free</p>
              <p className="text-gray-400">To Download</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why TOEFL5000?</h2>
            <p className="text-xl text-gray-600">Everything you need to ace the TOEFL vocabulary section</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="p-8 bg-orange-50 rounded-2xl hover:shadow-lg transition">
              <div className="text-5xl mb-4">🎯</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Smart Flashcards</h3>
              <p className="text-gray-600">Adaptive flashcards that adjust to your learning pace and focus on words you need most.</p>
            </div>
            <div className="p-8 bg-blue-50 rounded-2xl hover:shadow-lg transition">
              <div className="text-5xl mb-4">🧠</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Spaced Repetition</h3>
              <p className="text-gray-600">Scientifically proven method to help you remember words for the long term.</p>
            </div>
            <div className="p-8 bg-green-50 rounded-2xl hover:shadow-lg transition">
              <div className="text-5xl mb-4">📊</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Progress Tracking</h3>
              <p className="text-gray-600">Detailed statistics show your learning progress and keep you motivated.</p>
            </div>
            <div className="p-8 bg-purple-50 rounded-2xl hover:shadow-lg transition">
              <div className="text-5xl mb-4">✍️</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Practice Quizzes</h3>
              <p className="text-gray-600">Test your knowledge with various quiz modes including fill-in-blank and matching.</p>
            </div>
            <div className="p-8 bg-yellow-50 rounded-2xl hover:shadow-lg transition">
              <div className="text-5xl mb-4">📱</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Offline Mode</h3>
              <p className="text-gray-600">Learn anywhere, anytime. No internet connection required after download.</p>
            </div>
            <div className="p-8 bg-pink-50 rounded-2xl hover:shadow-lg transition">
              <div className="text-5xl mb-4">🎮</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Gamification</h3>
              <p className="text-gray-600">Earn achievements, maintain streaks, and compete with friends on the leaderboard.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Screenshots Section */}
      <section id="screenshots" className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">App Screenshots</h2>
            <p className="text-xl text-gray-600">See how TOEFL5000 helps you learn</p>
          </div>
          <div className="flex justify-center gap-6 overflow-x-auto pb-4">
            {/* Screenshot Placeholder 1 */}
            <div className="flex-shrink-0 w-48 h-96 bg-white rounded-2xl shadow-lg p-2 border border-gray-200">
              <div className="w-full h-full bg-gradient-to-br from-primary to-orange-400 rounded-xl flex flex-col items-center justify-center text-white">
                <div className="text-6xl mb-4">📖</div>
                <p className="font-bold">Flashcard View</p>
              </div>
            </div>
            {/* Screenshot Placeholder 2 */}
            <div className="flex-shrink-0 w-48 h-96 bg-white rounded-2xl shadow-lg p-2 border border-gray-200">
              <div className="w-full h-full bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex flex-col items-center justify-center text-white">
                <div className="text-6xl mb-4">❓</div>
                <p className="font-bold">Quiz Mode</p>
              </div>
            </div>
            {/* Screenshot Placeholder 3 */}
            <div className="flex-shrink-0 w-48 h-96 bg-white rounded-2xl shadow-lg p-2 border border-gray-200">
              <div className="w-full h-full bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex flex-col items-center justify-center text-white">
                <div className="text-6xl mb-4">📈</div>
                <p className="font-bold">Progress Stats</p>
              </div>
            </div>
            {/* Screenshot Placeholder 4 */}
            <div className="flex-shrink-0 w-48 h-96 bg-white rounded-2xl shadow-lg p-2 border border-gray-200">
              <div className="w-full h-full bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex flex-col items-center justify-center text-white">
                <div className="text-6xl mb-4">🏆</div>
                <p className="font-bold">Achievements</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy Section */}
      <section id="privacy" className="py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Privacy Policy</h2>
            <p className="text-gray-600">Your privacy matters to us</p>
          </div>
          <div className="prose prose-gray max-w-none">
            <div className="bg-gray-50 p-8 rounded-2xl space-y-6 text-gray-700">
              <h3 className="text-xl font-bold text-gray-900">Data Collection</h3>
              <p>TOEFL5000 stores all your learning data locally on your device. We do not collect, transmit, or store any personal information on our servers.</p>
              
              <h3 className="text-xl font-bold text-gray-900">Third-Party Services</h3>
              <p>We may use third-party analytics services to improve the app. These services only collect anonymous usage data that cannot be used to identify you.</p>
              
              <h3 className="text-xl font-bold text-gray-900">Children's Privacy</h3>
              <p>This app is not intended for children under 13 years of age. We do not knowingly collect personal information from children.</p>
              
              <h3 className="text-xl font-bold text-gray-900">Updates</h3>
              <p>We may update this privacy policy from time to time. Any changes will be posted on this page.</p>
              
              <h3 className="text-xl font-bold text-gray-900">Contact</h3>
              <p>If you have any questions about this privacy policy, please contact us at:<br/>
              <a href="mailto:dev@gokujoumonoya.com" className="text-primary hover:underline">dev@gokujoumonoya.com</a></p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-primary to-orange-500">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to Master TOEFL Vocabulary?</h2>
          <p className="text-xl text-white/90 mb-8">Download now and start your journey to TOEFL success</p>
          <a 
            href="https://apps.apple.com" 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-primary px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition shadow-lg"
          >
            <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
            </svg>
            Download on App Store
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <span className="text-2xl">📚</span>
              <span className="font-bold text-xl text-white">TOEFL5000</span>
            </div>
            <div className="flex items-center gap-6 text-gray-400">
              <a href="#features" className="hover:text-white transition">Features</a>
              <a href="#screenshots" className="hover:text-white transition">Screenshots</a>
              <a href="#privacy" className="hover:text-white transition">Privacy</a>
            </div>
            <div className="text-gray-400 text-sm">
              © 2024 TOEFL5000. All rights reserved.
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
            A product by <span className="text-white">極上物屋 (Gokujoumonoya)</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
