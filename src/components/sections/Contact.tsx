import React from 'react';
import { Mail, Phone, Globe, MapPin } from 'lucide-react';
import Container from '../common/Container';

const inputClassName =
  'w-full px-4 py-3 rounded-lg border border-border-default bg-white text-text-primary placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-accent-orange focus:border-transparent';

export function Contact() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  return (
    <section id="contact" className="bg-bg-alt py-16 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

          {/* Left column — Contact Information */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-text-primary mb-4">
              Get in Touch
            </h2>
            <p className="text-sm sm:text-base text-text-muted leading-relaxed mb-8">
              We&apos;d love to hear about your project. Reach out through any of the channels below
              or use the form.
            </p>

            <ul className="flex flex-col gap-5 list-none m-0 p-0">
              <li className="flex items-start gap-3">
                <Phone
                  size={20}
                  className="text-accent-orange mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-text-primary mb-0.5">Phone</p>
                  {/* TODO: Confirm phone number from official company documents — currently a site placeholder */}
                  <a
                    href="tel:+251912345678"
                    className="text-text-muted hover:text-accent-orange transition-colors tabular-nums"
                  >
                    +251 912 345 678
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Mail
                  size={20}
                  className="text-accent-orange mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-text-primary mb-0.5">Email</p>
                  {/* TODO: Confirm email address from official company documents — currently a site placeholder */}
                  <a
                    href="mailto:info@tibebtech.com"
                    className="text-text-muted hover:text-accent-orange transition-colors"
                  >
                    info@tibebtech.com
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Globe
                  size={20}
                  className="text-accent-orange mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-text-primary mb-0.5">Website</p>
                  {/* TODO: Confirm website URL from official company documents — currently a site placeholder */}
                  <span className="text-text-muted">www.tibebtech.com</span>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <MapPin
                  size={20}
                  className="text-accent-orange mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-text-primary mb-0.5">Address</p>
                  {/* TODO: Confirm full address from official company documents — currently a site placeholder */}
                  <span className="text-text-muted">Addis Ababa, Ethiopia</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Right column — Contact Form */}
          <div className="lg:col-span-3">
            <form
              noValidate
              onSubmit={handleSubmit}
              aria-label="Contact form"
              className="flex flex-col gap-5"
            >
              {/* Full Name */}
              <div>
                <label
                  htmlFor="fullName"
                  className="block text-sm font-semibold text-text-primary mb-1.5"
                >
                  Full Name *
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  required
                  autoComplete="name"
                  className={inputClassName}
                  placeholder="Your full name"
                />
              </div>

              {/* Email Address */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-text-primary mb-1.5"
                >
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  autoComplete="email"
                  className={inputClassName}
                  placeholder="you@example.com"
                />
              </div>

              {/* Phone Number and Company Name side by side on sm+ */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-semibold text-text-primary mb-1.5"
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    autoComplete="tel"
                    className={inputClassName}
                    placeholder="+251 9XX XXX XXX"
                  />
                </div>

                <div>
                  <label
                    htmlFor="company"
                    className="block text-sm font-semibold text-text-primary mb-1.5"
                  >
                    Company Name
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    autoComplete="organization"
                    className={inputClassName}
                    placeholder="Your company (optional)"
                  />
                </div>
              </div>

              {/* Service of Interest */}
              <div>
                <label
                  htmlFor="service"
                  className="block text-sm font-semibold text-text-primary mb-1.5"
                >
                  Service of Interest
                </label>
                <select
                  id="service"
                  name="service"
                  className={inputClassName}
                >
                  <option value="">Select a service...</option>
                  <option value="custom-software">Custom Software Development</option>
                  <option value="mobile-app">Mobile Application Development</option>
                  <option value="business-systems">Business Management Systems</option>
                  <option value="web-dev">Web Development</option>
                  <option value="automation">Automation &amp; Digital Solutions</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Project Details */}
              <div>
                <label
                  htmlFor="projectDetails"
                  className="block text-sm font-semibold text-text-primary mb-1.5"
                >
                  Project Details *
                </label>
                <textarea
                  id="projectDetails"
                  name="projectDetails"
                  rows={5}
                  required
                  className={inputClassName}
                  placeholder="Tell us about your project, goals, and timeline..."
                />
              </div>

              <p className="text-sm text-gray-500">* Required fields</p>

              <div>
                <button
                  type="submit"
                  className="w-full sm:w-auto bg-btn-primary-bg text-btn-primary-text px-8 py-3 rounded-lg font-semibold hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-accent-orange focus:ring-offset-2 transition-opacity"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>

        </div>
      </Container>
    </section>
  );
}

export default Contact;
