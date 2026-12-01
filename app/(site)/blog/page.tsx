import type { Metadata } from 'next';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { formatPostDate } from '@/lib/formatDate';
import { getAllPosts } from '@/lib/posts';
import site from '@/components/Site.module.css';
import s from './page.module.css';

export const metadata: Metadata = {
  title: 'Business Automation Blog',
  description: 'Practical automation and growth insights for small business operators. No fluff.',
  alternates: { canonical: 'https://smbautomation.io/blog' },
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <section className={s.header} aria-labelledby="blog-title">
        <div className={site.heroGlow} aria-hidden="true" />
        <div className={s.headerInner}>
          <p className={site.kicker}>Blog</p>
          <h1 id="blog-title" className={s.h1}>
            Practical playbooks for <span className={site.h1Accent}>busy business owners.</span>
          </h1>
          <p className={s.lede}>
            No fluff, no jargon. Plain advice on answering every call, following up, and booking more
            of the work you already earn.
          </p>
        </div>
      </section>

      <section className={s.body} aria-label="All articles">
        <ul className={s.grid}>
          {posts.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`} className={s.card}>
                <span className={s.meta}>
                  <span className={s.tag}>{post.tag}</span>
                  <span>{formatPostDate(post.date)}</span>
                </span>
                <span className={s.title}>{post.title}</span>
                <span className={s.excerpt}>{post.excerpt}</span>
                <span className={s.more}>
                  Read article
                  <Icon name="arrow" size={16} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
