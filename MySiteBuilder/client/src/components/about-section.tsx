export default function AboutSection() {
  const skills = [
    "React", "TypeScript", "Node.js", "Python", "PostgreSQL", 
    "AWS", "Docker", "GraphQL", "Next.js", "Tailwind CSS"
  ];

  return (
    <section 
      id="about" 
      className="py-12 px-4 sm:px-6 lg:px-8"
      data-testid="about-section"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="about-title">
            About Me
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto" data-testid="about-subtitle">
            Passionate developer with 5+ years of experience creating digital solutions that make a difference
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-semibold mb-6 gradient-text" data-testid="about-story-title">
              My Story
            </h3>
            <p className="text-muted-foreground mb-6 leading-relaxed" data-testid="about-description-1">
              I'm a passionate full-stack developer based in San Francisco, with over 5 years of experience building scalable web applications. I love turning complex problems into simple, beautiful solutions.
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed" data-testid="about-description-2">
              When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, or hiking in the beautiful California mountains.
            </p>
            
            <h4 className="text-lg font-semibold mb-4" data-testid="skills-title">
              Skills & Technologies
            </h4>
            <div className="flex flex-wrap gap-2" data-testid="skills-list">
              {skills.map((skill) => (
                <span 
                  key={skill}
                  className="skill-tag bg-secondary text-secondary-foreground px-3 py-2 rounded-full text-sm font-medium cursor-pointer"
                  data-testid={`skill-${skill.toLowerCase().replace(/\./g, '-')}`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
          
          <div className="glass-card rounded-2xl p-8" data-testid="stats-card">
            <h4 className="text-xl font-semibold mb-6" data-testid="stats-title">
              Quick Stats
            </h4>
            <div className="space-y-6">
              <div className="flex items-center justify-between" data-testid="stat-experience">
                <span className="text-muted-foreground">Years of Experience</span>
                <span className="font-semibold text-primary">5+</span>
              </div>
              <div className="flex items-center justify-between" data-testid="stat-projects">
                <span className="text-muted-foreground">Projects Completed</span>
                <span className="font-semibold text-primary">50+</span>
              </div>
              <div className="flex items-center justify-between" data-testid="stat-clients">
                <span className="text-muted-foreground">Happy Clients</span>
                <span className="font-semibold text-primary">25+</span>
              </div>
              <div className="flex items-center justify-between" data-testid="stat-coffee">
                <span className="text-muted-foreground">Coffee Consumed</span>
                <span className="font-semibold text-primary">∞</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
