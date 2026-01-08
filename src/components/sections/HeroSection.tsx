import { Button } from '@/components/ui/button';
import { ArrowDown, Send } from 'lucide-react';

const HeroSection = () => {
  const handleScroll = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-20"
    >
      <div className="container mx-auto px-4 md:px-6 text-center z-10">
        <div className="max-w-4xl mx-auto">
          {/* Greeting */}
          <div className="mb-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <span className="inline-block px-4 py-2 rounded-full glass-card text-sm text-muted-foreground">
              Welcome to my portfolio
            </span>
          </div>

          {/* Main Heading */}
          <h1 
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in"
            style={{ animationDelay: '0.2s' }}
          >
            Hi, I'm{' '}
            <span className="text-gradient text-glow">Sandhiya M</span> 👋
          </h1>

          {/* Tagline */}
          <p 
            className="text-lg md:text-xl lg:text-2xl text-muted-foreground mb-8 animate-fade-in"
            style={{ animationDelay: '0.3s' }}
          >
            <span className="text-foreground">Aspiring Software Developer</span>{' '}
            <span className="text-neural-purple">|</span>{' '}
            Web & Java Enthusiast
          </p>

          {/* Subtitle */}
          <p 
            className="text-base md:text-lg text-muted-foreground/80 mb-12 max-w-2xl mx-auto animate-fade-in"
            style={{ animationDelay: '0.4s' }}
          >
            2nd Year CSE Student passionate about building innovative solutions
            and creating impactful applications
          </p>

          {/* CTA Buttons */}
          <div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in"
            style={{ animationDelay: '0.5s' }}
          >
            <Button
              variant="neural"
              size="xl"
              onClick={() => handleScroll('#projects')}
              className="group"
            >
              View Projects
              <ArrowDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
            </Button>
            <Button
              variant="neural-outline"
              size="xl"
              onClick={() => handleScroll('#contact')}
              className="group"
            >
              Contact Me
              <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Scroll Indicator */}
          <div 
            className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-fade-in"
            style={{ animationDelay: '0.8s' }}
          >
            <div className="flex flex-col items-center gap-2 text-muted-foreground">
              <span className="text-xs uppercase tracking-widest">Scroll</span>
              <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/50 flex justify-center pt-2">
                <div className="w-1.5 h-3 rounded-full bg-primary animate-bounce" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-10 w-20 h-20 rounded-full bg-neural-purple/20 blur-3xl float" />
      <div className="absolute bottom-1/4 right-10 w-32 h-32 rounded-full bg-neural-pink/20 blur-3xl float" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 right-1/4 w-16 h-16 rounded-full bg-neural-cyan/20 blur-3xl float" style={{ animationDelay: '2s' }} />
    </section>
  );
};

export default HeroSection;
