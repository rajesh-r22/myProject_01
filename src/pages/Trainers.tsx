import { Instagram, Facebook, Mail } from 'lucide-react';

const trainers = [
  {
    id: 1,
    name: 'Satish Lucky',
    role: 'Head Trainer',
    specialties: ['Strength Training', 'Bodybuilding', 'Nutrition'],
    bio: 'With over 10 years of experience in strength training and bodybuilding, Satish helps clients build muscle, increase strength, and transform their physiques through customized workout and nutrition plans.',
    image: 'https://images.pexels.com/photos/6456300/pexels-photo-6456300.jpeg?auto=compress&cs=tinysrgb&w=1600',
    social: {
      instagram: '#',
      facebook: '#',
      email: 'satish@dinutarget.com'
    }
  },
  {
    id: 2,
    name: 'Dharam Thakur',
    role: 'Fitness Specialist',
    specialties: ['HIIT', 'Functional Training', 'Weight Loss'],
    bio: 'Dharam specializes in high-intensity interval training and functional fitness. His energetic sessions are designed to burn maximum calories, improve cardiovascular health, and enhance overall functional strength.',
    image: 'https://images.pexels.com/photos/6456155/pexels-photo-6456155.jpeg?auto=compress&cs=tinysrgb&w=1600',
    social: {
      instagram: '#',
      facebook: '#',
      email: 'dharam@dinutarget.com'
    }
  },
  {
    id: 3,
    name: 'sumeet',
    role: 'Yoga Instructor',
    specialties: ['Power Yoga', 'Flexibility', 'Mind-Body Balance'],
    bio: 'Jessica brings the perfect balance of strength and flexibility to her classes. Her holistic approach helps members improve not just their physical fitness but also their mental wellbeing through mindful movement.',
    image: 'https://images.pexels.com/photos/5384538/pexels-photo-5384538.jpeg?auto=compress&cs=tinysrgb&w=1600',
    social: {
      instagram: '#',
      facebook: '#',
      email: 'jessica@dinutarget.com'
    }
  },
  {
    id: 4,
    name: 'Marcus Chen',
    role: 'CrossFit Coach',
    specialties: ['CrossFit', 'Olympic Lifting', 'Group Training'],
    bio: 'Marcus is our CrossFit specialist who focuses on building functional strength through varied, high-intensity workouts. His engaging group sessions foster camaraderie while pushing members to their limits.',
    image: 'https://images.pexels.com/photos/6456293/pexels-photo-6456293.jpeg?auto=compress&cs=tinysrgb&w=1600',
    social: {
      instagram: '#',
      facebook: '#',
      email: 'marcus@dinutarget.com'
    }
  }
];

const Trainers = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-gray-800 to-gray-900">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6">Our <span className="text-red-600">Trainers</span></h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Meet our team of expert fitness professionals dedicated to helping you achieve your goals.
          </p>
        </div>
      </section>

      {/* Trainers Grid */}
      <section className="section bg-gray-900">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {trainers.map((trainer) => (
              <div key={trainer.id} className="trainer-card overflow-hidden group">
                <div className="relative overflow-hidden">
                  <img 
                    src={trainer.image} 
                    alt={trainer.name} 
                    className="w-full h-96 object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent opacity-70"></div>
                  
                  {/* Social icons */}
                  <div className="absolute bottom-4 right-4 flex space-x-3">
                    <a href={trainer.social.instagram} className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-800 text-white hover:bg-red-600 transition-colors duration-300">
                      <Instagram size={16} />
                    </a>
                    <a href={trainer.social.facebook} className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-800 text-white hover:bg-red-600 transition-colors duration-300">
                      <Facebook size={16} />
                    </a>
                    <a href={`mailto:${trainer.social.email}`} className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-800 text-white hover:bg-red-600 transition-colors duration-300">
                      <Mail size={16} />
                    </a>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-1">{trainer.name}</h3>
                  <p className="text-red-600 font-semibold mb-3">{trainer.role}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {trainer.specialties.map((specialty, index) => (
                      <span key={index} className="text-xs bg-gray-700 text-gray-300 px-3 py-1 rounded-full">
                        {specialty}
                      </span>
                    ))}
                  </div>
                  
                  <p className="text-gray-400">{trainer.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Join Our Team */}
      <section className="py-20 bg-gradient-to-r from-gray-800 to-gray-900">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Want to Join Our <span className="text-red-600">Team</span>?</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            We're always looking for passionate fitness professionals to join our growing team. If you're dedicated to helping others achieve their fitness goals, we want to hear from you.
          </p>
          <a href="mailto:careers@dinotarget.com" className="btn btn-primary">
            APPLY NOW
          </a>
        </div>
      </section>
      
      {/* Training Philosophy */}
      <section className="section bg-gray-900">
        <div className="container">
          <h2 className="page-title">Our Training <span className="text-red-600">Philosophy</span></h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mt-12">
            <div>
              <p className="text-gray-300 mb-4">
                At Dinu Target Fitness Gym, our trainers share a common philosophy: fitness is a personal journey that looks different for everyone. 
              </p>
              <p className="text-gray-300 mb-4">
                We believe in meeting you where you are and creating customized plans that align with your individual goals, fitness level, and lifestyle. No cookie-cutter programs—just personalized guidance that evolves as you progress.
              </p>
              <p className="text-gray-300 mb-4">
                Our approach combines science-based training methods with motivational coaching to help you push past plateaus and achieve sustainable results.
              </p>
              <p className="text-gray-300">
                Whether you're just starting your fitness journey or looking to take your training to the next level, our diverse team of specialists has the expertise to help you succeed.
              </p>
            </div>
            <div className="rounded-lg overflow-hidden shadow-2xl shadow-red-600/10">
              <img 
                src="https://images.pexels.com/photos/6456147/pexels-photo-6456147.jpeg?auto=compress&cs=tinysrgb&w=1600" 
                alt="Group training session" 
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Trainers;