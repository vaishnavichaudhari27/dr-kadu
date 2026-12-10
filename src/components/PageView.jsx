import React from 'react';
import { MIGRATED_PAGES, MIGRATED_POSTS } from '../data/migratedPages';

const TREATMENT_SLUGS = new Set([
  'orthodontic-braces-treatment',
  'invisalign-treatment',
  'laser-dentistry',
  'dental-implant',
  'root-canal-treatment',
  'child-dental-treatment',
  'smile-designing',
  'cosmetic-dentistry',
  'crown-bridges-dentures',
  'gum-treatment',
  'oral-surgery',
  'teeth-whitening',
  'tooth-jewellery',
]);

export default function PageView({ slug, onNavigate, onBookAppointment }) {
  const cleanSlug = slug.replace(/^\/+|\/+$/g, '');
  const page =
    MIGRATED_PAGES.find((p) => p.slug === cleanSlug) ||
    MIGRATED_POSTS.find((p) => p.slug === cleanSlug);

  if (!page) {
    return (
      <section style={{ maxWidth: 1100, margin: '48px auto', padding: '0 20px', minHeight: '50vh' }}>
        <h1>Page Not Found</h1>
        <p>The requested page could not be found.</p>
        <button
          type="button"
          onClick={() => onNavigate('/')}
          style={{
            marginTop: 16,
            padding: '10px 20px',
            cursor: 'pointer',
            borderRadius: 6,
            border: '1px solid #cbd5e1',
            background: '#fff',
          }}
        >
          Back to Home
        </button>
      </section>
    );
  }

  return (
    <article style={{ maxWidth: 1100, margin: '40px auto', padding: '0 20px 60px', minHeight: '55vh' }}>
      <div style={{ marginBottom: 20 }}>
        <button
          type="button"
          onClick={() => onNavigate('/')}
          style={{
            background: 'none',
            border: 'none',
            color: '#0284c7',
            cursor: 'pointer',
            padding: 0,
            fontSize: 14,
          }}
        >
          ← Back to Home
        </button>
      </div>

      <h1 style={{ fontSize: '2rem', marginBottom: 16, color: '#0f172a' }}>{page.title}</h1>

      {page.headings?.h2?.length > 0 && (
        <div style={{ marginBottom: 16 }}>
          {page.headings.h2.map((h, idx) => (
            <h2 key={idx} style={{ fontSize: '1.35rem', marginTop: 20, marginBottom: 8, color: '#1e293b' }}>
              {h}
            </h2>
          ))}
        </div>
      )}

      {page.paragraphs?.map((para, idx) => (
        <p key={idx} style={{ lineHeight: 1.7, marginBottom: 14, color: '#334155', fontSize: 16 }}>
          {para}
        </p>
      ))}

      {page.lists?.map((list, idx) => (
        <ul key={idx} style={{ marginBottom: 18, paddingLeft: 24, lineHeight: 1.7, color: '#334155' }}>
          {list.map((item, i) => (
            <li key={i} style={{ marginBottom: 6 }}>
              {item}
            </li>
          ))}
        </ul>
      ))}

      {page.images?.length > 0 && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
            gap: 16,
            marginTop: 24,
            marginBottom: 24,
          }}
        >
          {page.images.map((img, idx) => (
            <figure key={idx} style={{ margin: 0 }}>
              <img
                src={img.src}
                alt={img.alt || page.title}
                style={{ width: '100%', height: 'auto', borderRadius: 8, objectFit: 'cover' }}
              />
              {img.alt && (
                <figcaption style={{ fontSize: 12, color: '#64748b', marginTop: 6 }}>{img.alt}</figcaption>
              )}
            </figure>
          ))}
        </div>
      )}

      {cleanSlug === 'blog' && (
        <div style={{ marginTop: 32 }}>
          <h2 style={{ fontSize: '1.4rem', marginBottom: 16 }}>All Blog Articles</h2>
          <div style={{ display: 'grid', gap: 16 }}>
            {MIGRATED_POSTS.map((post) => (
              <div
                key={post.id}
                style={{
                  padding: 18,
                  border: '1px solid #e2e8f0',
                  borderRadius: 8,
                  background: '#fff',
                }}
              >
                <h3 style={{ margin: '0 0 8px', fontSize: '1.15rem' }}>
                  <a
                    href={`/${post.slug}/`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/${post.slug}/`);
                    }}
                    style={{ color: '#0284c7', textDecoration: 'none' }}
                  >
                    {post.title}
                  </a>
                </h3>
                {post.excerpt && <p style={{ margin: 0, color: '#475569', fontSize: 14 }}>{post.excerpt}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {cleanSlug === 'treatments' && (
        <div style={{ marginTop: 32 }}>
          <h2 style={{ fontSize: '1.4rem', marginBottom: 16 }}>All Treatments</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 14 }}>
            {MIGRATED_PAGES.filter((p) => TREATMENT_SLUGS.has(p.slug)).map((t) => (
              <a
                key={t.id}
                href={`/${t.slug}/`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/${t.slug}/`);
                }}
                style={{
                  display: 'block',
                  padding: 16,
                  border: '1px solid #e2e8f0',
                  borderRadius: 8,
                  color: '#0f172a',
                  textDecoration: 'none',
                  fontWeight: 600,
                }}
              >
                {t.title} →
              </a>
            ))}
          </div>
        </div>
      )}

      <div style={{ marginTop: 36 }}>
        <button
          type="button"
          onClick={onBookAppointment}
          style={{
            padding: '12px 24px',
            background: '#0284c7',
            color: '#fff',
            border: 'none',
            borderRadius: 8,
            cursor: 'pointer',
            fontWeight: 600,
          }}
        >
          Book an Appointment
        </button>
      </div>
    </article>
  );
}
