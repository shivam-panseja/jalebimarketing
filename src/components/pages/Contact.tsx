import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import Layout from '../layouts/layout';
import SectionHeading from '../ui/SectionHeading';
import FormInput from '../ui/FormInput';
import Button from '../ui/button';
import { supabase } from '../lib/supabase';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Validate form data
      if (!formData.name || !formData.email || !formData.phone || !formData.message) {
        setError('Please fill in all fields');
        setLoading(false);
        return;
      }

      // Insert into Supabase
      const { error: insertError } = await supabase
        .from('contact_submissions')
        .insert([
          {
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            message: formData.message,
            created_at: new Date().toISOString(),
          },
        ]);

      if (insertError) {
        throw insertError;
      }

      // Success
      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', message: '' });

      // Reset success message after 5 seconds
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err) {
      console.error('Error submitting form:', err);
      setError(
        'Failed to submit form. Please try again or contact us directly.'
      );
    } finally {
      setLoading(false);
    }
  };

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
                title="Get In Touch"
                subtitle="We'd love to hear from you. Let's discuss how we can help grow your business."
              />
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Contact Info */}
              <div className="scroll-reveal lg:col-span-1">
                <h2 className="text-3xl font-bold text-gray-900 mb-8">
                  Contact Information
                </h2>
                <div className="space-y-8">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-teal-500 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">Phone</h3>
                      <div className="flex flex-col gap-2">
                        <a
                          href="tel:+919857344095"
                          className="text-orange-600 hover:text-orange-700 transition-colors font-semibold"
                        >
                          98573-44095
                        </a>
                        <a
                          href="tel:+917018873538"
                          className="text-orange-600 hover:text-orange-700 transition-colors font-semibold"
                        >
                          70188-73538
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-teal-500 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">Email</h3>
                      <a
                        href="mailto:thejalebimedia@gmail.com"
                        className="text-orange-600 hover:text-orange-700 transition-colors font-semibold"
                      >
                        thejalebimedia@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-teal-500 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">Location</h3>
                      <p className="text-gray-700">India</p>
                    </div>
                  </div>
                </div>

                <div className="mt-12 p-8 bg-gradient-to-br from-orange-50 to-teal-50 rounded-2xl border-2 border-orange-200">
                  <h3 className="font-bold text-gray-900 mb-3">Response Time</h3>
                  <p className="text-gray-700">
                    We typically respond to inquiries within <span className="font-bold text-orange-600">24 hours</span> during business days.
                  </p>
                </div>
              </div>

              {/* Contact Form */}
              <div className="scroll-reveal lg:col-span-2" style={{ animationDelay: '0.1s' }}>
                <div className="bg-white rounded-3xl p-8 shadow-soft-lg border-2 border-gray-100">
                  {submitted ? (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="w-8 h-8 text-green-600" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">
                        Thank You!
                      </h3>
                      <p className="text-gray-600">
                        We've received your message and will get back to you as soon as possible.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      {error && (
                        <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4 text-red-700 flex items-start gap-3">
                          <div className="w-5 h-5 bg-red-500 rounded-full flex-shrink-0 mt-0.5"></div>
                          <div>
                            <p className="font-semibold">Error</p>
                            <p className="text-sm">{error}</p>
                          </div>
                        </div>
                      )}

                      <FormInput
                        label="Full Name"
                        placeholder="John Doe"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />

                      <FormInput
                        label="Email Address"
                        type="email"
                        placeholder="john@example.com"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />

                      <FormInput
                        label="Phone Number"
                        type="tel"
                        placeholder="+91 98765 43210"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                      />

                      <FormInput
                        label="Message"
                        placeholder="Tell us about your project and goals..."
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        textarea
                        rows={5}
                        required
                      />

                      <Button
                        type="submit"
                        size="lg"
                        className="w-full"
                        disabled={loading}
                      >
                        {loading ? 'Sending...' : 'Send Message'}
                        <Send className="w-5 h-5 ml-2 inline" />
                      </Button>

                      <p className="text-center text-gray-600 text-sm">
                        We respect your privacy. Your information is safe with us.
                      </p>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="scroll-reveal mb-16">
              <SectionHeading
                title="Common Questions"
                subtitle="Find quick answers to frequently asked questions"
              />
            </div>

            <div className="space-y-4">
              {[
                {
                  question: 'How quickly will you respond to my inquiry?',
                  answer: 'We aim to respond to all inquiries within 24 hours during business days. For urgent matters, feel free to call us directly.',
                },
                {
                  question: 'Do you offer free consultations?',
                  answer: 'Yes! We offer a free initial consultation to discuss your business needs and see if we\'re a good fit for each other.',
                },
                {
                  question: 'Can you work with businesses outside India?',
                  answer: 'Absolutely. We work with clients globally and can adjust our communication to suit your time zone.',
                },
                {
                  question: 'What information do you need from me to get started?',
                  answer: 'We\'ll want to understand your business goals, current marketing efforts, target audience, and budget. We\'ll discuss all of this during our consultation.',
                },
              ].map((faq, index) => (
                <div
                  key={index}
                  className="scroll-reveal bg-white rounded-2xl p-6 border-2 border-gray-200 hover:border-orange-300 transition-all duration-300"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <h3 className="text-lg font-bold text-gray-900 mb-3">
                    {faq.question}
                  </h3>
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
