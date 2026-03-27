import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Target, TrendingUp, BarChart3, Sparkles, CheckCircle } from 'lucide-react';
import Layout from '../layouts/layout';
import Button from '../ui/button';
import Card from '../ui/Card';
import SectionHeading from '../ui/SectionHeading';

export default function Home() {
  const services = [
    {
      icon: Target,
      title: 'Lead Generation',
      description: 'Strategic campaigns designed to attract and convert high-quality leads that drive real business growth.',
    },
    {
      icon: TrendingUp,
      title: 'Sales Strategy',
      description: 'Data-driven approaches to maximize conversions and increase revenue through targeted marketing.',
    },
    {
      icon: BarChart3,
      title: 'Performance Marketing',
      description: 'Results-oriented campaigns where you only pay for measurable outcomes and conversions.',
    },
    {
      icon: Sparkles,
      title: 'Creative Services',
      description: 'Eye-catching designs, compelling copy, and engaging content that resonates with your audience.',
    },
  ];

  const whyChooseUs = [
    'Results-driven approach focused on sales and lead generation',
    'No vanity metrics - only real, measurable growth',
    'Transparent reporting and clear ROI tracking',
    'Dedicated team of marketing experts',
    'Customized strategies for your unique business',
    'Proven track record of success across industries',
  ];

  const processSteps = [
    {
      number: 1,
      title: 'Strategy',
      description: 'We analyze your business, market, and competitors to create a tailored marketing roadmap.',
      icon: Target,
    },
    {
      number: 2,
      title: 'Execution',
      description: 'Our expert team implements campaigns with precision, optimizing every touchpoint for conversions.',
      icon: Zap,
    },
    {
      number: 3,
      title: 'Growth',
      description: 'We continuously monitor, test, and refine to ensure your business keeps growing exponentially.',
      icon: TrendingUp,
    },
  ];

  return (
    <Layout>
      <div className="relative overflow-hidden">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center pt-20 bg-gradient-to-br from-white via-orange-50 to-teal-50">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-orange-200 to-transparent rounded-full blur-3xl opacity-30 animate-float"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-teal-200 to-transparent rounded-full blur-3xl opacity-30 animate-float" style={{ animationDelay: '1s' }}></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="scroll-reveal">
                <div className="inline-block mb-6 px-4 py-2 bg-orange-100 rounded-full">
                  <span className="text-orange-600 font-semibold text-sm">Welcome to Marketing Jalebi</span>
                </div>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
                  Generate Sales &amp; Leads That Actually{' '}
                  <span className="bg-gradient-to-r from-orange-600 to-teal-600 bg-clip-text text-transparent">
                    Convert
                  </span>
                </h1>
                <p className="text-xl text-gray-700 mb-8 leading-relaxed max-w-lg">
                  We don't do random social media posting. We create results-driven marketing strategies that turn prospects into paying customers.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to="/contact">
                    <Button size="lg" className="w-full sm:w-auto">
                      Start Your Journey <ArrowRight className="w-5 h-5 ml-2 inline" />
                    </Button>
                  </Link>
                  <Link to="/packages">
                    <Button variant="outline" size="lg" className="w-full sm:w-auto">
                      View Our Packages
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="scroll-reveal relative" style={{ animationDelay: '0.2s' }}>
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-teal-400 rounded-3xl blur-2xl opacity-40"></div>
                  <div className="relative bg-gradient-to-br from-orange-500 to-teal-500 rounded-3xl p-8 text-white">
                    <div className="space-y-4">
                      <div className="text-sm font-semibold opacity-90">Our Approach</div>
                      <h3 className="text-3xl font-bold">Results-Driven</h3>
                      <p className="text-orange-50">Every campaign is designed to drive measurable business growth and real ROI.</p>
                      <div className="pt-4 border-t border-orange-300 space-y-2">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-5 h-5" />
                          <span>Transparent Reporting</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-5 h-5" />
                          <span>Custom Strategies</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-5 h-5" />
                          <span>Proven Results</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-16">
              <SectionHeading
                title="Our Services"
                subtitle="Comprehensive marketing solutions designed to generate leads and drive sales"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <Card
                    key={index}
                    className="scroll-reveal flex flex-col"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-100 to-teal-100 rounded-2xl flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-orange-600" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                    <p className="text-gray-600 flex-grow">{service.description}</p>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-20 bg-gradient-to-r from-orange-50 to-teal-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="scroll-reveal">
                <SectionHeading
                  title="Why Choose Marketing Jalebi?"
                  centered={false}
                />
                <ul className="space-y-4">
                  {whyChooseUs.map((item, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 scroll-reveal"
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      <CheckCircle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="scroll-reveal relative" style={{ animationDelay: '0.2s' }}>
                <div className="bg-white rounded-3xl p-8 shadow-soft-lg">
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center">
                        <TrendingUp className="w-8 h-8 text-orange-600" />
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-gray-900">500%</div>
                        <div className="text-gray-600">Average ROI Increase</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-teal-100 rounded-2xl flex items-center justify-center">
                        <Target className="w-8 h-8 text-teal-600" />
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-gray-900">50+</div>
                        <div className="text-gray-600">Successful Campaigns</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center">
                        <Sparkles className="w-8 h-8 text-orange-600" />
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-gray-900">99%</div>
                        <div className="text-gray-600">Client Satisfaction</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3-Step Process Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-16">
              <SectionHeading
                title="Our 3-Step Process"
                subtitle="A proven framework for turning your vision into measurable growth"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {processSteps.map((step, index) => {
                return (
                  <div
                    key={index}
                    className="scroll-reveal relative"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="relative">
                      {index < processSteps.length - 1 && (
                        <div className="hidden md:block absolute top-24 left-[60%] w-[calc(100%-60px)] h-1 bg-gradient-to-r from-orange-500 to-teal-500"></div>
                      )}
                      <div className="bg-gradient-to-br from-orange-50 to-teal-50 rounded-2xl p-8 relative z-10">
                        <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-teal-500 rounded-full flex items-center justify-center mb-6 text-white font-bold text-2xl">
                          {step.number}
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-3">{step.title}</h3>
                        <p className="text-gray-700">{step.description}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-orange-600 to-teal-600 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          </div>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Transform Your Marketing?
            </h2>
            <p className="text-xl text-orange-50 mb-8 max-w-2xl mx-auto">
              Join hundreds of businesses generating real sales and leads with Marketing Jalebi.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <button className="px-8 py-4 bg-white text-orange-600 rounded-full font-bold text-lg hover:bg-orange-50 transition-all duration-300 hover:scale-105 w-full sm:w-auto">
                  Get Started Now
                </button>
              </Link>
              <Link to="/packages">
                <button className="px-8 py-4 border-2 border-white text-white rounded-full font-bold text-lg hover:bg-white hover:bg-opacity-10 transition-all duration-300 w-full sm:w-auto">
                  View Packages
                </button>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
