import { Link } from 'react-router-dom';
import { BarChart3, TrendingUp, Target, FileDown, ExternalLink } from 'lucide-react';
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

  const portfolioPdfs: {
    title: string;
    description: string;
    src: string;
    downloadFileName: string;
    showEmbed: boolean;
    largeFileHint?: string;
  }[] = [
    {
      title: 'Marketing Jalebi portfolio',
      description: 'Case studies, campaigns, and results in one document.',
      src: '/portfolio.pdf',
      downloadFileName: 'Marketing-Jalebi-Portfolio.pdf',
      showEmbed: true,
    },
    {
      title: 'Diksha portfolio',
      description: 'Additional portfolio work and creative samples.',
      src: '/diksha-portfolio.pdf',
      downloadFileName: 'Diksha-Portfolio.pdf',
      showEmbed: false,
      largeFileHint:
        'This file is large. Open in a new tab or download it for the smoothest experience — inline preview is disabled to keep the page fast.',
    },
    {
      title: 'Graphics portfolio',
      description: 'Graphic design work, visuals, and creative assets.',
      src: '/graphics.pdf',
      downloadFileName: 'Marketing-Jalebi-Graphics.pdf',
      showEmbed: false,
      largeFileHint:
        'This file is large. Open in a new tab or download it for the smoothest experience — inline preview is disabled to keep the page fast.',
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

        {/* Portfolio PDFs */}
        <section className="py-20 bg-gray-50 border-y border-gray-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="scroll-reveal mb-12 text-center">
              <SectionHeading
                title="Portfolio"
                subtitle="Browse our portfolio PDFs — case studies, campaigns, and creative work."
              />
            </div>
            <div className="space-y-16">
              {portfolioPdfs.map((pdf, index) => (
                <div
                  key={pdf.src}
                  className="scroll-reveal"
                  style={{ animationDelay: `${index * 0.08}s` }}
                >
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{pdf.title}</h3>
                    <p className="text-gray-600 max-w-2xl mx-auto">{pdf.description}</p>
                    {pdf.largeFileHint && (
                      <p className="text-sm text-orange-700 bg-orange-50 border border-orange-100 rounded-xl px-4 py-3 max-w-2xl mx-auto mt-4">
                        {pdf.largeFileHint}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                    <a
                      href={pdf.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex"
                    >
                      <Button size="lg" className="w-full sm:w-auto">
                        <ExternalLink className="w-5 h-5 mr-2 inline" />
                        Open in new tab
                      </Button>
                    </a>
                    <a href={pdf.src} download={pdf.downloadFileName} className="inline-flex">
                      <Button variant="outline" size="lg" className="w-full sm:w-auto">
                        <FileDown className="w-5 h-5 mr-2 inline" />
                        Download PDF
                      </Button>
                    </a>
                  </div>
                  {pdf.showEmbed ? (
                    <div className="rounded-2xl overflow-hidden border-2 border-gray-200 shadow-soft-lg bg-white">
                      <iframe
                        title={`${pdf.title} PDF preview`}
                        src={pdf.src}
                        className="w-full min-h-[70vh] md:min-h-[80vh]"
                      />
                      <p className="text-center text-sm text-gray-500 py-3 px-4 bg-gray-50 border-t border-gray-100">
                        PDF not showing? Use &quot;Open in new tab&quot; above — some browsers block inline
                        previews.
                      </p>
                    </div>
                  ) : (
                    <div className="rounded-2xl border-2 border-dashed border-gray-300 bg-white p-10 text-center text-gray-600">
                      <p className="font-medium text-gray-800 mb-1">Preview not embedded</p>
                      <p className="text-sm">
                        Use <span className="font-semibold text-orange-600">Open in new tab</span> or{' '}
                        <span className="font-semibold text-orange-600">Download PDF</span> to view this file.
                      </p>
                    </div>
                  )}
                </div>
              ))}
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
                <Link to="/contact">
                  <Button size="lg" className="w-full sm:w-auto">
                    Schedule a Consultation
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
