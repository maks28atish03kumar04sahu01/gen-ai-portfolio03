import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FadeIn } from '@/components/FadeIn';
import { SkillBar, SkillChip } from '@/components/SkillBar';
import { Code, Database, Cloud, Palette, Wrench, Filter } from 'lucide-react';

const skillCategories = [
  {
    id: 'frontend',
    name: 'Frontend',
    icon: Code,
    skills: [
      { name: 'React', level: 95 },
      { name: 'TypeScript', level: 90 },
      { name: 'Next.js', level: 88 },
      { name: 'Vue.js', level: 75 },
      { name: 'CSS/Tailwind', level: 92 },
      { name: 'Framer Motion', level: 85 },
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    icon: Database,
    skills: [
      { name: 'Node.js', level: 90 },
      { name: 'Python', level: 82 },
      { name: 'PostgreSQL', level: 85 },
      { name: 'GraphQL', level: 80 },
      { name: 'MongoDB', level: 78 },
      { name: 'Redis', level: 72 },
    ],
  },
  {
    id: 'devops',
    name: 'DevOps',
    icon: Cloud,
    skills: [
      { name: 'AWS', level: 80 },
      { name: 'Docker', level: 85 },
      { name: 'CI/CD', level: 88 },
      { name: 'Kubernetes', level: 65 },
      { name: 'Terraform', level: 60 },
    ],
  },
  {
    id: 'design',
    name: 'Design',
    icon: Palette,
    skills: [
      { name: 'Figma', level: 90 },
      { name: 'UI/UX Design', level: 85 },
      { name: 'Prototyping', level: 88 },
      { name: 'Design Systems', level: 92 },
      { name: 'Motion Design', level: 75 },
    ],
  },
  {
    id: 'tools',
    name: 'Tools',
    icon: Wrench,
    skills: [
      { name: 'Git', level: 95 },
      { name: 'VS Code', level: 95 },
      { name: 'Storybook', level: 85 },
      { name: 'Jest/Testing', level: 82 },
      { name: 'Webpack/Vite', level: 80 },
    ],
  },
];

const allSkillsFlat = [
  { name: 'JavaScript', level: 'expert' as const },
  { name: 'TypeScript', level: 'expert' as const },
  { name: 'React', level: 'expert' as const },
  { name: 'Next.js', level: 'advanced' as const },
  { name: 'Node.js', level: 'advanced' as const },
  { name: 'Python', level: 'advanced' as const },
  { name: 'SQL', level: 'advanced' as const },
  { name: 'GraphQL', level: 'advanced' as const },
  { name: 'CSS', level: 'expert' as const },
  { name: 'Tailwind', level: 'expert' as const },
  { name: 'Figma', level: 'advanced' as const },
  { name: 'Docker', level: 'intermediate' as const },
  { name: 'AWS', level: 'intermediate' as const },
  { name: 'Git', level: 'expert' as const },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filteredCategories = activeCategory
    ? skillCategories.filter((c) => c.id === activeCategory)
    : skillCategories;

  return (
    <main className="min-h-screen pt-24">
      {/* Hero */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <FadeIn>
            <Badge variant="outline" className="mb-4">Skills</Badge>
            <h1 className="text-4xl md:text-6xl font-display font-bold max-w-4xl">
              Technical expertise &
              <span className="text-gradient-primary"> creative tools</span>
            </h1>
            <p className="text-xl text-muted-foreground mt-4 max-w-2xl">
              A comprehensive overview of my technical skills and the tools I use to bring ideas to life.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Quick Skills */}
      <section className="py-8 border-y border-border bg-card/30">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap gap-3 justify-center">
            {allSkillsFlat.map((skill) => (
              <SkillChip key={skill.name} name={skill.name} level={skill.level} />
            ))}
          </div>
        </div>
      </section>

      {/* Filter */}
      <section className="py-8">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="text-muted-foreground flex items-center gap-2">
              <Filter className="w-4 h-4" /> Filter by:
            </span>
            <Button
              variant={activeCategory === null ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setActiveCategory(null)}
            >
              All
            </Button>
            {skillCategories.map((cat) => (
              <Button
                key={cat.id}
                variant={activeCategory === cat.id ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setActiveCategory(cat.id)}
              >
                <cat.icon className="w-4 h-4 mr-2" />
                {cat.name}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Skill Bars */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            {filteredCategories.map((category, catIndex) => (
              <FadeIn key={category.id} delay={catIndex * 100}>
                <div className="bg-card rounded-xl p-6 border border-border">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <category.icon className="w-5 h-5 text-primary" />
                    </div>
                    <h2 className="text-xl font-display font-semibold">{category.name}</h2>
                  </div>
                  <div className="space-y-5">
                    {category.skills.map((skill, index) => (
                      <FadeIn key={skill.name} delay={(catIndex * 100) + (index * 50)}>
                        <SkillBar name={skill.name} level={skill.level} />
                      </FadeIn>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 bg-card/30 border-t border-border">
        <div className="container mx-auto px-6">
          <FadeIn>
            <h2 className="text-2xl font-display font-bold mb-8 text-center">
              Certifications & Recognition
            </h2>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { title: 'AWS Certified Developer', org: 'Amazon Web Services', year: '2023' },
              { title: 'Google UX Design', org: 'Google', year: '2022' },
              { title: 'Meta Frontend Developer', org: 'Meta', year: '2023' },
            ].map((cert, index) => (
              <FadeIn key={cert.title} delay={index * 100}>
                <div className="p-6 rounded-xl bg-card border border-border text-center hover:border-primary/50 transition-colors">
                  <Badge variant="secondary" className="mb-3">{cert.year}</Badge>
                  <h3 className="font-display font-semibold mb-1">{cert.title}</h3>
                  <p className="text-muted-foreground text-sm">{cert.org}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
