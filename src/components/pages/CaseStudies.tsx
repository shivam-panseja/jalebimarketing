import { BarChart3, TrendingUp, Target } from 'lucide-react';
import Layout from '../layouts/layout';
import SectionHeading from '../ui/SectionHeading';
import Card from '../ui/Card';
import Button from '../ui/button';

export default function CaseStudies() {
  const caseStudies = [
    {
      id: 1,
      title: 'E-Commerce Boom',
      industry: 'E-Commerce',
      result: '300% increase in sales',
      description: 'Transformed a struggling online store into a revenue-generating machine.',
      icon: TrendingUp,
      stats: ['300%', 'Sales Increase'],
      status: 'coming-soon',
    },
    {
      id: 2,
      title: 'SaaS Growth Hacking',
      industry: 'Software',
      result: '250+ qualified leads',
      description: 'Helped a B2B SaaS company exceed their quarterly lead goals.',
      icon: Target,
      stats: ['250+', 'Qualified Leads'],
      status: 'coming-soon',
    },
    {
      id: 3,
      title: 'Retail Renaissance',
      industry: 'Retail',
      result: '150% foot traffic increase',
      description: 'Drove offline customers to physical stores through targeted campaigns.',
      icon: BarChart3,
      stats: ['150%', 'Traffic Increase'],
      status: 'coming-soon',
    },
    {
      id: 4,
      title: 'Service Excellence',
      industry: 'Services',
      result: '$500K+ new revenue',
      description: 'Positioned a service provider as industry leaders and filled their pipeline.',
      icon: TrendingUp,
      stats: ['$500K+', 'New Revenue'],
      status: 'coming-soon',
    },
    {
      id: 5,
      title: 'Local Business Growth',
      industry: 'Local Business',
      result: '400+ new customers',
      description: 'Helped a local business dominate their market with strategic marketing.',
      icon: Target,
      stats: ['400+', 'New Customers'],
      status: 'coming-soon',
    },
    {
      id: 6,
      title: 'Brand Repositioning',
      industry: 'Consumer Goods',
      result: '200% brand awareness',
      description: 'Revitalized a brand and tripled customer engagement.',
      icon: BarChart3,
      stats: ['200%', 'Awareness Growth'],
      status: 'coming-soon',
    },
  ];

  return (
    <Layout>
      <div className="pt-20">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-white via-orange-50 to-teal-50 relative overflow-hidden">
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-0 right-0 w-96 h-96 bg-orange-200 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-200 rounded-full blur-3xl"></div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="scroll-reveal">
              <SectionHeading
                title="Case Studies"
                subtitle="Real results from real clients. See how we've transformed businesses."
              />
            </div>
          </div>
        </section>

        {/* Case Studies Grid */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {caseStudies.map((study, index) => {
                const Icon = study.icon;
                return (
                  <Card
                    key={study.id}
                    className="scroll-reveal flex flex-col"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-orange-100 to-teal-100 rounded-2xl flex items-center justify-center">
                        <Icon className="w-6 h-6 text-orange-600" />
                      </div>
                      <span className="px-3 py-1 bg-orange-100 text-orange-600 text-xs font-semibold rounded-full">
                        {study.industry}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{study.title}</h3>
                    <p className="text-gray-600 mb-4 flex-grow">{study.description}</p>
                    <div className="bg-gradient-to-r from-orange-50 to-teal-50 rounded-xl p-4 mb-4">
                      <div className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-teal-600 bg-clip-text text-transparent">
                        {study.stats[0]}
                      </div>
                      <div className="text-sm text-gray-600">{study.stats[1]}</div>
                    </div>
                    <div className="flex items-center gap-2 text-orange-600 font-semibold text-sm">
                      <span>Coming Soon</span>
                      <span className="text-xs px-2 py-1 bg-orange-100 rounded-full">Details</span>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-orange-600 to-teal-600">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <div className="scroll-reveal">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Ready to Become Our Next Success Story?
              </h2>
              <p className="text-xl text-orange-50 mb-8 max-w-2xl mx-auto">
                Let's talk about how we can help your business achieve similar results.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="/contact">
                  <Button size="lg" className="w-full sm:w-auto">
                    Schedule a Consultation
                  </Button>
                </a>
                <a href="/packages">
                  <button className="px-8 py-4 border-2 border-white text-white rounded-full font-bold text-lg hover:bg-white hover:bg-opacity-10 transition-all duration-300 w-full sm:w-auto">
                    View Our Packages
                  </button>
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
