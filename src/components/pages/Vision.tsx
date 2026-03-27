import { Globe, Target, Zap } from 'lucide-react';
import Layout from '../layouts/layout';
import SectionHeading from '../ui/SectionHeading';
import Card from '../ui/Card';

export default function Vision() {
  const visionPoints = [
    {
      icon: Globe,
      title: 'Global Reach',
      description: 'To become the most trusted marketing partner for businesses worldwide seeking genuine growth.',
    },
    {
      icon: Target,
      title: 'Precision Marketing',
      description: 'Every campaign laser-focused on measurable outcomes that directly impact your revenue.',
    },
    {
      icon: Zap,
      title: 'Innovation Hub',
      description: 'Leading the industry in adopting new technologies and methodologies for superior results.',
    },
  ];

  return (
    <Layout>
      <div className="pt-20">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-white via-orange-50 to-teal-50 relative overflow-hidden">
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-0 left-0 w-96 h-96 bg-teal-200 rounded-full blur-3xl"></div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="scroll-reveal">
              <SectionHeading
                title="Our Vision"
                subtitle="The future we're building for our clients and the industry"
              />
            </div>
          </div>
        </section>

        {/* Main Vision */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="scroll-reveal relative" style={{ animationDelay: '0.1s' }}>
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-teal-400 rounded-3xl blur-2xl opacity-20"></div>
                  <div className="relative bg-gradient-to-br from-orange-500 to-teal-500 rounded-3xl p-12 text-white">
                    <h3 className="text-3xl font-bold mb-6">The Marketing Jalebi Vision</h3>
                    <p className="text-lg text-orange-50 leading-relaxed">
                      We envision a world where marketing is understood as a science, not an art form. Where data guides every decision, creativity amplifies every message, and results speak louder than promises.
                    </p>
                  </div>
                </div>
              </div>
              <div className="scroll-reveal" style={{ animationDelay: '0.2s' }}>
                <h2 className="text-4xl font-bold text-gray-900 mb-6">What We're Building</h2>
                <div className="space-y-4 text-gray-700 text-lg leading-relaxed">
                  <p>
                    We're building more than just an agency—we're building a movement. A movement away from vanity metrics and toward genuine, measurable business growth.
                  </p>
                  <p>
                    Our vision is to partner with ambitious businesses and help them achieve unprecedented growth through smart, results-driven marketing strategies that are customized to their unique needs.
                  </p>
                  <p>
                    We want to be known as the agency that doesn't just promise results—we deliver them, consistently and transparently.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Vision Pillars */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="scroll-reveal mb-16">
              <SectionHeading
                title="Our Vision Pillars"
                subtitle="The cornerstones of everything we do"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {visionPoints.map((point, index) => {
                const Icon = point.icon;
                return (
                  <Card
                    key={index}
                    className="scroll-reveal flex flex-col"
                    hover={false}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="w-14 h-14 bg-gradient-to-br from-orange-100 to-teal-100 rounded-2xl flex items-center justify-center mb-4">
                      <Icon className="w-7 h-7 text-orange-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{point.title}</h3>
                    <p className="text-gray-600">{point.description}</p>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Long-term Goals */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="scroll-reveal mb-16">
              <SectionHeading
                title="Where We're Headed"
                subtitle="Our roadmap for the next 5 years"
              />
            </div>
            <div className="space-y-6">
              <div className="scroll-reveal bg-gradient-to-r from-orange-50 to-teal-50 rounded-2xl p-8 border-l-4 border-orange-500" style={{ animationDelay: '0.1s' }}>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Expand Our Global Presence</h3>
                <p className="text-gray-700">
                  We aim to work with businesses across continents, bringing our results-driven approach to markets worldwide.
                </p>
              </div>
              <div className="scroll-reveal bg-gradient-to-r from-teal-50 to-orange-50 rounded-2xl p-8 border-l-4 border-teal-500" style={{ animationDelay: '0.15s' }}>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Pioneer AI-Driven Marketing</h3>
                <p className="text-gray-700">
                  Leverage artificial intelligence to deliver even more personalized, efficient, and effective marketing solutions.
                </p>
              </div>
              <div className="scroll-reveal bg-gradient-to-r from-orange-50 to-teal-50 rounded-2xl p-8 border-l-4 border-orange-500" style={{ animationDelay: '0.2s' }}>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Build Industry Standards</h3>
                <p className="text-gray-700">
                  Help establish new benchmarks for marketing excellence and accountability in the industry.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
