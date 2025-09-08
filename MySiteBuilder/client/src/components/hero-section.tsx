import { Github, Linkedin, Mail } from "lucide-react";

export default function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section 
      id="home" 
      className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden"
      data-testid="hero-section"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5"></div>
      <div className="max-w-4xl mx-auto text-center z-10">
        
        <h1 className="text-4xl md:text-6xl font-bold mb-6" data-testid="hero-title">
          Hi, I'm <span className="gradient-text">Ammar Alghamdi</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed" data-testid="hero-description">
          Aspiring Network/Cloud Engineer crafting seamless experiences with modern technologies
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <button
            onClick={() => scrollToSection('resume')}
            className="bg-primary text-primary-foreground px-8 py-4 rounded-lg font-medium hover:bg-primary/90 transition-all transform hover:scale-105"
            data-testid="button-view-resume"
          >
            View My Resume
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="bg-secondary text-secondary-foreground px-8 py-4 rounded-lg font-medium hover:bg-secondary/80 transition-all transform hover:scale-105 border border-border"
            data-testid="button-contact"
          >
            Get In Touch
          </button>
        </div>
        
        <div className="flex justify-center space-x-6" data-testid="social-links">
          <a 
            href="https://github.com/iammarxg" 
            className="text-muted-foreground hover:text-primary transition-colors transform hover:scale-110"
            data-testid="link-github"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github size={24} />
          </a>
          <a 
            href="https://www.linkedin.com/in/ammaralghamdi1/" 
            className="text-muted-foreground hover:text-primary transition-colors transform hover:scale-110"
            data-testid="link-linkedin"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Linkedin size={24} />
          </a>
          <a 
            href="mailto:contact@ermmm.org" 
            className="text-muted-foreground hover:text-primary transition-colors transform hover:scale-110"
            data-testid="link-email"
          >
            <Mail size={24} />
          </a>
        </div>
      </div>
    </section>
  );
}
