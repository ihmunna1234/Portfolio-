import { Twitter, Linkedin, Github, Dribbble } from "lucide-react";

export function Footer() {
  const services = [
    "Web Development",
    "UI/UX Design", 
    "Digital Marketing",
    "SEO Optimization"
  ];

  const quickLinks = [
    { label: "About Me", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Blog", href: "#blog" },
    { label: "Contact", href: "#contact" }
  ];

  const socialLinks = [
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Github, href: "#", label: "GitHub" },
    { icon: Dribbble, href: "#", label: "Dribbble" },
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId.replace("#", ""));
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-slate-800 border-t border-slate-700 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="text-2xl font-bold gradient-text mb-4" data-testid="text-footer-brand">
              Injamul Hoque
            </div>
            <p className="text-slate-400 mb-4" data-testid="text-footer-description">
              Frontend Developer, Web Designer & Digital Marketer creating exceptional digital experiences.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="text-slate-400 hover:text-primary-500 transition-colors"
                  aria-label={social.label}
                  data-testid={`link-footer-social-${social.label.toLowerCase()}`}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4" data-testid="text-footer-services-title">Services</h4>
            <ul className="space-y-2 text-slate-400">
              {services.map((service, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="hover:text-primary-500 transition-colors"
                    data-testid={`link-footer-service-${service.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4" data-testid="text-footer-links-title">Quick Links</h4>
            <ul className="space-y-2 text-slate-400">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button 
                    onClick={() => scrollToSection(link.href)} 
                    className="hover:text-primary-500 transition-colors text-left"
                    data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4" data-testid="text-footer-contact-title">Get In Touch</h4>
            <div className="space-y-2 text-slate-400">
              <p data-testid="text-footer-email">injamul.hoque@email.com</p>
              <p data-testid="text-footer-phone">+1 (555) 123-4567</p>
              <p data-testid="text-footer-location">New York, NY</p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-slate-700 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-slate-400 text-sm" data-testid="text-footer-copyright">
            © 2024 Injamul Hoque. All rights reserved.
          </div>
          <div className="flex space-x-6 text-sm text-slate-400 mt-4 md:mt-0">
            <a href="#" className="hover:text-primary-500 transition-colors" data-testid="link-footer-privacy">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-primary-500 transition-colors" data-testid="link-footer-terms">
              Terms of Service
            </a>
            <a href="#" className="hover:text-primary-500 transition-colors" data-testid="link-footer-cookies">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
