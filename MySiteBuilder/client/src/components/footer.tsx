import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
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
    <footer className="bg-card border-t border-border py-12 px-4 sm:px-6 lg:px-8" data-testid="footer">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <h3 className="text-xl font-bold gradient-text mb-4" data-testid="footer-title">
              Ammar Alghamdi
            </h3>
            <p className="text-muted-foreground mb-4 max-w-md" data-testid="footer-description">
              Aspiring Network/Cloud Engineer crafting seamless experiences with modern technologies
            </p>
            <div className="flex space-x-4" data-testid="footer-social">
              <a 
                href="https://github.com/iammarxg" 
                className="text-muted-foreground hover:text-primary transition-colors"
                data-testid="footer-github"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={20} />
              </a>
              <a 
                href="https://www.linkedin.com/in/ammaralghamdi1/" 
                className="text-muted-foreground hover:text-primary transition-colors"
                data-testid="footer-linkedin"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin size={20} />
              </a>
              <a 
                href="mailto:contact@ermmm.org" 
                className="text-muted-foreground hover:text-primary transition-colors"
                data-testid="footer-email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4" data-testid="footer-links-title">Quick Links</h4>
            <ul className="space-y-2" data-testid="footer-links">
              {[
                { name: 'Home', id: 'home' },
                { name: 'About', id: 'about' },
                { name: 'Resume', id: 'resume' },
                { name: 'Contact', id: 'contact' }
              ].map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollToSection(item.id)}
                    className="text-muted-foreground hover:text-primary transition-colors"
                    data-testid={`footer-link-${item.id}`}
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4" data-testid="footer-services-title">Services</h4>
            <ul className="space-y-2" data-testid="footer-services">
              <li><span className="text-muted-foreground">Web Development</span></li>
              <li><span className="text-muted-foreground">System Admin</span></li>
              <li><span className="text-muted-foreground">UI/UX Design</span></li>
              <li><span className="text-muted-foreground">Consulting</span></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted-foreground text-sm" data-testid="footer-copyright">
            © 2025 Ammar Alghamdi. All rights reserved.
          </p>
          <p className="text-muted-foreground text-sm mt-2 md:mt-0" data-testid="footer-made-with">
            Made with ❤️ and lots of coffee
          </p>
        </div>
      </div>
    </footer>
  );
}
