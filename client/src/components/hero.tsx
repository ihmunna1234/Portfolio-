import { Button } from "@/components/ui/button";

export function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in-up">
            <h1 className="text-5xl lg:text-7xl font-bold mb-6">
              Hi, I'm <span className="gradient-text">Injamul Hoque</span>
            </h1>
            <p className="text-xl lg:text-2xl text-slate-400 mb-8">
              Frontend Developer, Web Designer & Digital Marketer crafting beautiful digital experiences
            </p>
            <div className="flex flex-wrap gap-4 mb-8">
              <span className="px-4 py-2 bg-primary-500/20 text-blue-400 rounded-full text-sm font-medium">
                React & Vue.js
              </span>
              <span className="px-4 py-2 bg-emerald-500/20 text-emerald-400 rounded-full text-sm font-medium">
                UI/UX Design
              </span>
              <span className="px-4 py-2 bg-amber-500/20 text-amber-400 rounded-full text-sm font-medium">
                Digital Marketing
              </span>
            </div>
            <div className="flex space-x-4">
              <Button
                onClick={() => scrollToSection("projects")}
                className="bg-primary-500 hover:bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
                data-testid="button-view-work"
              >
                View My Work
              </Button>
              <Button
                variant="outline"
                onClick={() => scrollToSection("contact")}
                className="border border-slate-600 hover:border-primary-500 px-8 py-3 rounded-lg font-semibold transition-colors"
                data-testid="button-get-in-touch"
              >
                Get In Touch
              </Button>
            </div>
          </div>
          
          <div className="lg:justify-self-end">
            <img 
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Modern developer workspace" 
              className="rounded-2xl shadow-2xl w-full h-auto"
              data-testid="img-hero-workspace"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
