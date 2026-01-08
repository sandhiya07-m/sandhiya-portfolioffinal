import { ExternalLink, Github, Shield, Heart, Activity } from 'lucide-react';
import { Button } from '@/components/ui/button';

const projects = [
  {
    title: 'Crime Management System',
    description:
      'A comprehensive crime management application with secure authentication, encrypted data storage, and efficient case tracking capabilities for law enforcement agencies.',
    icon: Shield,
    techStack: ['Java', 'MySQL', 'JDBC', 'Swing'],
    gradient: 'from-neural-purple to-neural-pink',
    features: ['User Authentication', 'Secure Data Storage', 'Case Tracking', 'Report Generation'],
  },
  {
    title: 'Heart Disease Prediction',
    description:
      'Machine learning-based system that predicts heart disease risk using patient health data. Implements multiple ML algorithms for accurate predictions.',
    icon: Heart,
    techStack: ['Python', 'Scikit-learn', 'Pandas', 'NumPy'],
    gradient: 'from-neural-pink to-neural-cyan',
    features: ['Data Analysis', 'ML Algorithms', 'Prediction Model', 'Accuracy Metrics'],
  },
  {
    title: 'Multiple Disease Prediction',
    description:
      'An advanced healthcare prediction system capable of detecting multiple diseases including diabetes, heart disease, and more using machine learning models.',
    icon: Activity,
    techStack: ['Python', 'TensorFlow', 'Flask', 'HTML/CSS'],
    gradient: 'from-neural-cyan to-neural-green',
    features: ['Multi-disease Detection', 'Web Interface', 'Real-time Predictions', 'Health Insights'],
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="section-title">Projects</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A showcase of my work and the problems I've solved
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="glass-card overflow-hidden group hover:scale-[1.02] transition-all duration-500"
            >
              {/* Project Header with Icon */}
              <div className={`h-40 bg-gradient-to-br ${project.gradient} p-6 flex items-center justify-center relative overflow-hidden`}>
                <project.icon className="w-20 h-20 text-background/80 group-hover:scale-110 transition-transform duration-500" />
                {/* Decorative circles */}
                <div className="absolute top-2 right-2 w-16 h-16 rounded-full bg-background/10" />
                <div className="absolute bottom-2 left-2 w-12 h-12 rounded-full bg-background/10" />
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-gradient transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Features */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {project.features.map((feature) => (
                      <span
                        key={feature}
                        className="text-xs px-2 py-1 rounded-full bg-muted text-muted-foreground"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="skill-badge text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <Button variant="neural" size="sm" className="flex-1 gap-2">
                    <Github className="w-4 h-4" />
                    Code
                  </Button>
                  <Button variant="glass" size="sm" className="flex-1 gap-2">
                    <ExternalLink className="w-4 h-4" />
                    Demo
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More */}
        <div className="text-center mt-12">
          <Button variant="neural-outline" size="lg" className="gap-2">
            <Github className="w-5 h-5" />
            View More on GitHub
          </Button>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-1/2 left-10 w-40 h-40 rounded-full bg-neural-purple/10 blur-3xl" />
      <div className="absolute bottom-20 right-10 w-56 h-56 rounded-full bg-neural-pink/10 blur-3xl" />
    </section>
  );
};

export default ProjectsSection;
