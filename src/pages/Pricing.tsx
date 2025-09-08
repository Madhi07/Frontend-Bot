import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, X, Star, Zap } from "lucide-react";
import { Link } from "react-router-dom";

const Pricing = () => {
  const plans = [
    {
      name: "Starter",
      description: "Perfect for small teams getting started with AI agents",
      price: "29",
      period: "month",
      popular: false,
      features: [
        "Up to 5 AI agents",
        "10,000 monthly tasks",
        "Basic integrations",
        "Email support",
        "API access",
        "Standard security"
      ],
      notIncluded: [
        "Advanced analytics",
        "Custom models",
        "Priority support"
      ]
    },
    {
      name: "Professional",
      description: "Ideal for growing businesses that need more power",
      price: "99",
      period: "month",
      popular: true,
      features: [
        "Up to 25 AI agents",
        "100,000 monthly tasks",
        "Advanced integrations",
        "Priority support",
        "Custom workflows",
        "Advanced analytics",
        "Team collaboration",
        "Enhanced security"
      ],
      notIncluded: [
        "Custom models",
        "Dedicated support"
      ]
    },
    {
      name: "Enterprise",
      description: "For large organizations with custom requirements",
      price: "Custom",
      period: "contact us",
      popular: false,
      features: [
        "Unlimited AI agents",
        "Unlimited monthly tasks",
        "Custom integrations",
        "Dedicated support",
        "Custom AI models",
        "Advanced security & compliance",
        "SLA guarantees",
        "On-premise deployment",
        "Custom training"
      ],
      notIncluded: []
    }
  ];

  const faqs = [
    {
      question: "Can I change my plan anytime?",
      answer: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately."
    },
    {
      question: "What happens if I exceed my task limit?",
      answer: "We'll notify you when you're close to your limit. You can upgrade or purchase additional tasks as needed."
    },
    {
      question: "Do you offer a free trial?",
      answer: "Yes, all plans come with a 14-day free trial. No credit card required to start."
    },
    {
      question: "Is there a setup fee?",
      answer: "No setup fees. You only pay for your chosen plan, and you can cancel anytime."
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Star className="h-4 w-4 mr-2 text-primary" />
            <span className="text-sm font-medium text-primary">Simple, Transparent Pricing</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Choose Your
            <span className="gradient-text block">Perfect Plan</span>
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Start free, scale as you grow. No hidden fees, no surprises.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative card-hover ${
                plan.popular 
                  ? 'border-primary/50 bg-gradient-to-br from-primary/5 to-accent/5' 
                  : 'bg-gradient-to-br from-card to-card/50 border-border/50'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-gradient-to-r from-primary to-accent text-white">
                    Most Popular
                  </Badge>
                </div>
              )}
              
              <CardHeader className="pb-4">
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <CardDescription className="text-base">
                  {plan.description}
                </CardDescription>
                
                <div className="pt-4">
                  {plan.price === "Custom" ? (
                    <div className="text-3xl font-bold gradient-text">Custom</div>
                  ) : (
                    <div className="flex items-baseline">
                      <span className="text-4xl font-bold gradient-text">${plan.price}</span>
                      <span className="text-muted-foreground ml-2">/{plan.period}</span>
                    </div>
                  )}
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {/* Features */}
                <div className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center">
                      <Check className="h-4 w-4 text-primary mr-3 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                  
                  {plan.notIncluded.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center opacity-50">
                      <X className="h-4 w-4 text-muted-foreground mr-3 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <div className="pt-6">
                  <Link to="/signup">
                    <Button 
                      variant={plan.popular ? "primary" : "outline"} 
                      className="w-full btn-ripple"
                      size="lg"
                    >
                      {plan.price === "Custom" ? "Contact Sales" : "Start Free Trial"}
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">
            Frequently Asked Questions
          </h2>
          
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <Card key={index} className="bg-gradient-to-br from-card to-card/50">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-2 text-lg">{faq.question}</h3>
                  <p className="text-muted-foreground">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-20">
          <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
            <CardContent className="p-12">
              <Zap className="h-12 w-12 mx-auto mb-6 text-primary" />
              <h2 className="text-3xl font-bold mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Join thousands of companies already using our AI agents to transform their business operations.
              </p>
              <Link to="/signup">
                <Button variant="primary" size="lg" className="btn-ripple glow-primary">
                  Start Your Free Trial
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Pricing;