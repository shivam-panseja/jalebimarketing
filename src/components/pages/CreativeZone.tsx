import { useState } from 'react';
import { X } from 'lucide-react';
import { Link } from 'react-router-dom';
import Layout from '../layouts/layout';
import SectionHeading from '../ui/SectionHeading';
import Card from '../ui/Card';

export default function CreativeZone() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const creativeWorks = [
    {
      id: 1,
      title: 'Social Media Campaign',
      category: 'Social Media',
      description: 'Viral campaign that reached 500K+ people',
      image: 'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      id: 2,
      title: 'Brand Identity Design',
      category: 'Branding',
      description: 'Complete brand refresh and logo design',
      image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      id: 3,
      title: 'Email Marketing Series',
      category: 'Email',
      description: 'High-converting email campaign sequence',
      image: 'https://images.pexels.com/photos/3772991/pexels-photo-3772991.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      id: 4,
      title: 'Video Content Production',
      category: 'Video',
      description: 'Engaging product demo videos',
      image: 'https://images.pexels.com/photos/3721457/pexels-photo-3721457.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      id: 5,
      title: 'Web Design & UX',
      category: 'Web Design',
      description: 'Modern, conversion-focused website design',
      image: 'https://images.pexels.com/photos/3183153/pexels-photo-3183153.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      id: 6,
      title: 'Print & Collateral',
      category: 'Print',
      description: 'Professional business cards and collateral',
      image: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      id: 7,
      title: 'Infographic Design',
      category: 'Graphics',
      description: 'Data visualization and infographics',
      image: 'https://images.pexels.com/photos/3779952/pexels-photo-3779952.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      id: 8,
      title: 'Advertising Campaign',
      category: 'Advertising',
      description: 'Multi-channel digital advertising',
      image: 'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      id: 9,
      title: 'Content Writing',
      category: 'Content',
      description: 'Compelling blog posts and articles',
      image: 'https://images.pexels.com/photos/3183165/pexels-photo-3183165.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
  ];

  const categories = ['All', ...Array.from(new Set(creativeWorks.map((w) => w.category)))];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredWorks = selectedCategory === 'All'
    ? creativeWorks
    : creativeWorks.filter((w) => w.category === selectedCategory);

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
                title="Our Creative Zone"
                subtitle="Showcase of our best creative work and campaigns"
              />
            </div>
          </div>
        </section>

        {/* Filter Section */}
        <section className="py-12 bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="scroll-reveal flex flex-wrap gap-3 justify-center">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                    selectedCategory === category
                      ? 'bg-gradient-to-r from-orange-600 to-orange-500 text-white shadow-glow-orange'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredWorks.map((work, index) => (
                <Card
                  key={work.id}
                  className="scroll-reveal overflow-hidden group cursor-pointer"
                  onClick={() => setSelectedImage(work.image)}
                  style={{ animationDelay: `${index * 0.05}s` }}
                  hover={false}
                >
                  <div className="relative overflow-hidden rounded-lg mb-4 h-48">
                    <img
                      src={work.image}
                      alt={work.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center">
                      <button className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 px-6 py-2 bg-white text-orange-600 rounded-full font-semibold hover:bg-orange-50">
                        View
                      </button>
                    </div>
                  </div>
                  <span className="inline-block px-3 py-1 bg-orange-100 text-orange-600 text-xs font-semibold rounded-full mb-3">
                    {work.category}
                  </span>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{work.title}</h3>
                  <p className="text-gray-600 text-sm">{work.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Lightbox Modal */}
        {selectedImage && (
          <div
            className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4 animate-fade-in-up"
            onClick={() => setSelectedImage(null)}
          >
            <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 text-white hover:text-orange-400 transition-colors"
              >
                <X className="w-8 h-8" />
              </button>
              <img
                src={selectedImage}
                alt="Enlarged view"
                className="w-full h-auto rounded-lg"
              />
            </div>
          </div>
        )}

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-orange-600 to-teal-600">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="scroll-reveal">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Love What You See?
              </h2>
              <p className="text-xl text-orange-50 mb-8 max-w-2xl mx-auto">
                Let's create something amazing for your brand too.
              </p>
            <Link
              to="/contact"
              className="inline-block px-8 py-4 bg-white text-orange-600 rounded-full font-bold text-lg hover:bg-orange-50 transition-all duration-300 hover:scale-105"
            >
              Get Started Today
            </Link>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
