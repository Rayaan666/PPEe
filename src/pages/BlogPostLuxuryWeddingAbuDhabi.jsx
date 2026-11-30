import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import './Blog.css';

const BlogPostLuxuryWeddingAbuDhabi = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const canonicalUrl = 'https://perfectpartyeventsae.com/blog/luxury-wedding-planning-abu-dhabi/';
  const featuredImageUrl = 'https://perfectpartyeventsae.com/blog/luxury-wedding-planning-abu-dhabi.webp';

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${canonicalUrl}#article`,
        isPartOf: {
          '@type': 'Blog',
          '@id': 'https://perfectpartyeventsae.com/blog/#blog',
          name: 'Perfect Party Events Blog',
          publisher: {
            '@id': 'https://perfectpartyeventsae.com/#organization'
          }
        },
        headline: 'Luxury Wedding Planning in Abu Dhabi',
        description: 'Discover luxury wedding planning in Abu Dhabi with Perfect Party Events, offering bespoke wedding styling, venue selection, thematic décor and event coordination.',
        url: canonicalUrl,
        mainEntityOfPage: canonicalUrl,
        inLanguage: 'en-GB',
        datePublished: '2026-11-30T00:00:00+04:00',
        dateModified: '2026-11-30T00:00:00+04:00',
        author: {
          '@type': 'Organization',
          name: 'Business'
        },
        editor: {
          '@type': 'Person',
          name: 'Fareeha'
        },
        publisher: {
          '@id': 'https://perfectpartyeventsae.com/#organization'
        },
        image: {
          '@type': 'ImageObject',
          url: featuredImageUrl,
          caption: 'Luxury Wedding Planning in Abu Dhabi'
        }
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://perfectpartyeventsae.com/'
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Blog',
            item: 'https://perfectpartyeventsae.com/blog/'
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Luxury Wedding Planning in Abu Dhabi',
            item: canonicalUrl
          }
        ]
      }
    ]
  };

  return (
    <div className="blog-article-wrapper">
      <Helmet>
        <title>Luxury Wedding Planning Abu Dhabi | Perfect Party Events</title>
        <meta
          name="description"
          content="Discover luxury wedding planning in Abu Dhabi with Perfect Party Events, offering bespoke wedding styling, venue selection, thematic décor and event coordination."
        />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content="Luxury Wedding Planning Abu Dhabi | Perfect Party Events" />
        <meta
          property="og:description"
          content="Discover luxury wedding planning in Abu Dhabi with Perfect Party Events, offering bespoke wedding styling, venue selection, thematic décor and event coordination."
        />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:type" content="article" />
        <meta property="og:image" content={featuredImageUrl} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Luxury Wedding Planning Abu Dhabi | Perfect Party Events" />
        <meta
          name="twitter:description"
          content="Discover luxury wedding planning in Abu Dhabi with Perfect Party Events, offering bespoke wedding styling, venue selection, thematic décor and event coordination."
        />
        <meta name="twitter:image" content={featuredImageUrl} />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>

      {/* ARTICLE HEADER */}
      <header className="blog-article-header">
        <div className="blog-container">
          <nav className="blog-breadcrumbs" aria-label="Breadcrumb">
            <a href="https://perfectpartyeventsae.com/">Home</a>
            <span className="sep">/</span>
            <a href="https://perfectpartyeventsae.com/blog/">Blog</a>
            <span className="sep">/</span>
            <span className="current">Luxury Wedding Planning in Abu Dhabi</span>
          </nav>

          <span className="blog-category-tag">Private Celebrations</span>

          <h1 className="blog-article-title">
            Luxury Wedding Planning in Abu Dhabi
          </h1>

          <div className="blog-article-meta">
            <div className="blog-meta-item">
              <span className="meta-label">Date:</span>
              <span className="meta-value">30th November 2026</span>
            </div>
            <div className="blog-meta-divider" aria-hidden="true">•</div>
            <div className="blog-meta-item">
              <span className="meta-label">Author:</span>
              <span className="meta-value">Business</span>
            </div>
            <div className="blog-meta-divider" aria-hidden="true">•</div>
            <div className="blog-meta-item">
              <span className="meta-label">Edited by:</span>
              <span className="meta-value">Fareeha</span>
            </div>
          </div>
        </div>
      </header>

      {/* FEATURED IMAGE */}
      <div className="blog-featured-media-wrap">
        <div className="blog-container">
          <figure className="blog-featured-figure">
            <img
              src="/blog/luxury-wedding-planning-abu-dhabi.webp"
              alt="Elegantly styled luxury wedding reception in Abu Dhabi with refined floral arrangements and ambient candlelight"
              className="blog-featured-img"
              width="1200"
              height="675"
              loading="eager"
            />
          </figure>
        </div>
      </div>

      {/* ARTICLE CONTENT */}
      <main className="blog-article-main">
        <div className="blog-container blog-reading-column">
          <article className="blog-prose">
            <p className="blog-intro-lead" style={{ fontSize: '1.25rem', fontWeight: 500, color: 'var(--color-dark-charcoal, #2b2b2b)', marginBottom: '2rem', lineHeight: 1.6 }}>
              <strong>Thoughtful planning and distinctive styling for celebrations that feel entirely your own.</strong>
            </p>

            <p>
              A wedding brings families, guests, venues and many moving parts together. The details should feel considered from the first impression to the final setting.
            </p>

            <p>
              Perfect Party Events plans, styles and coordinates luxury private celebrations across Abu Dhabi and Dubai. We bring that experience to wedding celebrations, with support for venue selection and styling, thematic décor, creative concepts and event coordination.
            </p>

            <h2>A Wedding Shaped Around Your Vision</h2>

            <p>
              Every celebration begins with what matters to you. We develop a creative direction for the event, then coordinate the services needed to bring it to life.
            </p>

            <p>
              Our team can assist with selecting and styling venues across the UAE to fit your guest list. For intimate celebrations in Abu Dhabi, we transform luxury hotel suites, private villas and exclusive dining rooms into thematic environments.
            </p>

            <p>
              From bespoke fabrication and décor to logistics and on-site delivery, our services bring the event elements together with care.
            </p>

            <h2>Styling, Design and Venue Coordination</h2>

            <div className="package-table-container">
              <table className="package-table">
                <thead>
                  <tr>
                    <th scope="col">Service</th>
                    <th scope="col">How it supports your celebration</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="package-name-td" data-label="Service">
                      <strong>Creative concept</strong>
                    </td>
                    <td data-label="How it supports your celebration">
                      Establishes a clear direction for the celebration’s look and atmosphere.
                    </td>
                  </tr>
                  <tr>
                    <td className="package-name-td" data-label="Service">
                      <strong>Styling and theme decoration</strong>
                    </td>
                    <td data-label="How it supports your celebration">
                      Brings the chosen theme into the venue through considered décor.
                    </td>
                  </tr>
                  <tr>
                    <td className="package-name-td" data-label="Service">
                      <strong>Venue selection and styling</strong>
                    </td>
                    <td data-label="How it supports your celebration">
                      Helps match a UAE venue to your guest list and celebration plans.
                    </td>
                  </tr>
                  <tr>
                    <td className="package-name-td" data-label="Service">
                      <strong>Coordination and delivery</strong>
                    </td>
                    <td data-label="How it supports your celebration">
                      Connects event logistics with on-site delivery on the day.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2>A Clear Planning Process</h2>

            <p>
              <strong>1. Share your vision.</strong> Tell us about the celebration you have in mind, your guest list and your preferred setting.
            </p>

            <p>
              <strong>2. Shape the concept.</strong> We develop a creative direction for the event, including styling and theme decoration.
            </p>

            <p>
              <strong>3. Coordinate the venue.</strong> We assist with selecting and styling a venue across the UAE to fit your guest list. For intimate Abu Dhabi celebrations, options include luxury hotel suites, private villas and exclusive dining rooms.
            </p>

            <p>
              <strong>4. Bring the details together.</strong> We coordinate the event services, logistics and on-site delivery, with bespoke fabrication available as part of our wider event capabilities.
            </p>

            <h2>Experience for Meaningful Celebrations</h2>

            <p>
              Perfect Party Events has managed 500+ luxury events and is based in Abu Dhabi. Our services span luxury private celebrations, corporate events, theme decoration and brand activations across Abu Dhabi and Dubai.
            </p>

            <p>
              For couples and families, that means working with an event team experienced in planning and styling high-end occasions, with venue support available across the UAE.
            </p>

            <h2>Begin Planning Your Abu Dhabi Wedding</h2>

            <p>
              Tell us about your celebration, guest list and venue preferences. Contact Perfect Party Events to enquire about luxury wedding planning in Abu Dhabi.
            </p>

            <div className="blog-contact-card" style={{ marginTop: '2.5rem', padding: '2rem', background: '#ffffff', border: '1px solid rgba(201, 136, 141, 0.3)', borderRadius: '12px', boxShadow: '0 8px 24px rgba(43, 43, 43, 0.04)' }}>
              <p style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.4rem', color: 'var(--color-dark-charcoal, #2b2b2b)' }}>
                Perfect Party Events
              </p>
              <p style={{ margin: '0 0 0.8rem', fontSize: '0.98rem', color: 'rgba(43, 43, 43, 0.85)' }}>
                Luxury Event Management &amp; Event Stylist
              </p>
              <p style={{ margin: 0, fontSize: '0.98rem' }}>
                <a href="https://perfectpartyeventsae.com/">perfectpartyeventsae.com</a>
              </p>
            </div>
          </article>
        </div>
      </main>
    </div>
  );
};

export default BlogPostLuxuryWeddingAbuDhabi;
