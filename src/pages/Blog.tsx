import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { Calendar, Clock, ArrowRight } from "lucide-react";

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: "The Future of AI Agents in Business Automation",
      excerpt: "Discover how AI agents are revolutionizing business processes and what the future holds for automated workflows.",
      category: "Technology",
      readTime: "5 min read",
      date: "Dec 15, 2024",
      image: "/api/placeholder/400/250"
    },
    {
      id: 2,
      title: "Building Your First AI Agent: A Comprehensive Guide",
      excerpt: "Step-by-step instructions on creating and deploying your first AI agent for maximum business impact.",
      category: "Tutorial",
      readTime: "8 min read",
      date: "Dec 12, 2024",
      image: "/api/placeholder/400/250"
    },
    {
      id: 3,
      title: "AI Ethics and Responsible Agent Development",
      excerpt: "Understanding the ethical implications of AI agents and best practices for responsible development.",
      category: "Ethics",
      readTime: "6 min read",
      date: "Dec 10, 2024",
      image: "/api/placeholder/400/250"
    },
    {
      id: 4,
      title: "Case Study: How Company X Increased Efficiency by 300%",
      excerpt: "Real-world success story showcasing the transformative power of AI agents in enterprise environments.",
      category: "Case Study",
      readTime: "7 min read",
      date: "Dec 8, 2024",
      image: "/api/placeholder/400/250"
    },
    {
      id: 5,
      title: "Machine Learning Models for Agent Intelligence",
      excerpt: "Deep dive into the ML models that power our AI agents and how they continuously learn and improve.",
      category: "Technical",
      readTime: "10 min read",
      date: "Dec 5, 2024",
      image: "/api/placeholder/400/250"
    },
    {
      id: 6,
      title: "Integration Strategies for Enterprise AI Agents",
      excerpt: "Best practices for integrating AI agents into existing enterprise systems and workflows.",
      category: "Enterprise",
      readTime: "9 min read",
      date: "Dec 3, 2024",
      image: "/api/placeholder/400/250"
    }
  ];

  const categories = ["All", "Technology", "Tutorial", "Ethics", "Case Study", "Technical", "Enterprise"];

  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            AI Insights Blog
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Stay updated with the latest trends, tutorials, and insights in AI agent technology.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 justify-center mb-12">
          {categories.map((category) => (
            <Badge
              key={category}
              variant={category === "All" ? "default" : "secondary"}
              className="cursor-pointer hover:bg-primary/20 transition-colors"
            >
              {category}
            </Badge>
          ))}
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <Link key={post.id} to={`/blog/${post.id}`}>
              <Card className="card-hover h-full bg-gradient-to-br from-card to-card/50 border-border/50 overflow-hidden">
                <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  <Badge className="absolute top-4 left-4 bg-primary/90">
                    {post.category}
                  </Badge>
                </div>
                
                <CardHeader>
                  <CardTitle className="text-lg leading-tight hover:text-primary transition-colors">
                    {post.title}
                  </CardTitle>
                  <CardDescription>
                    {post.excerpt}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="pt-0">
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span>{post.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;