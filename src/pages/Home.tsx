import { ArrowRight, Dumbbell, Zap, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen bg-hero-pattern bg-cover bg-center flex items-center">
        <div className="container mx-auto px-4 text-center md:text-left">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-white mb-4">
              <span className="text-red-600">PUSH</span> YOUR LIMITS
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Join Dinu Target Fitness Gym and transform your body with our expert trainers and state-of-the-art equipment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link to="/contact" className="btn btn-primary">
                JOIN NOW
              </Link>
              <Link to="/about" className="btn btn-outline">
                LEARN MORE
              </Link>
            </div>
          </div>
        </div>
        
        {/* Decorative element */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-gray-900 to-transparent"></div>
      </section>

      {/* Features Section */}
      <section className="section bg-gray-900">
        <div className="container">
          <h2 className="page-title">Why Choose <span className="text-red-600">Us</span></h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {/* Feature 1 */}
            <div className="bg-gray-800 p-8 rounded-lg text-center transition-transform duration-300 hover:shadow-lg hover:shadow-red-600/20 hover:-translate-y-1">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-600/20 text-red-600 mb-6">
                <Dumbbell size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4">Premium Equipment</h3>
              <p className="text-gray-400">
                Train with the latest, state-of-the-art fitness equipment designed to maximize your workout efficiency.
              </p>
            </div>
            
            {/* Feature 2 */}
            <div className="bg-gray-800 p-8 rounded-lg text-center transition-transform duration-300 hover:shadow-lg hover:shadow-red-600/20 hover:-translate-y-1">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-600/20 text-red-600 mb-6">
                <Users size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4">Expert Trainers</h3>
              <p className="text-gray-400">
                Our certified trainers provide personalized guidance to help you achieve your fitness goals safely and effectively.
              </p>
            </div>
            
            {/* Feature 3 */}
            <div className="bg-gray-800 p-8 rounded-lg text-center transition-transform duration-300 hover:shadow-lg hover:shadow-red-600/20 hover:-translate-y-1">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-600/20 text-red-600 mb-6">
                <Zap size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4">Dynamic Classes</h3>
              <p className="text-gray-400">
                Join our energetic group classes including HIIT, strength training, yoga, and more for a varied fitness experience.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-gray-800 to-gray-900">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Transform Your <span className="text-red-600">Body</span>?</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Take the first step towards a healthier, stronger you. Join Dinu Target Fitness Gym today and experience the difference.
          </p>
          <Link to="/contact" className="btn btn-primary inline-flex items-center">
            GET STARTED NOW
            <ArrowRight size={20} className="ml-2" />
          </Link>
        </div>
      </section>
      
      {/* Testimonial Section */}
      <section className="section bg-gray-900">
        <div className="container">
          <h2 className="page-title">What Our <span className="text-red-600">Members</span> Say</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {/* Testimonial 1 */}
            <div className="bg-gray-800 p-8 rounded-lg border-l-4 border-red-600">
              <p className="text-gray-300 italic mb-6">
                "Joining Dinu Target was the best decision I've made for my health. The trainers are amazing and the atmosphere is so motivating!"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-gray-700 flex items-center justify-center text-red-600 font-bold">JD</div>
                <div className="ml-4">
                  <h4 className="font-semibold">John Doe</h4>
                  <p className="text-sm text-gray-400">Member for 2 years</p>
                </div>
              </div>
            </div>
            
            {/* Testimonial 2 */}
            <div className="bg-gray-800 p-8 rounded-lg border-l-4 border-red-600">
              <p className="text-gray-300 italic mb-6">
                "The personal training at Dinu Target has completely transformed my fitness level. I've never felt stronger or more confident."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-gray-700 flex items-center justify-center text-red-600 font-bold">JS</div>
                <div className="ml-4">
                  <h4 className="font-semibold">Jane Smith</h4>
                  <p className="text-sm text-gray-400">Member for 1 year</p>
                </div>
              </div>
            </div>
            
            {/* Testimonial 3 */}
            <div className="bg-gray-800 p-8 rounded-lg border-l-4 border-red-600">
              <p className="text-gray-300 italic mb-6">
                "The group classes are fantastic! High energy, great instruction, and I've made so many friends who keep me accountable."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-gray-700 flex items-center justify-center text-red-600 font-bold">MJ</div>
                <div className="ml-4">
                  <h4 className="font-semibold">Michael Johnson</h4>
                  <p className="text-sm text-gray-400">Member for 6 months</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;