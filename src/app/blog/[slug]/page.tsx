import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Clock, Tag, ArrowLeft, Calendar } from 'lucide-react'
import { listRecords } from '@/lib/cloudinary'
import { BlogPost } from '@/types'

async function getPost(slug: string): Promise<BlogPost | null> {
  try {
    const posts = await listRecords<BlogPost>('portfolio-data/blog')
    return posts.find(p => p.slug === slug && p.status === 'published') || null
  } catch { return null }
}

async function getRelated(post: BlogPost): Promise<BlogPost[]> {
  if (!post.category) return []
  try {
    const posts = await listRecords<BlogPost>('portfolio-data/blog')
    return posts
      .filter(p => p.status === 'published' && p.category === post.category && p.id !== post.id)
      .slice(0, 3)
  } catch { return [] }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) return { title: 'Post Not Found' }
  return {
    title: post.seo_title || post.title,
    description: post.seo_description || post.excerpt || undefined,
    openGraph: {
      title: post.seo_title || post.title,
      description: post.seo_description || post.excerpt || undefined,
      images: post.featured_image ? [post.featured_image] : [],
    }
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()
  const related = await getRelated(post)

  return (
    <div style={{ paddingTop: '100px' }}>
      <article className="max-w-3xl mx-auto px-6 py-16">
        {/* Back */}
        <Link href="/blog" className="inline-flex items-center gap-2 mb-8 text-sm transition-colors hover:underline"
          style={{ color: 'var(--text-muted)' }}>
          <ArrowLeft size={15} /> Back to Blog
        </Link>

        {/* Featured image */}
        {post.featured_image && (
          <div className="w-full h-64 sm:h-80 rounded-2xl overflow-hidden mb-8">
            <img src={post.featured_image} alt={post.title} className="w-full h-full object-cover" />
          </div>
        )}

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-3 mb-4">
          {post.category && (
            <span className="px-3 py-1 rounded-full text-xs font-medium"
              style={{ background: 'rgba(200,255,0,0.1)', color: 'var(--accent)', border: '1px solid rgba(200,255,0,0.2)' }}>
              {post.category}
            </span>
          )}
          {post.reading_time && (
            <span className="flex items-center gap-1 text-xs" style={{ color: 'var(--text-dim)' }}>
              <Clock size={12} /> {post.reading_time} min read
            </span>
          )}
          {post.published_at && (
            <span className="flex items-center gap-1 text-xs" style={{ color: 'var(--text-dim)' }}>
              <Calendar size={12} /> {new Date(post.published_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </span>
          )}
        </div>

        {/* Title */}
        <h1 className="font-display font-bold mb-6" style={{ fontSize: 'clamp(1.75rem,4vw,3rem)', color: 'var(--text)', lineHeight: 1.2 }}>
          {post.title}
        </h1>

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-8">
            {post.tags.map(t => (
              <span key={t} className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs"
                style={{ background: 'var(--bg-card)', color: 'var(--text-dim)', border: '1px solid var(--border)' }}>
                <Tag size={10} /> {t}
              </span>
            ))}
          </div>
        )}

        {/* Content */}
        <div className="prose-content text-sm" style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}
          dangerouslySetInnerHTML={{ __html: post.content }} />
      </article>

      {/* Related posts */}
      {related.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 py-16" style={{ borderTop: '1px solid var(--border)' }}>
          <h2 className="font-display font-bold text-2xl mb-8" style={{ color: 'var(--text)' }}>Related Posts</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {related.map(p => (
              <Link key={p.id} href={`/blog/${p.slug}`}
                className="group rounded-2xl overflow-hidden transition-all hover:-translate-y-1"
                style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
                {p.featured_image && (
                  <div className="h-36 overflow-hidden">
                    <img src={p.featured_image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                )}
                <div className="p-4">
                  <h3 className="font-semibold text-sm line-clamp-2 mb-1" style={{ color: 'var(--text)' }}>{p.title}</h3>
                  {p.reading_time && <span className="text-xs flex items-center gap-1" style={{ color: 'var(--text-dim)' }}><Clock size={10} />{p.reading_time} min</span>}
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
