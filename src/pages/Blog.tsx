import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FadeIn } from '@/components/FadeIn';
import { Clock, ArrowRight, Calendar } from 'lucide-react';

import project1 from '@/assets/project-1.jpg';
import project2 from '@/assets/project-2.jpg';
import project3 from '@/assets/project-3.jpg';

const blogPosts = [
  {
    id: 'building-scalable-design-systems',
    title: 'Building Scalable Design Systems with React',
    excerpt: 'Learn how to create a robust design system that scales across multiple products and teams, using React, TypeScript, and Storybook.',
    image: project1,
    category: 'Development',
    readTime: '8 min read',
    date: 'Dec 5, 2024',
    featured: true,
  },
  {
    id: 'future-of-web-development',
    title: 'The Future of Web Development: Trends for 2025',
    excerpt: 'Exploring the emerging technologies and methodologies that will shape how we build for the web in the coming years.',
    image: project2,
    category: 'Insights',
    readTime: '6 min read',
    date: 'Nov 28, 2024',
    featured: true,
  },
  {
    id: 'mastering-css-animations',
    title: 'Mastering CSS Animations for Better UX',
    excerpt: 'A deep dive into performance-optimized animations that enhance user experience without sacrificing speed.',
    image: project3,
    category: 'CSS',
    readTime: '10 min read',
    date: 'Nov 15, 2024',
    featured: false,
  },
  {
    id: 'typescript-best-practices',
    title: 'TypeScript Best Practices for Large Applications',
    excerpt: 'Essential patterns and techniques for maintaining type safety in complex TypeScript codebases.',
    image: project1,
    category: 'TypeScript',
    readTime: '12 min read',
    date: 'Nov 8, 2024',
    featured: false,
  },
  {
    id: 'react-performance-optimization',
    title: 'React Performance Optimization Techniques',
    excerpt: 'Practical strategies to improve the performance of your React applications and deliver better user experiences.',
    image: project2,
    category: 'React',
    readTime: '9 min read',
    date: 'Oct 25, 2024',
    featured: false,
  },
];

interface BlogCardProps {
  post: typeof blogPosts[0];
  featured?: boolean;
}

function BlogCard({ post, featured = false }: BlogCardProps) {
  return (
    <article
      className={`group rounded-xl overflow-hidden bg-card border border-border hover:border-primary/50 transition-all duration-300 ${
        featured ? 'md:flex' : ''
      }`}
    >
      {/* Image */}
      <div className={`relative overflow-hidden ${featured ? 'md:w-1/2' : 'aspect-video'}`}>
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <Badge className="absolute top-4 left-4">{post.category}</Badge>
      </div>

      {/* Content */}
      <div className={`p-6 ${featured ? 'md:w-1/2 md:flex md:flex-col md:justify-center' : ''}`}>
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
          <span className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            {post.date}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {post.readTime}
          </span>
        </div>

        <h3 className={`font-display font-semibold group-hover:text-primary transition-colors ${
          featured ? 'text-2xl mb-3' : 'text-lg mb-2'
        }`}>
          <Link to={`/blog/${post.id}`}>{post.title}</Link>
        </h3>

        <p className="text-muted-foreground line-clamp-2 mb-4">{post.excerpt}</p>

        <Link
          to={`/blog/${post.id}`}
          className="inline-flex items-center text-primary font-medium gap-2 hover:gap-3 transition-all"
        >
          Read Article <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </article>
  );
}

export default function Blog() {
  const featuredPosts = blogPosts.filter((p) => p.featured);
  const regularPosts = blogPosts.filter((p) => !p.featured);

  return (
    <main className="min-h-screen pt-24">
      {/* Hero */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <FadeIn>
            <Badge variant="outline" className="mb-4">Blog</Badge>
            <h1 className="text-4xl md:text-6xl font-display font-bold max-w-4xl">
              Thoughts, tutorials, and
              <span className="text-gradient-primary"> insights</span>
            </h1>
            <p className="text-xl text-muted-foreground mt-4 max-w-2xl">
              Sharing what I learn about development, design, and building great products.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="py-8">
        <div className="container mx-auto px-6">
          <FadeIn>
            <h2 className="text-lg font-display font-semibold mb-6">Featured Articles</h2>
          </FadeIn>
          <div className="space-y-6">
            {featuredPosts.map((post, index) => (
              <FadeIn key={post.id} delay={index * 100}>
                <BlogCard post={post} featured />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* All Posts */}
      <section className="py-16 bg-card/30 border-t border-border">
        <div className="container mx-auto px-6">
          <FadeIn>
            <h2 className="text-lg font-display font-semibold mb-8">All Articles</h2>
          </FadeIn>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {regularPosts.map((post, index) => (
              <FadeIn key={post.id} delay={index * 50}>
                <BlogCard post={post} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <FadeIn className="max-w-xl mx-auto text-center">
            <h2 className="text-2xl font-display font-bold mb-4">
              Subscribe to the Newsletter
            </h2>
            <p className="text-muted-foreground mb-6">
              Get the latest articles and resources delivered straight to your inbox.
            </p>
            <form className="flex gap-3">
              <input
                type="email"
                placeholder="you@example.com"
                className="flex-1 px-4 py-3 rounded-lg bg-secondary border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
              />
              <Button variant="hero">Subscribe</Button>
            </form>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
