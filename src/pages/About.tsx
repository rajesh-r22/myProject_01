import { Award, Clock, Calendar, Users } from 'lucide-react';

const About = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-about-pattern bg-cover bg-center">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6">About <span className="text-red-600">Us</span></h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Discover the story behind Dinu Target Fitness Gym and our mission to transform lives through fitness.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="section bg-gray-900">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Our <span className="text-red-600">Story</span></h2>
              <p className="text-gray-300 mb-4">
                Founded in 2015 by fitness enthusiast Dinesh Ready, Dinu Target Fitness Gym started with a simple mission: to create a fitness community that empowers everyone to reach their full potential.
              </p>
              <p className="text-gray-300 mb-4">
                What began as a small local gym has grown into a premier fitness destination known for its expert trainers, cutting-edge equipment, and supportive atmosphere.
              </p>
              <p className="text-gray-300">
                Today, we continue to help thousands of members transform their bodies and minds through customized fitness programs, nutritional guidance, and unwavering support.
              </p>
            </div>
            <div className="rounded-lg overflow-hidden shadow-2xl shadow-red-600/10">
              <img 
                src="https://images.pexels.com/photos/4164519/pexels-photo-4164519.jpeg?auto=compress&cs=tinysrgb&w=1600" 
                alt="Gym interior" 
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-gray-800 to-gray-900">
        <div className="container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {/* Stat 1 */}
            <div className="p-6">
              <p className="text-5xl font-extrabold text-red-600 mb-2">7+</p>
              <p className="text-xl font-semibold text-gray-300">Years of Experience</p>
            </div>
            
            {/* Stat 2 */}
            <div className="p-6">
              <p className="text-5xl font-extrabold text-red-600 mb-2">2,000+</p>
              <p className="text-xl font-semibold text-gray-300">Happy Members</p>
            </div>
            
            {/* Stat 3 */}
            <div className="p-6">
              <p className="text-5xl font-extrabold text-red-600 mb-2">15+</p>
              <p className="text-xl font-semibold text-gray-300">Fitness Programs</p>
            </div>
            
            {/* Stat 4 */}
            <div className="p-6">
              <p className="text-5xl font-extrabold text-red-600 mb-2">10+</p>
              <p className="text-xl font-semibold text-gray-300">Expert Trainers</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Our Mission */}
      <section className="section bg-gray-900">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1 rounded-lg overflow-hidden shadow-2xl shadow-red-600/10">
              <img 
                src="https://images.pexels.com/photos/1954524/pexels-photo-1954524.jpeg?auto=compress&cs=tinysrgb&w=1600" 
                alt="Fitness training" 
                className="w-full h-auto"
              />
            </div>
            <div className="order-1 md:order-2">
              <h2 className="text-3xl font-bold mb-6">Our <span className="text-red-600">Mission</span></h2>
              <p className="text-gray-300 mb-4">
                At Dino Target Fitness Gym, our mission is to inspire and support our members on their journey to better health and fitness, regardless of their starting point.
              </p>
              <p className="text-gray-300 mb-4">
                We strive to create an inclusive environment where everyone feels welcome and empowered to push their limits and achieve their personal best.
              </p>
              <p className="text-gray-300">
                Through expert guidance, innovative programs, and a supportive community, we're committed to helping you transform not just your body, but your entire approach to health and wellness.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* What Sets Us Apart */}
      <section className="section bg-gray-800">
        <div className="container">
          <h2 className="page-title">What Sets Us <span className="text-red-600">Apart</span></h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            {/* Feature 1 */}
            <div className="flex items-start space-x-4">
              <div className="bg-red-600/20 p-3 rounded-lg text-red-600">
                <Award size={28} />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Expert Guidance</h3>
                <p className="text-gray-300">
                  Our team of certified trainers includes specialists in various fitness disciplines, ensuring you get expert guidance tailored to your specific goals and needs.
                </p>
              </div>
            </div>
            
            {/* Feature 2 */}
            <div className="flex items-start space-x-4">
              <div className="bg-red-600/20 p-3 rounded-lg text-red-600">
                <Users size={28} />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Community Focus</h3>
                <p className="text-gray-300">
                  We've built more than just a gym; we've created a supportive community where members motivate each other and celebrate achievements together.
                </p>
              </div>
            </div>
            
            {/* Feature 3 */}
            <div className="flex items-start space-x-4">
              <div className="bg-red-600/20 p-3 rounded-lg text-red-600">
                <Calendar size={28} />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Personalized Programs</h3>
                <p className="text-gray-300">
                  We don't believe in one-size-fits-all fitness. Each member receives a customized program designed around their goals, preferences, and fitness level.
                </p>
              </div>
            </div>
            
            {/* Feature 4 */}
            <div className="flex items-start space-x-4">
              <div className="bg-red-600/20 p-3 rounded-lg text-red-600">
                <Clock size={28} />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Extended Hours</h3>
                <p className="text-gray-300">
                  With extended operating hours and 24/7 access options, we make it convenient for you to fit fitness into your busy schedule.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Meet the Owner */}
      <section className="section bg-gray-900">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-12">Meet Our <span className="text-red-600">Owner</span></h2>
            <div className="bg-gray-800 p-8 rounded-lg shadow-xl">
              <div className="w-32 h-32 mx-auto rounded-full overflow-hidden mb-6 border-4 border-red-600">
                <img 
                  src="https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=1600" 
                  alt="Dinesh Ready" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-2xl font-bold mb-2">Dinesh Ready</h3>
              <p className="text-red-600 font-semibold mb-4">Founder & Owner</p>
              <p className="text-gray-300 mb-6">
                A certified fitness professional with over 15 years of experience, Dinesh founded Dino Target Fitness Gym with the vision of creating a space where people of all fitness levels could come together, push their limits, and achieve extraordinary results.
              </p>
              <p className="text-gray-300">
                His philosophy is simple: fitness is not just about looking good, but about feeling strong, confident, and capable in all aspects of life. This belief is at the core of everything we do at Dino Target.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;