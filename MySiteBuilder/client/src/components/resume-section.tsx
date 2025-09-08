import { Download } from "lucide-react";

interface Experience {
  title: string;
  company: string;
  period: string;
  description: string;
  technologies: string[];
  borderColor: string;
}

interface Certification {
  title: string;
  issuer: string;
  year: string;
}

export default function ResumeSection() {
  const experience: Experience[] = [
    {
      title: "Senior Full Stack Developer",
      company: "TechCorp Solutions",
      period: "2022 - Present",
      description: "Lead development of enterprise web applications serving 100K+ users. Architected microservices infrastructure and mentored junior developers.",
      technologies: ["React", "Node.js", "AWS"],
      borderColor: "border-primary"
    },
    {
      title: "Full Stack Developer",
      company: "StartupXYZ",
      period: "2020 - 2022",
      description: "Built scalable web applications from scratch. Implemented CI/CD pipelines and improved application performance by 40%.",
      technologies: ["Vue.js", "Python", "Docker"],
      borderColor: "border-secondary"
    },
    {
      title: "Frontend Developer",
      company: "Digital Agency Pro",
      period: "2019 - 2020",
      description: "Developed responsive websites and web applications for diverse clients. Specialized in modern JavaScript frameworks and UI/UX implementation.",
      technologies: ["JavaScript", "React", "SASS"],
      borderColor: "border-accent"
    }
  ];

  const certifications: Certification[] = [
    {
      title: "AWS Solutions Architect",
      issuer: "Amazon Web Services",
      year: "2023"
    },
    {
      title: "Google Cloud Professional",
      issuer: "Google Cloud Platform",
      year: "2022"
    },
    {
      title: "React Developer Certification",
      issuer: "Meta",
      year: "2021"
    }
  ];

  const handleDownloadResume = () => {
    // In a real application, this would download the actual PDF
    alert("Resume download would start here. Please integrate with actual PDF file.");
  };

  return (
    <section 
      id="resume" 
      className="py-20 px-4 sm:px-6 lg:px-8"
      data-testid="resume-section"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="resume-title">
            Resume
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8" data-testid="resume-subtitle">
            My professional journey and technical expertise
          </p>
          <button 
            onClick={handleDownloadResume}
            className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-all inline-flex items-center gap-2"
            data-testid="button-download-resume"
          >
            <Download size={20} />
            Download PDF
          </button>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Experience */}
          <div>
            <h3 className="text-2xl font-semibold mb-8 gradient-text" data-testid="experience-title">
              Experience
            </h3>
            <div className="space-y-8" data-testid="experience-list">
              {experience.map((job, index) => (
                <div 
                  key={index}
                  className={`glass-card rounded-xl p-6 border-l-4 ${job.borderColor}`}
                  data-testid={`experience-item-${index}`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                    <h4 className="text-lg font-semibold" data-testid={`experience-title-${index}`}>
                      {job.title}
                    </h4>
                    <span className="text-sm text-muted-foreground" data-testid={`experience-period-${index}`}>
                      {job.period}
                    </span>
                  </div>
                  <p className="text-primary font-medium mb-3" data-testid={`experience-company-${index}`}>
                    {job.company}
                  </p>
                  <p className="text-muted-foreground text-sm mb-3" data-testid={`experience-description-${index}`}>
                    {job.description}
                  </p>
                  <div className="flex flex-wrap gap-2" data-testid={`experience-technologies-${index}`}>
                    {job.technologies.map((tech) => (
                      <span 
                        key={tech}
                        className="bg-secondary/50 text-secondary-foreground px-2 py-1 rounded text-xs"
                        data-testid={`experience-tech-${index}-${tech.toLowerCase()}`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Education & Certifications */}
          <div>
            <h3 className="text-2xl font-semibold mb-8 gradient-text" data-testid="education-title">
              Education
            </h3>
            <div className="space-y-8">
              <div 
                className="glass-card rounded-xl p-6 border-l-4 border-primary"
                data-testid="education-item"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                  <h4 className="text-lg font-semibold" data-testid="education-degree">
                    BS Computer Science
                  </h4>
                  <span className="text-sm text-muted-foreground" data-testid="education-period">
                    2015 - 2019
                  </span>
                </div>
                <p className="text-primary font-medium mb-3" data-testid="education-institution">
                  UC Berkeley
                </p>
                <p className="text-muted-foreground text-sm" data-testid="education-description">
                  Graduated Magna Cum Laude. Focused on software engineering, algorithms, and web technologies.
                </p>
              </div>
            </div>
            
            <h3 className="text-2xl font-semibold mb-8 mt-12 gradient-text" data-testid="certifications-title">
              Certifications
            </h3>
            <div className="space-y-4" data-testid="certifications-list">
              {certifications.map((cert, index) => (
                <div 
                  key={index}
                  className="glass-card rounded-xl p-4 flex items-center justify-between"
                  data-testid={`certification-item-${index}`}
                >
                  <div>
                    <h4 className="font-semibold" data-testid={`certification-title-${index}`}>
                      {cert.title}
                    </h4>
                    <p className="text-sm text-muted-foreground" data-testid={`certification-issuer-${index}`}>
                      {cert.issuer}
                    </p>
                  </div>
                  <span className="text-sm text-muted-foreground" data-testid={`certification-year-${index}`}>
                    {cert.year}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
