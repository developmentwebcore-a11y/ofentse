import { Users, Award, Clock, Heart } from 'lucide-react';

export default function About() {
  const features = [
    {
      icon: Users,
      title: 'Experienced Teams',
      description: 'Our cheerful and hardworking staff are trained professionals who take pride in their work.',
    },
    {
      icon: Award,
      title: 'Hands-On Management',
      description: 'Our owner is actively involved in service delivery, ensuring the highest standards.',
    },
    {
      icon: Clock,
      title: 'Reliable & Fast',
      description: 'We respect your time and complete jobs efficiently without compromising on quality.',
    },
    {
      icon: Heart,
      title: 'Detail-Driven',
      description: 'We pay attention to every corner, ensuring a thorough and spotless clean every time.',
    },
  ];

  return (
    <div>
      <section className="bg-gradient-to-br from-blue-50 to-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About All Round Cleaning Services
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              All Round Cleaning Services is a professional cleaning company based in Boksburg,
              serving Gauteng. We offer high-quality residential and commercial cleaning with
              cheerful, hardworking staff and hands-on management.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <img
                src="https://images.pexels.com/photos/4099093/pexels-photo-4099093.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Professional cleaning team"
                className="rounded-2xl shadow-2xl"
              />
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                Founded in Boksburg, All Round Cleaning Services has built a reputation for
                excellence in both residential and commercial cleaning. We understand that your
                home or workspace is important to you, and we treat it with the same care and
                respect we would our own.
              </p>
              <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                What sets us apart is our commitment to quality and personal involvement. Our
                owner isn't just managing from behind a desk – they're hands-on, ensuring every
                job meets our high standards. This dedication has earned us a 4.4-star rating
                and the trust of clients across Boksburg and Greater Gauteng.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Whether you need a one-time deep clean or regular maintenance, we bring the same
                level of professionalism, efficiency, and attention to detail to every project.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="text-center p-6 bg-gradient-to-br from-blue-50 to-gray-50 rounded-xl shadow-md hover:shadow-xl transition-all"
              >
                <feature.icon className="text-blue-600 mx-auto mb-4" size={48} />
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-blue-600 to-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Why Choose Us?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div>
              <div className="text-5xl font-bold mb-2">4.4★</div>
              <p className="text-lg">Average Rating</p>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">7+</div>
              <p className="text-lg">Happy Customers</p>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">100%</div>
              <p className="text-lg">Satisfaction Focused</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
