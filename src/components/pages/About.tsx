import { Lightbulb, Users, Zap } from 'lucide-react';
import Layout from '../layouts/layout';
import SectionHeading from '../ui/SectionHeading';
import Card from '../ui/Card';

export default function About() {
  const values = [
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'We continuously explore new strategies and technologies to keep your marketing ahead of the curve.',
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Your success is our success. We work closely with your team to align on goals and expectations.',
    },
    {
      icon: Zap,
      title: 'Excellence',
      description: 'We never settle for mediocre results. Every campaign is executed with precision and dedication.',
    },
  ];

  return (
    <Layout>
      <div className="pt-20">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-white via-orange-50 to-teal-50 relative overflow-hidden">
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-0 right-0 w-96 h-96 bg-orange-200 rounded-full blur-3xl"></div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="scroll-reveal">
              <SectionHeading
                title="About Marketing Jalebi"
                subtitle="We're not just another marketing agency. We're your growth partner."
              />
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="scroll-reveal">
                <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
                <div className="space-y-4 text-gray-700 text-lg leading-relaxed">
                  <p>
                    Marketing Jalebi was born from a simple observation: most marketing agencies focus on vanity metrics and endless social media posts without actually moving the needle for their clients.
                  </p>
                  <p>
                    We decided to do things differently. We built our agency on the principle that marketing should be results-driven—focused on generating real sales and leads, not just likes and shares.
                  </p>
                  <p>
                    Today, we work with businesses across industries, combining data-driven strategies with creative excellence to deliver measurable growth that impacts your bottom line.
                  </p>
                </div>
              </div>
              <div className="scroll-reveal relative" style={{ animationDelay: '0.2s' }}>
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-teal-400 rounded-3xl blur-2xl opacity-20"></div>
                  <div className="relative bg-gradient-to-br from-orange-100 to-teal-100 rounded-3xl p-12 h-96 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-6xl font-bold bg-gradient-to-r from-orange-600 to-teal-600 bg-clip-text text-transparent mb-4">
                        100%
                      </div>
                      <p className="text-gray-700 font-semibold">
                        Focused on Your Success
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="scroll-reveal mb-16">
              <SectionHeading
                title="Our Core Values"
                subtitle="These principles guide everything we do"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <Card
                    key={index}
                    className="scroll-reveal flex flex-col"
                    hover={false}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-teal-500 rounded-2xl flex items-center justify-center mb-4">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{value.title}</h3>
                    <p className="text-gray-600">{value.description}</p>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Team Philosophy */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-r from-orange-50 to-teal-50 rounded-3xl p-12">
              <div className="scroll-reveal">
                <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Philosophy</h2>
                <p className="text-xl text-gray-700 leading-relaxed max-w-3xl">
                  We believe marketing is an investment, not an expense. Every strategy we create, every campaign we launch, and every decision we make is driven by one question: <span className="font-bold text-orange-600">"Will this generate measurable growth for our client?"</span>
                </p>
                <p className="text-xl text-gray-700 leading-relaxed max-w-3xl mt-6">
                  We don't believe in one-size-fits-all solutions. Your business is unique, and your marketing should be too. We invest time to understand your industry, your competitors, and your ideal customers before crafting a tailored strategy that works specifically for you.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
