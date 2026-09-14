import React, { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Clock } from 'lucide-react';
import type { BlogPost } from '../types';
import { useI18n } from '../i18n';
import { SectionHeading, Stagger, StaggerItem, TiltCard } from './motion';

interface BlogPreviewSectionProps {
  onViewAll: () => void;
}

// Spec-mandated fallback articles (used only if the API has no content).
const FALLBACK = [
  {
    title: '5 Tips for a Healthier Smile Every Day',
    excerpt: 'Small daily habits — brushing technique, interdental care, and fluoride — that compound into lifelong oral health.',
    image: '/images/remote/photo-1606811841689-23dfddce3e95.jpg',
    category: 'Prevention',
    readingTime: '4 min read',
  },
  {
    title: 'Teeth Whitening: What You Need to Know',
    excerpt: 'Enamel-safe protocols, sensitivity management, and how long professional results really last.',
    image: '/images/remote/photo-1588776814546-1ffcf47267a5.jpg',
    category: 'Cosmetic',
    readingTime: '5 min read',
  },
  {
    title: 'Invisalign vs. Braces: Which Is Right for You?',
    excerpt: 'Discretion, treatment time, and lifestyle trade-offs — an honest comparison from our orthodontists.',
    image: '/images/remote/photo-1598256989800-fe5f95da9787.jpg',
    category: 'Orthodontics',
    readingTime: '6 min read',
  },
];

export const BlogPreviewSection: React.FC<BlogPreviewSectionProps> = ({ onViewAll }) => {
  const { t } = useI18n();
  const [posts, setPosts] = useState<BlogPost[]>([]);

  useEffect(() => {
    fetch('/api/blogs')
      .then(r => r.json())
      .then(data => {
        if (Array.isArray(data)) setPosts(data.filter((p: BlogPost) => p.isPublished !== false).slice(0, 3));
      })
      .catch(() => {});
  }, []);

  const cards = (() => {
    const live = posts.map(p => ({ title: p.title, excerpt: p.excerpt, image: p.image || FALLBACK[0].image, category: p.category, readingTime: p.readingTime }));
    // Top up with spec articles so the section always shows three insights.
    for (const f of FALLBACK) {
      if (live.length >= 3) break;
      if (!live.some(l => l.title.toLowerCase().includes(f.category.toLowerCase()) || f.title.toLowerCase().includes(l.title.split(':')[0].toLowerCase()))) {
        live.push(f);
      }
    }
    return live.slice(0, 3);
  })();

  return (
    <section className="bg-[#F8FAFC] py-14 md:py-20">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 md:mb-10 md:flex-row md:items-end">
          <SectionHeading eyebrow={t('blogPreview.eyebrow')} title={t('blogPreview.title')} />
          <button onClick={onViewAll} className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-blue-600">
            {t('blogPreview.viewAll')} <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <Stagger className="grid gap-5 md:grid-cols-3" gap={0.1}>
          {cards.map(card => (
            <StaggerItem key={card.title}>
              <TiltCard max={3} className="group h-full cursor-pointer overflow-hidden rounded-[28px] bg-white shadow-sm" >
                <button onClick={onViewAll} className="block h-full w-full text-left">
                  <div className="relative h-52 overflow-hidden">
                    <img src={card.image} alt={card.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent" aria-hidden="true" />
                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-black text-slate-800 backdrop-blur">
                      {card.category}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-black leading-snug tracking-tight text-slate-950 transition-colors group-hover:text-blue-700">
                      {card.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">{card.excerpt}</p>
                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-bold text-slate-500">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" />{card.readingTime}
                      </span>
                      <span className="inline-flex items-center gap-1 text-blue-600">
                        {t('blog.readMore')} <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </button>
              </TiltCard>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
};
