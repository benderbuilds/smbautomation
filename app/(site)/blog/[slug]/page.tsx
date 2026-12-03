import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import { getAllPosts, getPostBySlug } from '@/lib/posts';
import { formatPostDate } from '@/lib/formatDate';
import BlogCta from '@/components/BlogCta';
import Icon from '@/components/Icon';
import { Closing } from '@/components/sections/Sections';
import { TRIAL_START_COPY } from '@/lib/booking';
import s from './page.module.css';

/* Markdown tables scroll inside their own box, so a wide table never makes the
   page scroll sideways on a phone. */
const MDX_COMPONENTS = {
  table: (props: React.ComponentProps<'table'>) => (
    <div className={s.tableWrap}>
      <table {...props} />
    </div>
  ),
};

interface PageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  return getAllPosts().map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const post = getPostBySlug(params.slug);
  if (!post) return {};
  const titleTag = post.seoTitle ?? post.title;
  return {
    title: titleTag,
    description: post.excerpt,
    openGraph: {
      title: post.seoTitle ?? post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
    },
    alternates: { canonical: `https://smbautomation.io/blog/${post.slug}` },
  };
}

export default function BlogPostPage({ params }: PageProps) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.seoTitle ?? post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: {
      '@type': 'Organization',
      name: 'SMB Automation',
    },
    publisher: {
      '@type': 'Organization',
      name: 'SMB Automation',
      url: 'https://smbautomation.io',
    },
    url: `https://smbautomation.io/blog/${post.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className={s.article} aria-labelledby="post-title">
        <header className={s.header}>
          <Link href="/blog" className={s.back}>
            <span className={s.backIcon} aria-hidden="true">
              <Icon name="arrow" size={16} />
            </span>
            Back to the blog
          </Link>
          <p className={s.meta}>
            <span className={s.tag}>{post.tag}</span>
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            <span aria-hidden="true">·</span>
            <span>{post.readTime}</span>
          </p>
          <h1 id="post-title" className={s.title}>
            {post.title}
          </h1>
        </header>

        <div className={s.body}>
          <MDXRemote
            source={post.content}
            components={MDX_COMPONENTS}
            options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
          />
        </div>

        <BlogCta variant={post.ctaType} slug={post.slug} />
      </article>

      <Closing
        location="blog_closing"
        title="Stop losing the calls you already earned."
        text={`The Voice Agent answers your calls after hours and the Chat Agent books website leads 24/7. ${TRIAL_START_COPY}`}
      />
    </>
  );
}
