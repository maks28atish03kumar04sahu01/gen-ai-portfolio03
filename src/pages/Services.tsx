import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FadeIn } from '@/components/FadeIn';
import { Check, ArrowRight, Code, Palette, Users, Lightbulb } from 'lucide-react';

const services = [
  {
    id: 'frontend',
    icon: Code,
    title: 'Frontend Development',
    description: 'High-performance, accessible web applications built with modern frameworks.',
    features: [
      'React, Next.js, Vue.js development',
      'Responsive & mobile-first design',
      'Performance optimization',
      'Accessibility compliance (WCAG)',
      'Testing & documentation',
    ],
    pricing: {
      starter: { price: '$2,500', duration: 'per project', description: 'Simple landing pages & small apps' },
      professional: { price: '$8,000', duration: 'per project', description: 'Complex web applications' },
      enterprise: { price: 'Custom', duration: 'contact', description: 'Large-scale enterprise solutions' },
    },
    popular: true,
  },
  {
    id: 'design',
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Beautiful, intuitive interfaces that users love and businesses trust.',
    features: [
      'User research & personas',
      'Wireframing & prototyping',
      'Visual design & branding',
      'Design system creation',
      'Usability testing',
    ],
    pricing: {
      starter: { price: '$1,500', duration: 'per project', description: 'Logo & basic UI elements' },
      professional: { price: '$5,000', duration: 'per project', description: 'Full app design with system' },
      enterprise: { price: 'Custom', duration: 'contact', description: 'Complete brand overhaul' },
    },
    popular: false,
  },
  {
    id: 'consulting',
    icon: Lightbulb,
    title: 'Technical Consulting',
    description: 'Strategic guidance for teams and organizations building digital products.',
    features: [
      'Architecture review & planning',
      'Technology stack selection',
      'Code review & best practices',
      'Team training & workshops',
      'Performance audits',
    ],
    pricing: {
      starter: { price: '$200', duration: 'per hour', description: 'One-off consultations' },
      professional: { price: '$1,500', duration: 'per day', description: 'Deep-dive sessions' },
      enterprise: { price: '$8,000', duration: 'per month', description: 'Ongoing advisory retainer' },
    },
    popular: false,
  },
  {
    id: 'mentoring',
    icon: Users,
    title: 'Mentorship',
    description: 'One-on-one guidance to accelerate your growth as a developer.',
    features: [
      'Career path planning',
      'Code reviews & feedback',
      'Interview preparation',
      'Portfolio review',
      'Weekly 1:1 sessions',
    ],
    pricing: {
      starter: { price: '$100', duration: 'per session', description: 'Individual sessions' },
      professional: { price: '$350', duration: 'per month', description: '4 sessions/month' },
      enterprise: { price: '$800', duration: 'per month', description: 'Unlimited access' },
    },
    popular: false,
  },
];

export default function Services() {
  return (
    <main className="min-h-screen pt-24">
      {/* Hero */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <FadeIn>
            <Badge variant="outline" className="mb-4">Services</Badge>
            <h1 className="text-4xl md:text-6xl font-display font-bold max-w-4xl">
              How I can help your
              <span className="text-gradient-primary"> business grow</span>
            </h1>
            <p className="text-xl text-muted-foreground mt-4 max-w-2xl">
              From concept to launch, I offer comprehensive digital services tailored to your needs.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <FadeIn key={service.id} delay={index * 100}>
                <div className={`relative rounded-2xl bg-card border p-8 transition-all duration-300 hover:shadow-glow ${
                  service.popular ? 'border-primary' : 'border-border hover:border-primary/50'
                }`}>
                  {service.popular && (
                    <Badge className="absolute -top-3 left-8 bg-primary">Most Popular</Badge>
                  )}

                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <service.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-display font-bold">{service.title}</h2>
                      <p className="text-muted-foreground mt-1">{service.description}</p>
                    </div>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Pricing tiers */}
                  <div className="grid grid-cols-3 gap-3 mb-6">
                    {Object.entries(service.pricing).map(([tier, info]) => (
                      <div
                        key={tier}
                        className="p-3 rounded-lg bg-secondary/50 text-center"
                      >
                        <p className="text-xs text-muted-foreground capitalize mb-1">{tier}</p>
                        <p className="font-display font-bold text-lg">{info.price}</p>
                        <p className="text-xs text-muted-foreground">{info.duration}</p>
                      </div>
                    ))}
                  </div>

                  <Button variant={service.popular ? 'hero' : 'outline'} className="w-full" asChild>
                    <Link to="/contact" className="gap-2">
                      Book a Call <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 bg-card/30 border-t border-border">
        <div className="container mx-auto px-6">
          <FadeIn className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold">How We Work Together</h2>
            <p className="text-muted-foreground mt-2">A simple, transparent process</p>
          </FadeIn>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Discovery', description: 'We discuss your goals, challenges, and vision for the project.' },
              { step: '02', title: 'Proposal', description: 'I provide a detailed plan, timeline, and transparent pricing.' },
              { step: '03', title: 'Execution', description: 'Regular updates and collaboration throughout development.' },
              { step: '04', title: 'Launch', description: 'Thorough testing, deployment, and post-launch support.' },
            ].map((item, index) => (
              <FadeIn key={item.step} delay={index * 100}>
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center mx-auto mb-4">
                    <span className="text-xl font-display font-bold text-primary">{item.step}</span>
                  </div>
                  <h3 className="font-display font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container mx-auto px-6 text-center">
          <FadeIn>
            <h2 className="text-3xl font-display font-bold mb-4">
              Ready to get started?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Let's discuss your project and find the perfect solution for your needs.
            </p>
            <Button variant="hero" size="lg" asChild>
              <Link to="/contact">Schedule a Free Consultation</Link>
            </Button>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
