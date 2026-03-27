import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import Layout from '../layouts/layout';
import SectionHeading from '../ui/SectionHeading';
import Button from '../ui/button';

export default function Package() {
  const packages = [
    {
      name: 'Basic',
      price: '₹25,000',
      period: '/month',
      description: 'Perfect for small businesses getting started',
      highlight: false,
      features: [
        'Social Media Management (2 platforms)',
        'Content Creation (4 posts/week)',
        'Basic Analytics & Reporting',
        'Email Support',
        'Monthly Strategy Call',
      ],
      cta: 'Get Started',
    },
    {
      name: 'Medium',
      price: '₹50,000',
      period: '/month',
      description: 'Our most popular choice for growing businesses',
      highlight: true,
      features: [
        'Social Media Management (4 platforms)',
        'Content Creation (2 posts/day)',
        'PPC Campaign Management',
        'Lead Generation Strategy',
        'Bi-weekly Strategy Calls',
        'Advanced Analytics & Reporting',
        'Email + Chat Support',
        'Competitor Analysis',
      ],
      cta: 'Get Started',
    },
    {
      name: 'Advanced',
      price: '₹1,00,000',
      period: '/month',
      description: 'Complete marketing transformation',
      highlight: false,
      features: [
        'Dedicated Account Manager',
        'All Medium Package Features',
        'Full Marketing Audit & Strategy',
        'Content Marketing (Blog + Video)',
        'Conversion Rate Optimization',
        'Custom Integrations',
        'Weekly Strategy Calls',
        'Priority Support 24/5',
        'A/B Testing & Optimization',
        'Custom Reporting Dashboard',
      ],
      cta: 'Get Started',
    },
  ];

  return (
    <Layout>
      <div className="pt-20">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-white via-orange-50 to-teal-50 relative overflow-hidden">
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-0 left-0 w-96 h-96 bg-teal-200 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-200 rounded-full blur-3xl"></div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="scroll-reveal">
              <SectionHeading
                title="Our Packages"
                subtitle="Flexible pricing designed for businesses of all sizes"
              />
            </div>
            <div className="mt-8 text-center scroll-reveal" style={{ animationDelay: '0.1s' }}>
              <p className="text-gray-700 text-lg max-w-2xl mx-auto">
                Choose the plan that fits your business needs. All plans include our commitment to measurable results and transparent reporting.
              </p>
            </div>
          </div>
        </section>

        {/* Packages Grid */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
              {packages.map((pkg, index) => (
                <div
                  key={pkg.name}
                  className="scroll-reveal relative"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div
                    className={`h-full rounded-3xl transition-all duration-300 ${
                      pkg.highlight
                        ? 'bg-gradient-to-br from-orange-50 to-teal-50 border-2 border-orange-500 shadow-soft-lg scale-105 md:scale-110 md:z-10'
                        : 'bg-white border-2 border-gray-200 hover:border-orange-300 shadow-soft hover:shadow-soft-lg'
                    }`}
                  >
                    {pkg.highlight && (
                      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-orange-600 to-teal-600 text-white rounded-full text-sm font-bold">
                        Most Popular
                      </div>
                    )}

                    <div className="p-8 flex flex-col h-full">
                      <div className="mb-6">
                        <h3 className="text-3xl font-bold text-gray-900 mb-2">
                          {pkg.name}
                        </h3>
                        <p className="text-gray-600 text-sm">{pkg.description}</p>
                      </div>

                      <div className="mb-8">
                        <div className="text-5xl font-bold text-orange-600 mb-1">
                          {pkg.price}
                        </div>
                        <div className="text-gray-600">{pkg.period}</div>
                      </div>

                      <ul className="space-y-4 mb-8 flex-grow">
                        {pkg.features.map((feature, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <Check className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                            <span className="text-gray-700">{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <Link to="/contact">
                        <Button
                          variant={pkg.highlight ? 'primary' : 'outline'}
                          className="w-full"
                        >
                          {pkg.cta}
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="scroll-reveal mb-16">
              <SectionHeading title="Frequently Asked Questions" />
            </div>

            <div className="space-y-4">
              {[
                {
                  question: 'Can I switch packages anytime?',
                  answer: 'Yes! You can upgrade or downgrade your package at any time. Changes take effect in your next billing cycle.',
                },
                {
                  question: 'Do you offer custom packages?',
                  answer: 'Absolutely. If none of our standard packages fit your specific needs, contact us to discuss a custom solution tailored to your business.',
                },
                {
                  question: "What if I'm not satisfied with the results?",
                  answer: "We're confident in our work. If you're not seeing results within 30 days, we'll work with you to adjust the strategy at no additional cost.",
                },
                {
                  question: 'Do you offer discounts for long-term contracts?',
                  answer: 'Yes! We offer 10-15% discounts for 6-month or annual commitments. Contact us for details.',
                },
              ].map((faq, index) => (
                <div
                  key={index}
                  className="scroll-reveal bg-white rounded-2xl p-6 border-2 border-gray-200 hover:border-orange-300 transition-all duration-300"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center">
                    <span className="w-6 h-6 bg-orange-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
                      {index + 1}
                    </span>
                    {faq.question}
                  </h3>
                  <p className="text-gray-600 ml-9">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-orange-600 to-teal-600">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="scroll-reveal">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Still Not Sure Which Package Is Right?
              </h2>
              <p className="text-xl text-orange-50 mb-8 max-w-2xl mx-auto">
                Let's schedule a free consultation to discuss your business goals and find the perfect plan.
              </p>
              <Link to="/contact">
                <Button size="lg" className="bg-white text-orange-600 hover:bg-orange-50">
                  Schedule Free Consultation
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
