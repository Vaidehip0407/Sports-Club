import React from 'react';
import { Link } from 'react-router-dom';

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-light">
      {/* Hero Section */}
      <section className="bg-gradient-primary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">About SportsTix</h1>
          <p className="text-xl md:text-2xl text-gray-100 max-w-3xl mx-auto">
            Connecting sports fans with unforgettable live experiences since 2020
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-dark mb-6">Our Mission</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                At SportsTix, we believe that every sports fan deserves easy access to the games they love. 
                Our mission is to revolutionize the way people discover, book, and experience live sports events.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                We're passionate about bringing fans closer to the action, whether it's a thrilling cricket match, 
                an intense football game, or an exciting kabaddi tournament.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/events"
                  className="bg-gradient-primary text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 text-center"
                >
                  Browse Events
                </Link>
                <Link
                  to="/contact"
                  className="border-2 border-primary text-primary px-6 py-3 rounded-xl font-semibold hover:bg-primary hover:text-white transition-all duration-300 text-center"
                >
                  Contact Us
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-primary to-secondary rounded-2xl p-8 text-white">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold mb-2">50K+</div>
                    <div className="text-sm text-gray-200">Happy Customers</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold mb-2">1000+</div>
                    <div className="text-sm text-gray-200">Events Hosted</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold mb-2">25+</div>
                    <div className="text-sm text-gray-200">Cities</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold mb-2">99%</div>
                    <div className="text-sm text-gray-200">Satisfaction</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-dark mb-4">Our Values</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition-shadow duration-300">
              <div className="bg-gradient-secondary text-white w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-dark">Customer First</h3>
              <p className="text-gray-600 leading-relaxed">
                Every decision we make is centered around providing the best possible experience for our customers.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition-shadow duration-300">
              <div className="bg-gradient-accent text-white w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-dark">Trust & Security</h3>
              <p className="text-gray-600 leading-relaxed">
                We prioritize the security of your personal information and ensure safe, reliable transactions.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition-shadow duration-300">
              <div className="bg-gradient-to-r from-success to-green-600 text-white w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-dark">Innovation</h3>
              <p className="text-gray-600 leading-relaxed">
                We continuously innovate to make ticket booking faster, easier, and more enjoyable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-dark mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The passionate people behind SportsTix
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="relative mb-6">
                <div className="w-32 h-32 bg-gradient-primary rounded-full mx-auto flex items-center justify-center text-white text-4xl font-bold group-hover:scale-110 transition-transform duration-300">
                  JS
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-dark">John Smith</h3>
              <p className="text-primary font-medium mb-2">CEO & Founder</p>
              <p className="text-gray-600 text-sm">
                Passionate about sports and technology, John founded SportsTix to revolutionize ticket booking.
              </p>
            </div>

            <div className="text-center group">
              <div className="relative mb-6">
                <div className="w-32 h-32 bg-gradient-secondary rounded-full mx-auto flex items-center justify-center text-white text-4xl font-bold group-hover:scale-110 transition-transform duration-300">
                  SP
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-dark">Sarah Parker</h3>
              <p className="text-primary font-medium mb-2">CTO</p>
              <p className="text-gray-600 text-sm">
                Tech enthusiast with 10+ years of experience in building scalable platforms.
              </p>
            </div>

            <div className="text-center group">
              <div className="relative mb-6">
                <div className="w-32 h-32 bg-gradient-accent rounded-full mx-auto flex items-center justify-center text-white text-4xl font-bold group-hover:scale-110 transition-transform duration-300">
                  MJ
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-dark">Mike Johnson</h3>
              <p className="text-primary font-medium mb-2">Head of Operations</p>
              <p className="text-gray-600 text-sm">
                Ensures smooth operations and exceptional customer service across all events.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-dark mb-4">Our Story</h2>
            <p className="text-xl text-gray-600">How SportsTix came to be</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-600 leading-relaxed mb-6">
                SportsTix was born out of a simple frustration: buying sports tickets was too complicated, 
                time-consuming, and often unreliable. Our founders, avid sports fans themselves, experienced 
                firsthand the challenges of securing tickets to their favorite games.
              </p>
              
              <p className="text-gray-600 leading-relaxed mb-6">
                In 2020, we set out to change that. We envisioned a platform that would make ticket booking 
                as exciting as the games themselves - simple, secure, and accessible to everyone. Starting 
                with just a handful of local cricket matches, we've grown to become one of the leading 
                sports ticketing platforms in the region.
              </p>
              
              <p className="text-gray-600 leading-relaxed mb-6">
                Today, SportsTix serves thousands of sports fans across multiple cities, offering tickets 
                to cricket, football, kabaddi, basketball, and many other sports. But our mission remains 
                the same: to bring fans closer to the sports they love.
              </p>
              
              <p className="text-gray-600 leading-relaxed">
                We're just getting started. Join us on this journey as we continue to innovate and make 
                sports more accessible to everyone.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Join the SportsTix Family?</h2>
          <p className="text-xl text-gray-100 mb-8">
            Discover amazing sports events and book your tickets with confidence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="bg-white text-primary px-8 py-4 rounded-xl text-lg font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
            >
              Get Started
            </Link>
            <Link
              to="/events"
              className="border-2 border-white text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-white hover:text-primary transition-all duration-300 transform hover:scale-105"
            >
              Browse Events
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;