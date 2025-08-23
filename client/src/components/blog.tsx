import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import type { BlogPost } from "@shared/schema";

export function Blog() {
  const [searchQuery, setSearchQuery] = useState("");

  const { data: posts, isLoading } = useQuery<BlogPost[]>({
    queryKey: ["/api/blog", searchQuery],
    queryFn: async () => {
      const response = await fetch(`/api/blog${searchQuery ? `?q=${encodeURIComponent(searchQuery)}` : ""}`);
      if (!response.ok) throw new Error("Failed to fetch blog posts");
      return response.json();
    },
  });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <section id="blog" className="py-20 bg-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6" data-testid="text-blog-title">
            Latest Blog Posts
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto mb-8" data-testid="text-blog-description">
            Sharing insights about web development, design trends, and digital marketing strategies
          </p>
          
          <div className="max-w-md mx-auto mb-8">
            <div className="relative">
              <Input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:border-primary-500 focus:outline-none pr-12"
                data-testid="input-blog-search"
              />
              <Search className="absolute right-4 top-3.5 text-slate-400 w-4 h-4" />
            </div>
          </div>
        </div>
        
        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(3)].map((_, i) => (
              <article key={i} className="bg-slate-800 rounded-2xl overflow-hidden">
                <Skeleton className="w-full h-48" />
                <div className="p-6 space-y-4">
                  <div className="flex gap-4">
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-4 w-16" />
                  </div>
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-16 w-full" />
                  <div className="flex justify-between">
                    <div className="flex gap-2">
                      <Skeleton className="h-6 w-16" />
                      <Skeleton className="h-6 w-20" />
                    </div>
                    <Skeleton className="h-6 w-20" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts?.map((post) => (
              <article 
                key={post.id} 
                className="bg-slate-800 rounded-2xl overflow-hidden card-hover"
                data-testid={`card-blog-post-${post.id}`}
              >
                <img 
                  src={post.imageUrl} 
                  alt={post.title}
                  className="w-full h-48 object-cover"
                  data-testid={`img-blog-post-${post.id}`}
                />
                <div className="p-6">
                  <div className="flex items-center gap-4 mb-3 text-sm text-slate-400">
                    <span data-testid={`text-blog-date-${post.id}`}>
                      {formatDate(post.createdAt!.toString())}
                    </span>
                    <span data-testid={`text-blog-read-time-${post.id}`}>
                      {post.readTime} min read
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold mb-3 hover:text-primary-500 transition-colors">
                    <a href="#" data-testid={`link-blog-post-${post.id}`}>
                      {post.title}
                    </a>
                  </h3>
                  <p className="text-slate-400 mb-4" data-testid={`text-blog-excerpt-${post.id}`}>
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex space-x-2">
                      {post.tags.map((tag, index) => (
                        <span 
                          key={index}
                          className="px-2 py-1 bg-primary-500/20 text-primary-400 rounded text-xs"
                          data-testid={`tag-blog-${tag.toLowerCase().replace(/\s+/g, '-')}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <a 
                      href="#" 
                      className="text-primary-500 hover:text-primary-400 font-medium"
                      data-testid={`link-blog-read-more-${post.id}`}
                    >
                      Read More
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
        
        <div className="text-center mt-12">
          <Button 
            className="bg-primary-500 hover:bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            data-testid="button-view-all-posts"
          >
            View All Posts
          </Button>
        </div>
      </div>
    </section>
  );
}
