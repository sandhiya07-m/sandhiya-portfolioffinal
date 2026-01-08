import { Code, Globe, Wrench, Users } from 'lucide-react';

const skillCategories = [
  {
    icon: Code,
    title: 'Programming',
    color: 'from-neural-purple to-neural-pink',
    skills: ['Java', 'Python', 'SQL', 'C'],
  },
  {
    icon: Globe,
    title: 'Web Development',
    color: 'from-neural-pink to-neural-cyan',
    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    icon: Wrench,
    title: 'Tools & Technologies',
    color: 'from-neural-cyan to-neural-green',
    skills: ['Git', 'GitHub', 'VS Code', 'MySQL'],
  },
  {
    icon: Users,
    title: 'Soft Skills',
    color: 'from-neural-green to-neural-blue',
    skills: ['Communication', 'Teamwork', 'Problem Solving', 'Time Management'],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="section-title">Skills</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Technologies and abilities I've developed throughout my journey
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={category.title}
              className="glass-card p-6 group hover:scale-105 transition-all duration-300"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center`}>
                  <category.icon className="w-5 h-5 text-background" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  {category.title}
                </h3>
              </div>

              {/* Skills List */}
              <div className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skill}
                    className="skill-badge block text-center"
                    style={{
                      animationDelay: `${categoryIndex * 0.1 + skillIndex * 0.05}s`,
                    }}
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Skills Banner */}
        <div className="mt-12 glass-card p-8 text-center">
          <p className="text-muted-foreground mb-4">
            Always learning and expanding my skill set
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {['Machine Learning', 'Data Structures', 'Algorithms', 'REST APIs', 'Responsive Design'].map((skill) => (
              <span key={skill} className="skill-badge">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-1/4 right-0 w-48 h-48 rounded-full bg-neural-cyan/10 blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-32 h-32 rounded-full bg-neural-pink/10 blur-3xl" />
    </section>
  );
};

export default SkillsSection;
