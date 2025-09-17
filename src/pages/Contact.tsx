import { useState } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Here you would typically send the data to a server
    console.log('Form submitted:', formData);
    
    // Reset form after submission
    setFormData({
      name: '',
      email: '',
      phone: '',
      message: '',
    });
    
    // Show success message
    alert('Thank you for your message! We will get back to you soon.');
  };

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-gray-800 to-gray-900">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6">Contact <span className="text-red-600">Us</span></h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Ready to start your fitness journey? Get in touch with us today and take the first step towards a stronger, healthier you.
          </p>
        </div>
      </section>

      {/* Contact Information and Form */}
      <section className="section bg-gray-900">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold mb-8">Get In <span className="text-red-600">Touch</span></h2>
              
              <div className="space-y-6 mb-12">
                {/* Address */}
                <div className="flex items-start space-x-4">
                  <div className="bg-red-600/20 p-3 rounded-lg text-red-600 flex-shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-1">Our Location</h3>
                    <p className="text-gray-300">
                      123 Fitness Street<br />
                      Gym City, 10001
                    </p>
                  </div>
                </div>
                
                {/* Phone */}
                <div className="flex items-start space-x-4">
                  <div className="bg-red-600/20 p-3 rounded-lg text-red-600 flex-shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-1">Phone Number</h3>
                    <p className="text-gray-300">(123) 456-7890</p>
                  </div>
                </div>
                
                {/* Email */}
                <div className="flex items-start space-x-4">
                  <div className="bg-red-600/20 p-3 rounded-lg text-red-600 flex-shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-1">Email Address</h3>
                    <p className="text-gray-300">info@dinutarget.com</p>
                  </div>
                </div>
                
                {/* Hours */}
                <div className="flex items-start space-x-4">
                  <div className="bg-red-600/20 p-3 rounded-lg text-red-600 flex-shrink-0">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-1">Working Hours</h3>
                    <p className="text-gray-300">
                      Monday - Friday: 5:00 AM - 11:00 PM<br />
                      Saturday - Sunday: 7:00 AM - 9:00 PM
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Map */}
              <div className="h-80 bg-gray-800 rounded-lg overflow-hidden shadow-lg">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.2219901290355!2d-74.00369674754634!3d40.71312797932946!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a23e28c1191%3A0x49f75d3a41d052a6!2sBroadway%2C%20New%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sin!4v1630815722045!5m2!1sen!2sin" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={false} 
                  loading="lazy"
                  title="Dinu Target Fitness Gym Location"
                ></iframe>
              </div>
            </div>
            
            {/* Contact Form */}
            <div className="bg-gray-800 p-8 rounded-lg shadow-xl">
              <h2 className="text-3xl font-bold mb-6">Send us a <span className="text-red-600">Message</span></h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="input"
                    placeholder="John Doe"
                  />
                </div>
                
                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">
                    Email Address <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="input"
                    placeholder="john@example.com"
                  />
                </div>
                
                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="input"
                    placeholder="(123) 456-7890"
                  />
                </div>
                
                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-1">
                    Message <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    required
                    className="input resize-none"
                    placeholder="Tell us about your fitness goals..."
                  ></textarea>
                </div>
                
                {/* Submit Button */}
                <button
                  type="submit"
                  className="btn btn-primary w-full"
                >
                  SEND MESSAGE
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
      
      {/* Membership Information */}
      <section className="section bg-gray-800">
        <div className="container">
          <h2 className="page-title">Membership <span className="text-red-600">Options</span></h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {/* Option 1 */}
            <div className="bg-gray-900 rounded-lg overflow-hidden shadow-lg border-t-4 border-red-600 transition-transform duration-300 hover:-translate-y-1">
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-4">Basic</h3>
                <p className="text-4xl font-bold mb-6">
                  $49<span className="text-gray-400 text-sm font-normal">/month</span>
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center text-gray-300">
                    <span className="text-green-500 mr-2">✓</span> Gym Access (5 AM - 11 PM)
                  </li>
                  <li className="flex items-center text-gray-300">
                    <span className="text-green-500 mr-2">✓</span> Basic Equipment
                  </li>
                  <li className="flex items-center text-gray-300">
                    <span className="text-green-500 mr-2">✓</span> Locker Room Access
                  </li>
                  <li className="flex items-center text-gray-300">
                    <span className="text-red-500 mr-2">✕</span> Personal Training
                  </li>
                  <li className="flex items-center text-gray-300">
                    <span className="text-red-500 mr-2">✕</span> Group Classes
                  </li>
                </ul>
                <a href="#" className="btn btn-primary w-full text-center">
                  CHOOSE PLAN
                </a>
              </div>
            </div>
            
            {/* Option 2 */}
            <div className="bg-gray-900 rounded-lg overflow-hidden shadow-xl border-t-4 border-red-600 transition-transform duration-300 hover:-translate-y-1 relative z-10 transform scale-105">
              <div className="absolute top-0 right-0 bg-red-600 text-white px-4 py-1 text-sm font-bold">
                POPULAR
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-4">Standard</h3>
                <p className="text-4xl font-bold mb-6">
                  $79<span className="text-gray-400 text-sm font-normal">/month</span>
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center text-gray-300">
                    <span className="text-green-500 mr-2">✓</span> 24/7 Gym Access
                  </li>
                  <li className="flex items-center text-gray-300">
                    <span className="text-green-500 mr-2">✓</span> Full Equipment Access
                  </li>
                  <li className="flex items-center text-gray-300">
                    <span className="text-green-500 mr-2">✓</span> Locker Room Access
                  </li>
                  <li className="flex items-center text-gray-300">
                    <span className="text-green-500 mr-2">✓</span> 2 Group Classes/Week
                  </li>
                  <li className="flex items-center text-gray-300">
                    <span className="text-red-500 mr-2">✕</span> Personal Training
                  </li>
                </ul>
                <a href="#" className="btn btn-primary w-full text-center">
                  CHOOSE PLAN
                </a>
              </div>
            </div>
            
            {/* Option 3 */}
            <div className="bg-gray-900 rounded-lg overflow-hidden shadow-lg border-t-4 border-red-600 transition-transform duration-300 hover:-translate-y-1">
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-4">Premium</h3>
                <p className="text-4xl font-bold mb-6">
                  $129<span className="text-gray-400 text-sm font-normal">/month</span>
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center text-gray-300">
                    <span className="text-green-500 mr-2">✓</span> 24/7 Gym Access
                  </li>
                  <li className="flex items-center text-gray-300">
                    <span className="text-green-500 mr-2">✓</span> Full Equipment Access
                  </li>
                  <li className="flex items-center text-gray-300">
                    <span className="text-green-500 mr-2">✓</span> Locker Room + Sauna
                  </li>
                  <li className="flex items-center text-gray-300">
                    <span className="text-green-500 mr-2">✓</span> Unlimited Group Classes
                  </li>
                  <li className="flex items-center text-gray-300">
                    <span className="text-green-500 mr-2">✓</span> 2 Personal Training Sessions/Month
                  </li>
                </ul>
                <a href="#" className="btn btn-primary w-full text-center">
                  CHOOSE PLAN
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* FAQ Section */}
      <section className="section bg-gray-900">
        <div className="container">
          <h2 className="page-title">Frequently Asked <span className="text-red-600">Questions</span></h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            {/* FAQ Item 1 */}
            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-3">What should I bring to my first workout?</h3>
              <p className="text-gray-300">
                For your first visit, bring comfortable workout clothes, athletic shoes, a water bottle, and a towel. We provide lockers, but you'll need to bring your own lock.
              </p>
            </div>
            
            {/* FAQ Item 2 */}
            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-3">Do you offer free trials?</h3>
              <p className="text-gray-300">
                Yes! We offer a 3-day free trial for new members. This gives you access to our facilities and group classes so you can experience everything we have to offer.
              </p>
            </div>
            
            {/* FAQ Item 3 */}
            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-3">Can I cancel my membership anytime?</h3>
              <p className="text-gray-300">
                Our memberships are month-to-month with no long-term contracts. You can cancel anytime with 30 days' notice.
              </p>
            </div>
            
            {/* FAQ Item 4 */}
            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-3">Do you offer nutrition guidance?</h3>
              <p className="text-gray-300">
                Yes, our trainers can provide basic nutrition advice. For premium members, we offer comprehensive nutrition planning with our certified nutritionists.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;