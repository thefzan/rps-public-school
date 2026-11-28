
import {
  GraduationCap,
  BookOpen,
  Users,
  Award,
  ArrowRight,
} from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: <GraduationCap size={25} />,
      title: "Nursery to Class 8th",
      description: "A strong educational foundation for young learners.",
    },
    {
      icon: <BookOpen size={25} />,
      title: "English Medium",
      description: "Focus on communication and academic excellence.",
    },
    {
      icon: <Users size={25} />,
      title: "Qualified Teachers",
      description: "Dedicated educators supporting every student's growth.",
    },
    {
      icon: <Award size={25} />,
      title: "Holistic Development",
      description: "Learning, discipline, confidence and creativity.",
    },
  ];

  return (
    <section id="about" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">

        {/* Section Heading */}
        <div className="text-center mb-12">
          <p className="text-red-700 font-bold uppercase tracking-widest text-sm">
            Discover Our School
          </p>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-2">
            About <span className="text-red-700">R.P.S Public School</span>
          </h2>

          <div className="w-24 h-1.5 bg-yellow-400 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* About Image */}
          <div className="relative">
            <img
              src="/images/slide-1.jpeg"
              alt="R.P.S Public School"
              className="w-full h-[300px] sm:h-[420px] object-cover rounded-2xl shadow-xl"
            />

            <div className="absolute -bottom-5 -right-3 sm:right-5 bg-yellow-400 p-5 sm:p-6 rounded-xl shadow-lg">
              <h3 className="text-2xl font-extrabold text-red-900">
                R.P.S
              </h3>
              <p className="text-sm font-semibold text-red-900">
                Public School
              </p>
            </div>
          </div>

          {/* About Content */}
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-snug">
              Nurturing Young Minds for a
              <span className="text-red-700"> Brighter Tomorrow</span>
            </h3>

            <p className="text-gray-600 leading-7 mt-5">
              R.P.S Public School is committed to providing a positive
              and supportive learning environment where children can
              develop knowledge, confidence, discipline and good values.
            </p>

            <p className="text-gray-600 leading-7 mt-4">
              With a focus on quality education, experienced guidance
              and overall development, we aim to prepare our students
              for a bright and successful future.
            </p>

            <p className="text-gray-600 leading-7 mt-4">
              We welcome young learners from Nursery to Class 8th
              with an English Medium educational environment.
            </p>

            <a
              href="#facilities"
              className="inline-flex items-center gap-2 mt-7 bg-red-800 hover:bg-red-900 text-white px-6 py-3 rounded-full font-bold transition"
            >
              Explore Our Facilities
              <ArrowRight size={18} />
            </a>
          </div>
        </div>

        {/* Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-20">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="p-6 rounded-xl bg-gray-50 border border-gray-100 hover:border-yellow-400 hover:shadow-lg transition"
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-yellow-400 text-red-900">
                {item.icon}
              </div>

              <h4 className="font-bold text-lg text-gray-900 mt-4">
                {item.title}
              </h4>

              <p className="text-gray-600 text-sm leading-6 mt-2">
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default About;
