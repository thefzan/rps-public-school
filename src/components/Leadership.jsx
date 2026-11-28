
import { Quote, UserRound } from "lucide-react";

const Leadership = () => {
  const leaders = [
    {
      name: "Shri Ram Pratap Singh",
      designation: "Founder | Ex. MLA, 301 Gaura",
      image: "/images/founder.jpg",
      message:
        "Education is the foundation of a progressive society. Our vision is to provide children with quality education, strong values and opportunities to build a bright future.",
    },
    {
      name: "Arun Pratap Singh",
      designation: "Director (Dimpal Bhayya)",
      image: "/images/director.jpg",
      message:
        "We believe every child has unique potential. Our aim is to create a supportive environment where students can learn, grow and achieve their dreams.",
    },
    {
      name: "Mr. Mushtaq Ahmad Khan",
      designation: "Principal",
      image: "/images/principal.jpg",
      message:
        "Our focus is on academic excellence, discipline and character development. Together, we strive to make every student's learning journey meaningful.",
    },
  ];

  return (
    <section id="team" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-red-700 font-bold uppercase tracking-widest text-sm">
            Our Guiding Team
          </p>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-2">
            Our <span className="text-red-700">Leadership</span>
          </h2>

          <div className="w-24 h-1.5 bg-yellow-400 mx-auto mt-4 rounded-full"></div>

          <p className="text-gray-600 mt-5 max-w-2xl mx-auto">
            Dedicated leadership and guidance to shape the future
            of our students through quality education and values.
          </p>
        </div>

        {/* Leadership Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {leaders.map((leader, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition duration-300 group"
            >
              {/* Top Decoration */}
              <div className="h-24 bg-red-800 relative">
                <div className="absolute inset-0 bg-gradient-to-r from-red-900 to-red-700"></div>
              </div>

              {/* Profile Image */}
              <div className="relative flex justify-center -mt-16">
                <div className="w-32 h-32 rounded-full border-4 border-white bg-yellow-100 overflow-hidden shadow-lg">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                  <div className="w-full h-full flex items-center justify-center text-red-800">
                    <UserRound size={45} />
                  </div>
                </div>
              </div>

              {/* Profile Content */}
              <div className="text-center px-6 pt-5 pb-8">

                <h3 className="text-xl font-extrabold text-gray-900">
                  {leader.name}
                </h3>

                <p className="text-red-700 font-semibold text-sm mt-2">
                  {leader.designation}
                </p>

                <div className="w-12 h-1 bg-yellow-400 rounded-full mx-auto my-5"></div>

                <Quote
                  size={28}
                  className="text-yellow-500 mx-auto mb-3"
                />

                <p className="text-gray-600 text-sm leading-7">
                  {leader.message}
                </p>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Leadership;
