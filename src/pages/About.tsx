import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FadeIn } from '@/components/FadeIn';
import { Carousel } from '@/components/Carousel';
import { Briefcase, GraduationCap, Heart, Target, Lightbulb, Users } from 'lucide-react';

import aboutImage from '@/assets/about-portrait.jpg';
import heroImage from '@/assets/hero-portrait.jpg';

const timeline = [
  {
    type: 'work',
    title: 'Senior Frontend Developer',
    company: 'Tech Innovators Inc.',
    period: '2021 - Present',
    description: 'Leading frontend architecture and mentoring junior developers.',
  },
  {
    type: 'work',
    title: 'Full Stack Developer',
    company: 'Digital Agency Co.',
    period: '2018 - 2021',
    description: 'Built scalable web applications for Fortune 500 clients.',
  },
  {
    type: 'education',
    title: 'M.S. Computer Science',
    company: 'Stanford University',
    period: '2016 - 2018',
    description: 'Specialized in Human-Computer Interaction and Machine Learning.',
  },
  {
    type: 'education',
    title: 'B.S. Software Engineering',
    company: 'MIT',
    period: '2012 - 2016',
    description: 'Dean\'s List, Hackathon Winner, Research Assistant.',
  },
];

const values = [
  {
    icon: Target,
    title: 'Excellence',
    description: 'Every pixel matters. I strive for perfection in every project.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'Pushing boundaries with creative solutions and emerging technologies.',
  },
  {
    icon: Users,
    title: 'Collaboration',
    description: 'The best results come from working together with clients and teams.',
  },
  {
    icon: Heart,
    title: 'Passion',
    description: 'I genuinely love what I do, and it shows in my work.',
  },
];

const galleryImages = [heroImage, aboutImage, heroImage];

export default function About() {
  return (
    <main className="min-h-screen pt-24">
      {/* Hero */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <FadeIn>
            <Badge variant="outline" className="mb-4">About Me</Badge>
            <h1 className="text-4xl md:text-6xl font-display font-bold max-w-4xl">
              Crafting digital experiences with
              <span className="text-gradient-primary"> passion</span> and
              <span className="text-gradient-accent"> precision</span>
            </h1>
          </FadeIn>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Left: Story */}
            <div className="space-y-8">
              <FadeIn>
                <h2 className="text-2xl font-display font-semibold mb-4">My Story</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Hello! I'm a creative developer and designer with over 8 years of experience 
                    building digital products that people love. My journey started with a curiosity 
                    about how things work on the internet, which quickly turned into a passion for 
                    creating them.
                  </p>
                  <p>
                    I believe in the power of thoughtful design and clean code to solve real problems. 
                    Whether it's a startup MVP or an enterprise application, I bring the same level 
                    of dedication and attention to detail to every project.
                  </p>
                  <p>
                    When I'm not coding, you'll find me exploring new technologies, contributing to 
                    open-source projects, or sharing knowledge through articles and mentoring.
                  </p>
                </div>
              </FadeIn>

              {/* Timeline */}
              <FadeIn delay={200}>
                <h2 className="text-2xl font-display font-semibold mb-6">Experience & Education</h2>
                <div className="space-y-6">
                  {timeline.map((item, index) => (
                    <div
                      key={index}
                      className="relative pl-8 pb-6 border-l-2 border-border last:border-l-0 last:pb-0"
                    >
                      <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-card border-2 border-primary flex items-center justify-center">
                        {item.type === 'work' ? (
                          <Briefcase className="w-3 h-3 text-primary" />
                        ) : (
                          <GraduationCap className="w-3 h-3 text-primary" />
                        )}
                      </div>
                      <div className="bg-card rounded-lg p-4 border border-border hover:border-primary/50 transition-colors">
                        <div className="flex flex-wrap justify-between items-start gap-2 mb-2">
                          <h3 className="font-display font-semibold">{item.title}</h3>
                          <Badge variant="secondary">{item.period}</Badge>
                        </div>
                        <p className="text-primary text-sm mb-2">{item.company}</p>
                        <p className="text-muted-foreground text-sm">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </FadeIn>
            </div>

            {/* Right: Gallery & Values */}
            <div className="space-y-12">
              <FadeIn delay={100} direction="left">
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-accent/20 rounded-3xl blur-2xl opacity-40" />
                  <div className="relative rounded-2xl overflow-hidden border border-border">
                    <img
                      src={aboutImage}
                      alt="Working at my desk"
                      className="w-full h-auto object-cover"
                    />
                  </div>
                </div>

                {/* Mini gallery */}
                <div className="grid grid-cols-3 gap-4 mt-6">
                  {galleryImages.map((img, index) => (
                    <div
                      key={index}
                      className="aspect-square rounded-lg overflow-hidden border border-border hover:border-primary/50 transition-all hover:scale-105"
                    >
                      <img
                        src={img}
                        alt={`Gallery image ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </FadeIn>

              {/* Values */}
              <FadeIn delay={300}>
                <h2 className="text-2xl font-display font-semibold mb-6">My Values</h2>
                <div className="grid grid-cols-2 gap-4">
                  {values.map((value, index) => (
                    <div
                      key={index}
                      className="p-4 rounded-xl bg-card border border-border hover:border-primary/50 transition-all group"
                    >
                      <value.icon className="w-8 h-8 text-primary mb-3 group-hover:scale-110 transition-transform" />
                      <h3 className="font-display font-semibold mb-1">{value.title}</h3>
                      <p className="text-muted-foreground text-sm">{value.description}</p>
                    </div>
                  ))}
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-card/50 border-t border-border">
        <div className="container mx-auto px-6 text-center">
          <FadeIn>
            <h2 className="text-3xl font-display font-bold mb-4">
              Want to work together?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              I'm always open to discussing new projects and creative ideas.
            </p>
            <Button variant="hero" size="lg" asChild>
              <Link to="/contact">Get in Touch</Link>
            </Button>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
