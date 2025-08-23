import { type User, type InsertUser, type Project, type InsertProject, type BlogPost, type InsertBlogPost, type ContactSubmission, type InsertContactSubmission } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getProjects(): Promise<Project[]>;
  getProjectsByCategory(category: string): Promise<Project[]>;
  getFeaturedProjects(): Promise<Project[]>;
  getProject(id: string): Promise<Project | undefined>;
  createProject(project: InsertProject): Promise<Project>;
  
  getBlogPosts(): Promise<BlogPost[]>;
  getPublishedBlogPosts(): Promise<BlogPost[]>;
  getBlogPost(id: string): Promise<BlogPost | undefined>;
  searchBlogPosts(query: string): Promise<BlogPost[]>;
  createBlogPost(post: InsertBlogPost): Promise<BlogPost>;
  
  createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission>;
  getContactSubmissions(): Promise<ContactSubmission[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private projects: Map<string, Project>;
  private blogPosts: Map<string, BlogPost>;
  private contactSubmissions: Map<string, ContactSubmission>;

  constructor() {
    this.users = new Map();
    this.projects = new Map();
    this.blogPosts = new Map();
    this.contactSubmissions = new Map();
    
    // Initialize with sample data
    this.initializeData();
  }

  private initializeData() {
    // Sample projects
    const sampleProjects: InsertProject[] = [
      {
        title: "ModernShop Platform",
        description: "Full-stack e-commerce solution with advanced filtering, payment integration, and admin dashboard.",
        category: "web",
        imageUrl: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        projectUrl: "https://modernshop-demo.com",
        githubUrl: "https://github.com/injamul/modernshop",
        tags: ["React", "E-commerce"],
        featured: true,
      },
      {
        title: "FitTracker App Design",
        description: "Complete UI/UX design for fitness tracking mobile application with intuitive user flow.",
        category: "design",
        imageUrl: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        projectUrl: "https://figma.com/fittracker",
        tags: ["UI/UX", "Mobile"],
        featured: true,
      },
      {
        title: "Creative Agency Website",
        description: "Modern agency website with stunning animations, case studies, and client testimonials.",
        category: "web",
        imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        projectUrl: "https://agency-demo.com",
        githubUrl: "https://github.com/injamul/agency-site",
        tags: ["Vue.js", "Portfolio"],
        featured: true,
      },
      {
        title: "B2B Lead Generation",
        description: "Comprehensive digital marketing campaign that increased lead generation by 300%.",
        category: "marketing",
        imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        tags: ["SEO", "Campaign"],
        featured: false,
      },
      {
        title: "Project Management Tool",
        description: "Collaborative project management platform with real-time updates and team collaboration.",
        category: "web",
        imageUrl: "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        projectUrl: "https://projecttool-demo.com",
        githubUrl: "https://github.com/injamul/project-tool",
        tags: ["Next.js", "SaaS"],
        featured: false,
      },
      {
        title: "TechStart Brand Identity",
        description: "Complete brand identity package including logo design, color palette, and brand guidelines.",
        category: "design",
        imageUrl: "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        tags: ["Branding", "Identity"],
        featured: false,
      },
    ];

    // Sample blog posts
    const sampleBlogPosts: InsertBlogPost[] = [
      {
        title: "React Best Practices for 2024",
        excerpt: "Discover the latest React patterns and best practices that will make your code more maintainable and performant.",
        content: "Full article content here...",
        imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        tags: ["React", "JavaScript"],
        readTime: 5,
        published: true,
      },
      {
        title: "The Future of UX Design",
        excerpt: "Exploring emerging trends in user experience design and how AI is reshaping the design process.",
        content: "Full article content here...",
        imageUrl: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        tags: ["UX", "Design"],
        readTime: 8,
        published: true,
      },
      {
        title: "SEO Strategies That Actually Work",
        excerpt: "Proven SEO techniques and strategies that can help boost your website's search engine rankings.",
        content: "Full article content here...",
        imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        tags: ["SEO", "Marketing"],
        readTime: 6,
        published: true,
      },
    ];

    // Create sample projects
    sampleProjects.forEach(async (project) => {
      await this.createProject(project);
    });

    // Create sample blog posts
    sampleBlogPosts.forEach(async (post) => {
      await this.createBlogPost(post);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getProjects(): Promise<Project[]> {
    return Array.from(this.projects.values()).sort(
      (a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async getProjectsByCategory(category: string): Promise<Project[]> {
    return Array.from(this.projects.values())
      .filter((project) => project.category === category)
      .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }

  async getFeaturedProjects(): Promise<Project[]> {
    return Array.from(this.projects.values())
      .filter((project) => project.featured)
      .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }

  async getProject(id: string): Promise<Project | undefined> {
    return this.projects.get(id);
  }

  async createProject(insertProject: InsertProject): Promise<Project> {
    const id = randomUUID();
    const project: Project = { 
      ...insertProject, 
      id, 
      createdAt: new Date()
    };
    this.projects.set(id, project);
    return project;
  }

  async getBlogPosts(): Promise<BlogPost[]> {
    return Array.from(this.blogPosts.values()).sort(
      (a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async getPublishedBlogPosts(): Promise<BlogPost[]> {
    return Array.from(this.blogPosts.values())
      .filter((post) => post.published)
      .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }

  async getBlogPost(id: string): Promise<BlogPost | undefined> {
    return this.blogPosts.get(id);
  }

  async searchBlogPosts(query: string): Promise<BlogPost[]> {
    const lowerQuery = query.toLowerCase();
    return Array.from(this.blogPosts.values())
      .filter((post) => 
        post.published &&
        (post.title.toLowerCase().includes(lowerQuery) ||
         post.excerpt.toLowerCase().includes(lowerQuery) ||
         post.content.toLowerCase().includes(lowerQuery) ||
         post.tags.some(tag => tag.toLowerCase().includes(lowerQuery)))
      )
      .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }

  async createBlogPost(insertPost: InsertBlogPost): Promise<BlogPost> {
    const id = randomUUID();
    const post: BlogPost = { 
      ...insertPost, 
      id, 
      createdAt: new Date()
    };
    this.blogPosts.set(id, post);
    return post;
  }

  async createContactSubmission(insertSubmission: InsertContactSubmission): Promise<ContactSubmission> {
    const id = randomUUID();
    const submission: ContactSubmission = { 
      ...insertSubmission, 
      id, 
      createdAt: new Date()
    };
    this.contactSubmissions.set(id, submission);
    return submission;
  }

  async getContactSubmissions(): Promise<ContactSubmission[]> {
    return Array.from(this.contactSubmissions.values()).sort(
      (a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }
}

export const storage = new MemStorage();
