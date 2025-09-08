import { useState } from "react";
import { ExternalLink, Github, Palette } from "lucide-react";

type ProjectCategory = 'all' | 'web' | 'mobile' | 'design';

interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  category: 'web' | 'mobile' | 'design';
  technologies: string[];
  liveUrl?: string;
  codeUrl?: string;
  designUrl?: string;
}

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');

  const projects: Project[] = [
    {
      id: '1',
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with React, Node.js, and Stripe integration',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400',
      category: 'web',
      technologies: ['React', 'Node.js', 'MongoDB'],
      liveUrl: '#',
      codeUrl: '#'
    },
    {
      id: '2',
      title: 'Task Manager App',
      description: 'Cross-platform mobile app for productivity and task management',
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400',
      category: 'mobile',
      technologies: ['React Native', 'Firebase', 'Redux'],
      liveUrl: '#',
      codeUrl: '#'
    },
    {
      id: '3',
      title: 'Analytics Dashboard',
      description: 'Real-time analytics dashboard with interactive charts and data visualization',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400',
      category: 'web',
      technologies: ['Vue.js', 'D3.js', 'Python'],
      liveUrl: '#',
      codeUrl: '#'
    },
    {
      id: '4',
      title: 'Brand Identity Design',
      description: 'Complete brand identity and UI/UX design for a fintech startup',
      image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400',
      category: 'design',
      technologies: ['Figma', 'Adobe XD', 'Prototyping'],
      designUrl: '#'
    },
    {
      id: '5',
      title: 'Social Media Platform',
      description: 'A modern social platform with real-time messaging and content sharing',
      image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400',
      category: 'web',
      technologies: ['Next.js', 'Socket.io', 'PostgreSQL'],
      liveUrl: '#',
      codeUrl: '#'
    },
    {
      id: '6',
      title: 'Fitness Tracker',
      description: 'Health and fitness tracking app with workout plans and progress monitoring',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400',
      category: 'mobile',
      technologies: ['Flutter', 'Dart', 'SQLite'],
      liveUrl: '#',
      codeUrl: '#'
    }
  ];

  const filteredProjects = activeCategory === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  const categories = [
    { id: 'all', name: 'All' },
    { id: 'web', name: 'Web Apps' },
    { id: 'mobile', name: 'Mobile' },
    { id: 'design', name: 'Design' }
  ] as const;

  return (
    <section 
      id="projects" 
      className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50"
      data-testid="projects-section"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="projects-title">
            Featured Projects
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8" data-testid="projects-subtitle">
            A collection of projects that showcase my skills and passion for creating innovative solutions
          </p>
          
          {/* Project Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-2 mb-8" data-testid="project-filters">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`filter-btn px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === category.id
                    ? 'active bg-primary text-primary-foreground'
                    : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                }`}
                data-testid={`filter-${category.id}`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" data-testid="projects-grid">
          {filteredProjects.map((project) => (
            <div 
              key={project.id}
              className="project-card glass-card rounded-2xl overflow-hidden opacity-0 translate-y-5 animate-in slide-in-from-bottom-5 fade-in duration-500"
              style={{ animationDelay: `${filteredProjects.indexOf(project) * 100}ms` }}
              data-testid={`project-card-${project.id}`}
            >
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-48 object-cover" 
                data-testid={`project-image-${project.id}`}
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2" data-testid={`project-title-${project.id}`}>
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4 text-sm" data-testid={`project-description-${project.id}`}>
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4" data-testid={`project-technologies-${project.id}`}>
                  {project.technologies.map((tech) => (
                    <span 
                      key={tech}
                      className="bg-primary/20 text-primary px-2 py-1 rounded text-xs"
                      data-testid={`project-tech-${project.id}-${tech.toLowerCase()}`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex space-x-4">
                  {project.liveUrl && (
                    <a 
                      href={project.liveUrl}
                      className="text-primary hover:text-primary/80 transition-colors flex items-center gap-1"
                      data-testid={`project-live-link-${project.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink size={16} /> Live Demo
                    </a>
                  )}
                  {project.codeUrl && (
                    <a 
                      href={project.codeUrl}
                      className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
                      data-testid={`project-code-link-${project.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github size={16} /> Code
                    </a>
                  )}
                  {project.designUrl && (
                    <a 
                      href={project.designUrl}
                      className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
                      data-testid={`project-design-link-${project.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Palette size={16} /> Design
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <a 
            href="https://github.com" 
            className="bg-secondary text-secondary-foreground px-8 py-4 rounded-lg font-medium hover:bg-secondary/80 transition-all transform hover:scale-105 border border-border inline-flex items-center gap-2"
            data-testid="button-view-all-projects"
            target="_blank"
            rel="noopener noreferrer"
          >
            View All Projects <ExternalLink size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
