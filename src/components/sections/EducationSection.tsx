import { GraduationCap, Calendar, Award } from 'lucide-react';

const EducationSection = () => {
  return (
    <section id="education" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="section-title">Education</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            My academic journey and achievements
          </p>
        </div>

        {/* Education Card */}
        <div className="max-w-3xl mx-auto">
          <div className="glass-card p-8 md:p-12 relative overflow-hidden">
            {/* Decorative gradient */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-neural-purple/30 to-neural-pink/30 blur-2xl" />
            
            <div className="relative z-10">
              {/* University Icon */}
              <div className="flex items-center justify-center mb-8">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-neural-purple to-neural-pink flex items-center justify-center">
                  <GraduationCap className="w-10 h-10 text-background" />
                </div>
              </div>

              {/* Degree Info */}
              <div className="text-center mb-8">
                <h3 className="text-2xl md:text-3xl font-bold text-gradient mb-3">
                  B.E Computer Science and Design
                </h3>
                <p className="text-lg text-muted-foreground">
                  Pursuing excellence in technology and innovation
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="glass-card p-6 text-center">
                  <Calendar className="w-6 h-6 text-primary mx-auto mb-3" />
                  <p className="text-sm text-muted-foreground mb-1">Year</p>
                  <p className="text-xl font-bold text-foreground">2nd Year</p>
                </div>
                <div className="glass-card p-6 text-center">
                  <Award className="w-6 h-6 text-primary mx-auto mb-3" />
                  <p className="text-sm text-muted-foreground mb-1">CGPA</p>
                  <p className="text-xl font-bold text-gradient">7.7</p>
                </div>
                <div className="glass-card p-6 text-center">
                  <GraduationCap className="w-6 h-6 text-primary mx-auto mb-3" />
                  <p className="text-sm text-muted-foreground mb-1">Status</p>
                  <p className="text-xl font-bold text-foreground">Undergraduate</p>
                </div>
              </div>

              {/* Coursework */}
              <div className="text-center">
                <h4 className="text-lg font-semibold mb-4 text-foreground">
                  Relevant Coursework
                </h4>
                <div className="flex flex-wrap justify-center gap-3">
                  {[
                    'Data Structures',
                    'Algorithms',
                    'Database Management',
                    'Web Development',
                    'Object-Oriented Programming',
                    'Computer Networks',
                  ].map((course) => (
                    <span key={course} className="skill-badge">
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-1/3 right-0 w-48 h-48 rounded-full bg-neural-cyan/10 blur-3xl" />
    </section>
  );
};

export default EducationSection;
