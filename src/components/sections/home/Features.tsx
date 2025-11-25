'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Zap, Shield, Smartphone, Cloud, Users, BarChart3, ArrowRight } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FEATURES = {
  sectionTitle: 'Why Choose TestSite?',
  sectionSubtitle: 'Everything you need to succeed in the digital world',
  ctaText: 'Get Started Today',
  ctaHref: '/signup',
  features: [
    {
      id: 'lightning-fast',
      icon: 'Zap',
      title: 'Lightning Fast Performance',
      description:
        'Experience blazing-fast load times and seamless interactions with our optimized technology stack.',
      badge: 'Performance',
    },
    {
      id: 'enterprise-security',
      icon: 'Shield',
      title: 'Enterprise-Grade Security',
      description:
        'Your data is protected with bank-level encryption and industry-leading security protocols.',
      badge: 'Security',
    },
    {
      id: 'mobile-first',
      icon: 'Smartphone',
      title: 'Mobile-First Design',
      description:
        'Beautiful, responsive interfaces that work perfectly across all devices and screen sizes.',
      badge: 'Design',
    },
    {
      id: 'cloud-powered',
      icon: 'Cloud',
      title: 'Cloud-Powered Infrastructure',
      description:
        'Scalable cloud architecture ensures your applications run smoothly at any scale.',
      badge: 'Infrastructure',
    },
    {
      id: 'team-collaboration',
      icon: 'Users',
      title: 'Seamless Team Collaboration',
      description: 'Built-in collaboration tools that keep your team connected and productive.',
      badge: 'Collaboration',
    },
    {
      id: 'advanced-analytics',
      icon: 'BarChart3',
      title: 'Advanced Analytics',
      description:
        'Gain deep insights with comprehensive analytics and real-time performance monitoring.',
      badge: 'Analytics',
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

const iconMap = {
  Zap,
  Shield,
  Smartphone,
  Cloud,
  Users,
  BarChart3,
};

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };
  const navigate = useSmartNavigation();

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="features" className="bg-background text-foreground py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 lg:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 lg:mb-6">
            <span data-editable="sectionTitle">{config.sectionTitle}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="sectionSubtitle">{config.sectionSubtitle}</span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3 mb-16">
          {config.features.map((feature, idx) => {
            const IconComponent = iconMap[feature.icon as keyof typeof iconMap];

            return (
              <Card
                key={feature.id}
                className="bg-card text-card-foreground border-border hover:bg-accent/5 transition-all duration-300 group"
              >
                <CardContent className="p-6 lg:p-8">
                  {/* Icon & Badge */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="bg-primary/10 text-primary p-3 rounded-lg group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                      {IconComponent && <IconComponent className="w-6 h-6" />}
                    </div>
                    <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                      <span data-editable={`features[${idx}].badge`}>{feature.badge}</span>
                    </Badge>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl lg:text-2xl font-semibold mb-3">
                    <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    <span data-editable={`features[${idx}].description`}>
                      {feature.description}
                    </span>
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10 rounded-2xl p-8 lg:p-12 border border-border">
            <h3 className="text-2xl lg:text-3xl font-bold mb-4 text-foreground">
              Ready to transform your digital experience?
            </h3>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of satisfied customers who have already revolutionized their workflow
              with our cutting-edge solutions.
            </p>
            <Button
              size="lg"
              onClick={handleCTAClick}
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
              className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 group"
            >
              <span data-editable="ctaText">{config.ctaText}</span>
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
