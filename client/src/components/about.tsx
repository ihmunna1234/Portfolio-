import { Code, Palette, TrendingUp } from "lucide-react";

export function About() {
  const stats = [
    { value: "50+", label: "Projects Completed", color: "text-blue-500" },
    { value: "30+", label: "Happy Clients", color: "text-emerald-500" },
    { value: "5+", label: "Years Experience", color: "text-amber-500" },
    { value: "10+", label: "Awards Won", color: "text-pink-500" },
  ];

  const services = [
    {
      icon: Code,
      title: "Frontend Development",
      description: "Building responsive, performant web applications using modern frameworks and best practices.",
      skills: ["React", "Vue.js", "TypeScript", "Tailwind CSS"],
      color: "text-blue-500"
    },
    {
      icon: Palette,
      title: "Web Design",
      description: "Creating beautiful, user-centered designs that enhance user experience and drive engagement.",
      skills: ["Figma", "Adobe XD", "Photoshop", "UI/UX"],
      color: "text-emerald-500"
    },
    {
      icon: TrendingUp,
      title: "Digital Marketing",
      description: "Driving growth through strategic digital marketing campaigns and data-driven optimization.",
      skills: ["SEO", "Google Ads", "Analytics", "Social Media"],
      color: "text-amber-500"
    }
  ];

  return (
    <section id="about" className="py-20 bg-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6" data-testid="text-about-title">About Me</h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto" data-testid="text-about-description">
            Passionate developer with 5+ years of experience creating exceptional digital experiences. 
            I blend technical expertise with creative design to build solutions that matter.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="text-center p-8 bg-slate-800 rounded-2xl card-hover"
              data-testid={`card-service-${service.title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <service.icon className={`mx-auto text-4xl ${service.color} mb-4 w-10 h-10`} />
              <h3 className="text-2xl font-semibold mb-4" data-testid={`text-service-title-${index}`}>
                {service.title}
              </h3>
              <p className="text-slate-400 mb-6" data-testid={`text-service-description-${index}`}>
                {service.description}
              </p>
              <div className="flex flex-wrap gap-2 justify-center">
                {service.skills.map((skill, skillIndex) => (
                  <span 
                    key={skillIndex}
                    className="px-3 py-1 bg-slate-700 rounded-full text-sm"
                    data-testid={`tag-skill-${skill.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div className="grid md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <div key={index} data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}>
              <div className={`text-4xl font-bold ${stat.color} mb-2`} data-testid={`text-stat-value-${index}`}>
                {stat.value}
              </div>
              <div className="text-slate-400" data-testid={`text-stat-label-${index}`}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
