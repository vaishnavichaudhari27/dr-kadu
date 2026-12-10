import React, { useState } from 'react';
import { ArrowRight, Calendar, Search, ShieldCheck } from 'lucide-react';
import { MIGRATED_POSTS } from '../data/migratedPages';
import './BlogPage.css';

const FILTER_TABS = [
  'All Posts',
  'Dental Care',
  'Orthodontics',
  'Dental Implants',
  'Cosmetic Dentistry',
  'Patient Guide',
];

const POST_IMAGES = {
  'differences-between-teeth-scaling-and-teeth-whitening': '/dental-assets/treatment-whitening.png',
  'infection-control-protocol-during-covid-19-at-dr-kadu-orthodontic-and-dental-clinic-pune': '/dental-assets/hero-clinic-interior.png',
  'pit-and-fissure-sealants-preventive-treatment': '/dental-assets/treatment-cosmetic.png',
  'how-to-brush-properly-step-by-step-guide': '/dental-assets/dental-mirror-closeup.png',
  'types-of-braces': '/dental-assets/treatment-orthodontic.png',
  'root-canals-no-more-scary': '/dental-assets/treatment-rct.png',
  'modern-dental-care-laser-dentistry': '/dental-assets/treatment-laser.png',
  'dental-tips-for-kids': '/dental-assets/doctor-clinic-interior.png',
};

export default function BlogPage({ onNavigate, onBookAppointment }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All Posts');

  const filteredPosts = MIGRATED_POSTS.filter((post) => {
    const matchesSearch =
      !searchQuery.trim() ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (post.excerpt || '').toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;
    if (activeFilter === 'All Posts') return true;
    const text = `${post.title} ${post.excerpt || ''}`.toLowerCase();
    if (activeFilter === 'Orthodontics') return text.includes('brace') || text.includes('orthodontic');
    if (activeFilter === 'Cosmetic Dentistry') return text.includes('whitening') || text.includes('scaling');
    if (activeFilter === 'Dental Care') return text.includes('brush') || text.includes('covid') || text.includes('sealant') || text.includes('laser');
    if (activeFilter === 'Patient Guide') return text.includes('kids') || text.includes('guide') || text.includes('root canal');
    return true;
  });

  return (
    <div className="bp-page">
      {/* Hero */}
      <section className="bp-hero">
        <div className="bp-container">
          <div className="bp-hero-grid">
            <div>
              <div className="bp-breadcrumb">
                <button type="button" onClick={() => onNavigate('/')}>Home</button>
                <span>›</span>
                <span>Blog</span>
              </div>
              <span className="bp-eyebrow">DENTAL BLOG</span>
              <h1 className="bp-title">Our Dental Blog</h1>
              <p className="bp-subtitle">
                Expert dental insights, oral care tips and the latest updates from Dr. Kadu&apos;s Dental Clinic.
              </p>
            </div>
            <div className="bp-hero-visual">
              <img
                src="/dental-assets/services-tooth-orbit.jpg"
                alt="Our Dental Blog"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Search & Filter Toolbar */}
      <div className="bp-container">
        <div className="bp-toolbar">
          <div className="bp-search-wrap">
            <Search size={16} className="bp-search-icon" />
            <input
              type="text"
              placeholder="Search blog articles..."
              className="bp-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="bp-filters">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                className={`bp-filter-pill ${activeFilter === tab ? 'is-active' : ''}`}
                onClick={() => setActiveFilter(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 3-Column Blog Grid + 9th-Slot CTA Card */}
      <section className="bp-grid-section">
        <div className="bp-container">
          <div className="bp-grid">
            {filteredPosts.map((post) => (
              <div
                key={post.id}
                className="bp-card"
                onClick={() => onNavigate(`/${post.slug}/`)}
              >
                <img
                  src={POST_IMAGES[post.slug] || '/dental-assets/treatment-cosmetic.png'}
                  alt={post.title}
                  className="bp-card-img"
                  loading="lazy"
                />
                <div>
                  <div className="bp-card-date">
                    <Calendar size={12} />
                    <span>{post.date?.slice(0, 10)}</span>
                  </div>
                  <h2 className="bp-card-title">{post.title}</h2>
                  <p className="bp-card-excerpt">
                    {post.excerpt || post.paragraphs?.[0]}
                  </p>
                  <span className="bp-read-more">
                    Read More <ArrowRight size={13} />
                  </span>
                </div>
              </div>
            ))}

            {/* 9th Slot CTA Card */}
            <div className="bp-cta-card">
              <div className="bp-cta-head">
                <ShieldCheck size={34} color="#173477" style={{ flexShrink: 0 }} />
                <h2 className="bp-cta-title">Stay Updated with Dental Tips &amp; Care</h2>
              </div>
              <p className="bp-cta-sub">
                Read expert articles, treatment guides and oral care tips from our dental team.
              </p>
              <button type="button" className="bp-btn-outline" onClick={onBookAppointment}>
                Book Appointment <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
