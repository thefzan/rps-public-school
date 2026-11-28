import {
  Armchair,
  GraduationCap,
  Droplets,
  Utensils,
  Cctv,
  Bus,
  Trees,
  Monitor,
  Computer,
  Library,
  Fan,
  Languages,
  Zap,
  BookOpen,
} from "lucide-react";

const Facilities = () => {
  const facilities = [
    {
      icon: Armchair,
      title: "Modern Classroom Furniture",
      description:
        "Comfortable and quality furniture for a better classroom learning experience.",
    },
    {
      icon: GraduationCap,
      title: "Qualified Teachers",
      description:
        "Well-qualified and dedicated teachers to guide and inspire students.",
    },
    {
      icon: Droplets,
      title: "Clean Drinking Water",
      description:
        "Safe and clean drinking water facilities for students.",
    },
    {
      icon: Utensils,
      title: "Food Court",
      description:
        "A dedicated space for students to enjoy refreshments.",
    },
    {
      icon: Cctv,
      title: "CCTV Surveillance",
      description:
        "CCTV camera monitoring to support a safer school environment.",
    },
    {
      icon: Bus,
      title: "School Bus Service",
      description:
        "Convenient pickup and drop transportation facilities.",
    },
    {
      icon: Trees,
      title: "Playground",
      description:
        "Open play area for physical activities, games and recreation.",
    },
    {
      icon: Monitor,
      title: "Digital Classrooms",
      description:
        "Technology-supported classrooms for interactive learning.",
    },
    {
      icon: Computer,
      title: "Computer Lab",
      description:
        "Computer learning facilities to develop digital skills.",
    },
    {
      icon: Library,
      title: "School Library",
      description:
        "Books and reading resources to encourage a learning habit.",
    },
    {
      icon: Fan,
      title: "Comfortable Classrooms",
      description:
        "Fans and coolers to provide a comfortable learning environment.",
    },
    {
      icon: Zap,
      title: "Power Backup",
      description:
        "Generator and power backup facility for uninterrupted activities.",
    },
    {
      icon: Languages,
      title: "Sanskrit Classes",
      description:
        "Opportunities to learn Sanskrit and understand its rich heritage.",
    },
    {
      icon: BookOpen,
      title: "Arabic Classes",
      description:
        "Special classes to develop basic Arabic language skills.",
    },
  ];

  return (
    <section
      id="facilities"
      className="py-16 sm:py-20 bg-gray-50"
    >
      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-red-700 font-bold uppercase tracking-widest text-sm">
            What We Offer
          </p>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-2">
            Our School <span className="text-red-700">Facilities</span>
          </h2>

          <div className="w-24 h-1.5 bg-yellow-400 mx-auto mt-4 rounded-full"></div>

          <p className="text-gray-600 mt-5 leading-7">
            We provide a supportive and well-equipped environment
            where students can learn, explore, play and grow.
          </p>
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

          {facilities.map((facility, index) => {
            const Icon = facility.icon;

            return (
              <div
                key={index}
                className="group bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 hover:border-yellow-400 transition-all duration-300"
              >
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-yellow-100 text-red-800 flex items-center justify-center group-hover:bg-red-800 group-hover:text-white transition-colors duration-300">
                  <Icon size={28} strokeWidth={1.8} />
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-gray-900 mt-5">
                  {facility.title}
                </h3>

                <p className="text-sm text-gray-600 leading-6 mt-3">
                  {facility.description}
                </p>

                <div className="w-10 h-1 bg-yellow-400 rounded-full mt-5 group-hover:w-20 transition-all duration-300"></div>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
};

export default Facilities;
