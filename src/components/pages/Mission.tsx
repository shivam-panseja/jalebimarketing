import { TrendingUp, Users, Zap } from 'lucide-react';
import Layout from '../layouts/layout';
import SectionHeading from '../ui/SectionHeading';
import Card from '../ui/Card';

export default function Mission() {
  const missionPoints = [
    {
      icon: TrendingUp,
      title: 'Drive Real Growth',
      description: 'Every strategy is laser-focused on generating measurable sales and leads that impact your bottom line.',
    },
    {
      icon: Users,
      title: 'Build Partnerships',
      description: 'We work as an extension of your team, deeply invested in your long-term success and growth.',
    },
    {
      icon: Zap,
      title: 'Deliver Excellence',
      description: 'We set high standards and exceed them with every campaign, every report, and every interaction.',
    },
  ];

  const principles = [
    'No vanity metrics—only real, measurable results',
    'Transparent reporting with clear ROI tracking',
    'Data-driven decisions at every step',
    'Creative excellence paired with strategic thinking',
    'Continuous optimization and improvement',
    'Your success is our success',
  ];

  return (
    <Layout>
      <div className="pt-20">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-white via-orange-50 to-teal-50 relative overflow-hidden">
          <div className="absolute inset-0 opacity-30">
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-200 rounded-full blur-3xl"></div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="scroll-reveal">
              <SectionHeading
                title="Our Mission"
                subtitle="Why we do what we do, every single day"
              />
            </div>
          </div>
        </section>

        {/* Main Mission */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="scroll-reveal max-w-4xl mx-auto text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Our Mission
              </h2>
              <p className="text-2xl text-gray-700 leading-relaxed">
                To empower businesses with results-driven marketing strategies that generate real sales and leads, helping them grow faster and smarter than ever before.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
              {missionPoints.map((point, index) => {
                const Icon = point.icon;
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
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{point.title}</h3>
                    <p className="text-gray-600">{point.description}</p>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Our Commitment */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="scroll-reveal mb-16">
              <SectionHeading
                title="Our Commitment to You"
                subtitle="The principles that guide our work"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {principles.map((principle, index) => (
                <div
                  key={index}
                  className="scroll-reveal bg-white rounded-2xl p-6 shadow-soft flex items-start gap-4"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="w-6 h-6 bg-gradient-to-r from-orange-500 to-teal-500 rounded-full flex-shrink-0 mt-1"></div>
                  <p className="text-gray-700 font-medium">{principle}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why This Matters */}
        <section className="py-20 bg-gradient-to-r from-orange-50 to-teal-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="scroll-reveal">
              <h2 className="text-4xl font-bold text-gray-900 mb-6 text-center">
                Why This Matters
              </h2>
              <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
                <p>
                  Too many businesses waste money on marketing that looks good in reports but doesn't move the needle. Vanity metrics like impressions and clicks feel good, but they don't pay your employees or fund your next product launch.
                </p>
                <p>
                  We created Marketing Jalebi because we believe your marketing investment should directly impact your business growth. It's that simple. We're here to make sure every peso you spend on marketing generates real, measurable returns.
                </p>
                <p>
                  When you work with us, you're not just getting an agency—you're getting a partner who is genuinely invested in your success and committed to delivering results that matter.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
