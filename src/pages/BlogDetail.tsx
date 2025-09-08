import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, Clock, ArrowLeft, Share2, BookOpen } from "lucide-react";

const BlogDetail = () => {
  const { id } = useParams();

  // Mock blog post data (in real app, this would be fetched based on ID)
  const post = {
    id: 1,
    title: "The Future of AI Agents in Business Automation",
    content: `
      <p>Artificial Intelligence agents are transforming the landscape of business automation at an unprecedented pace. As we move into 2024 and beyond, these intelligent systems are becoming more sophisticated, accessible, and integral to organizational success.</p>

      <h2>What Are AI Agents?</h2>
      <p>AI agents are autonomous software programs that can perceive their environment, make decisions, and take actions to achieve specific goals. Unlike traditional automation tools that follow pre-programmed rules, AI agents can learn, adapt, and improve their performance over time.</p>

      <h2>Key Benefits of AI Agents</h2>
      <ul>
        <li><strong>24/7 Operations:</strong> AI agents work continuously without breaks, ensuring consistent productivity.</li>
        <li><strong>Scalability:</strong> Easily scale operations up or down based on demand without hiring additional staff.</li>
        <li><strong>Accuracy:</strong> Reduce human errors and maintain consistent quality across all tasks.</li>
        <li><strong>Cost Efficiency:</strong> Lower operational costs while increasing overall efficiency.</li>
      </ul>

      <h2>Industry Applications</h2>
      <p>AI agents are being deployed across various industries with remarkable success:</p>
      
      <h3>Customer Service</h3>
      <p>Intelligent chatbots and virtual assistants handle customer inquiries, process requests, and provide 24/7 support with human-like interactions.</p>

      <h3>Finance and Banking</h3>
      <p>AI agents monitor transactions for fraud detection, automate loan processing, and provide personalized financial advice to customers.</p>

      <h3>Healthcare</h3>
      <p>From appointment scheduling to symptom analysis, AI agents are improving patient care and streamlining healthcare operations.</p>

      <h2>The Road Ahead</h2>
      <p>As AI technology continues to evolve, we can expect even more sophisticated capabilities. The integration of large language models, computer vision, and robotics will create AI agents that can handle increasingly complex tasks.</p>

      <p>Organizations that embrace AI agents now will have a significant competitive advantage as these technologies become the standard for business operations.</p>
    `,
    category: "Technology",
    readTime: "5 min read",
    date: "Dec 15, 2024",
    author: "Dr. Sarah Chen",
    authorRole: "AI Research Director"
  };

  const relatedPosts = [
    {
      id: 2,
      title: "Building Your First AI Agent: A Comprehensive Guide",
      category: "Tutorial"
    },
    {
      id: 3,
      title: "AI Ethics and Responsible Agent Development",
      category: "Ethics"
    },
    {
      id: 4,
      title: "Case Study: How Company X Increased Efficiency by 300%",
      category: "Case Study"
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Back Button */}
        <Link to="/blog" className="inline-flex items-center text-muted-foreground hover:text-primary mb-8 transition-colors">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Blog
        </Link>

        {/* Article Header */}
        <header className="mb-12">
          <Badge className="mb-4">{post.category}</Badge>
          <h1 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
            {post.title}
          </h1>
          
          <div className="flex flex-wrap items-center gap-6 text-muted-foreground mb-8">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-accent"></div>
              <div>
                <p className="font-medium text-foreground">{post.author}</p>
                <p className="text-sm">{post.authorRole}</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              <span>{post.date}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>{post.readTime}</span>
            </div>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
            <Button variant="outline" size="sm">
              <BookOpen className="h-4 w-4 mr-2" />
              Save
            </Button>
          </div>
        </header>

        {/* Article Image */}
        <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg mb-12 flex items-center justify-center">
          <div className="text-center">
            <BookOpen className="h-16 w-16 mx-auto mb-4 text-primary" />
            <p className="text-muted-foreground">Article Hero Image</p>
          </div>
        </div>

        {/* Article Content */}
        <article className="prose prose-lg max-w-none mb-16">
          <div 
            className="text-foreground"
            dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, '') }}
            style={{
              lineHeight: '1.7',
            }}
          />
        </article>

        {/* Related Posts */}
        <Card className="bg-gradient-to-br from-card to-card/50">
          <CardContent className="p-8">
            <h3 className="text-2xl font-bold mb-6">Related Articles</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((relatedPost) => (
                <Link
                  key={relatedPost.id}
                  to={`/blog/${relatedPost.id}`}
                  className="block p-4 rounded-lg bg-background/50 hover:bg-background/80 transition-colors"
                >
                  <Badge variant="secondary" className="mb-2">
                    {relatedPost.category}
                  </Badge>
                  <h4 className="font-medium text-sm leading-tight">
                    {relatedPost.title}
                  </h4>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default BlogDetail;