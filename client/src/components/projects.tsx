import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ExternalLink, Github, Palette, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { Project } from "@shared/schema";

export function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");

  const { data: projects, isLoading } = useQuery<Project[]>({
    queryKey: ["/api/projects", activeFilter],
    queryFn: async () => {
      const response = await fetch(`/api/projects${activeFilter !== "all" ? `?category=${activeFilter}` : ""}`);
      if (!response.ok) throw new Error("Failed to fetch projects");
      return response.json();
    },
  });

  const filters = [
    { id: "all", label: "All Projects" },
    { id: "web", label: "Web Development" },
    { id: "design", label: "Design" },
    { id: "marketing", label: "Marketing" },
  ];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "design":
        return Palette;
      case "marketing":
        return BarChart3;
      default:
        return ExternalLink;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "web":
        return "bg-blue-500/20 text-blue-400";
      case "design":
        return "bg-pink-500/20 text-pink-400";
      case "marketing":
        return "bg-amber-500/20 text-amber-400";
      default:
        return "bg-slate-500/20 text-slate-400";
    }
  };

  return (
    <section id="projects" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6" data-testid="text-projects-title">
            Featured Projects
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto mb-8" data-testid="text-projects-description">
            A showcase of my recent work spanning web development, design, and digital marketing campaigns
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {filters.map((filter) => (
              <Button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                variant={activeFilter === filter.id ? "default" : "secondary"}
                className={`px-6 py-2 rounded-full font-medium transition-colors ${
                  activeFilter === filter.id
                    ? "bg-primary-500 text-white"
                    : "bg-slate-800 hover:bg-slate-700"
                }`}
                data-testid={`button-filter-${filter.id}`}
              >
                {filter.label}
              </Button>
            ))}
          </div>
        </div>
        
        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-slate-800 rounded-2xl overflow-hidden">
                <Skeleton className="w-full h-48" />
                <div className="p-6 space-y-4">
                  <div className="flex gap-2">
                    <Skeleton className="h-6 w-16" />
                    <Skeleton className="h-6 w-20" />
                  </div>
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-16 w-full" />
                  <div className="flex justify-between">
                    <Skeleton className="h-8 w-24" />
                    <div className="flex gap-2">
                      <Skeleton className="h-8 w-8" />
                      <Skeleton className="h-8 w-8" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects?.map((project) => (
              <div 
                key={project.id} 
                className="bg-slate-800 rounded-2xl overflow-hidden card-hover"
                data-testid={`card-project-${project.id}`}
              >
                <img 
                  src={project.imageUrl} 
                  alt={project.title}
                  className="w-full h-48 object-cover"
                  data-testid={`img-project-${project.id}`}
                />
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    {project.tags.map((tag, index) => (
                      <span 
                        key={index}
                        className={`px-2 py-1 rounded text-xs font-medium ${getCategoryColor(project.category)}`}
                        data-testid={`tag-project-${tag.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-xl font-semibold mb-2" data-testid={`text-project-title-${project.id}`}>
                    {project.title}
                  </h3>
                  <p className="text-slate-400 mb-4" data-testid={`text-project-description-${project.id}`}>
                    {project.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-primary-500 hover:text-primary-400 font-medium cursor-pointer">
                      View Details
                    </span>
                    <div className="flex space-x-2">
                      {project.projectUrl && (
                        <a 
                          href={project.projectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-400 hover:text-white transition-colors"
                          data-testid={`link-project-external-${project.id}`}
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a 
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-400 hover:text-white transition-colors"
                          data-testid={`link-project-github-${project.id}`}
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        
        <div className="text-center mt-12">
          <Button 
            className="bg-primary-500 hover:bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            data-testid="button-view-all-projects"
          >
            View All Projects
          </Button>
        </div>
      </div>
    </section>
  );
}
