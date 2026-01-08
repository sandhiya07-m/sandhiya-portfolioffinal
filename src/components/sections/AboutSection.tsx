import { User, Heart, Code, Lightbulb } from 'lucide-react';

const highlights = [
  {
    icon: User,
    title: 'CSE Student',
    description: '2nd Year undergraduate pursuing B.E in Computer Science & Design',
  },
  {
    icon: Code,
    title: 'Web Developer',
    description: 'Passionate about creating beautiful and functional web applications',
  },
  {
    icon: Heart,
    title: 'Healthcare Tech',
    description: 'Interested in leveraging technology for healthcare solutions',
  },
  {
    icon: Lightbulb,
    title: 'Problem Solver',
    description: 'Love tackling complex challenges with innovative approaches',
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="section-title">About Me</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Get to know me better and what drives my passion for technology
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Description */}
          <div className="space-y-6">
            <div className="glass-card p-8">
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Hello! I'm <span className="text-gradient font-semibold">Sandhiya M</span>, 
                a passionate Computer Science and Engineering student currently in my 
                2nd year. I have a deep love for web development and enjoy exploring 
                the endless possibilities that technology offers.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                My journey in programming started with curiosity about how things work, 
                and it has evolved into a genuine passion for creating solutions that 
                make a difference. I'm particularly interested in{' '}
                <span className="text-primary">healthcare applications</span> and 
                believe technology can play a vital role in improving lives.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                When I'm not coding, you'll find me exploring new technologies, 
                contributing to projects, and continuously learning to become a 
                better developer.
              </p>
            </div>
          </div>

          {/* Right Side - Highlights Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {highlights.map((item, index) => (
              <div
                key={item.title}
                className="glass-card p-6 group hover:scale-105 transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-colors">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-foreground">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Decorative gradient */}
      <div className="absolute top-1/2 left-0 w-64 h-64 rounded-full bg-neural-purple/10 blur-3xl -translate-y-1/2" />
    </section>
  );
};

export default AboutSection;
