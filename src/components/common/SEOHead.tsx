import React, { useEffect } from 'react';
import { useShop } from '../../context/ShopContext';

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  canonicalUrl?: string;
  type?: 'website' | 'product' | 'article';
  image?: string;
}

export const SEOHead: React.FC<SEOHeadProps> = ({
  title = 'AutoDecor Hub | World-Class Luxury Automotive Accessories',
  description = 'Shop ultra-premium automobile accessories, dry carbon fiber aerodynamics, titanium exhausts, and bespoke leather interiors. 100% Guaranteed Fitment.',
  keywords = 'automobile accessories, carbon fiber diffuser, titanium exhaust, luxury car mods, Porsche GT3 parts, AMG accessories, Brembo brakes, AutoDecor Hub',
  canonicalUrl = 'https://autodecorhub.com',
  type = 'website',
  image = 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?q=80&w=1200&auto=format&fit=crop'
}) => {
  const { products, selectedProductId } = useShop();

  useEffect(() => {
    // Dynamic document title update
    document.title = title;

    // Update meta tags dynamically
    const updateMetaTag = (nameAttr: string, value: string, attrName: 'name' | 'property' = 'name') => {
      let element = document.querySelector(`meta[${attrName}="${nameAttr}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attrName, nameAttr);
        document.head.appendChild(element);
      }
      element.setAttribute('content', value);
    };

    updateMetaTag('description', description);
    updateMetaTag('keywords', keywords);
    updateMetaTag('og:title', title, 'property');
    updateMetaTag('og:description', description, 'property');
    updateMetaTag('og:image', image, 'property');
    updateMetaTag('og:type', type, 'property');
    updateMetaTag('og:url', canonicalUrl, 'property');
    updateMetaTag('twitter:card', 'summary_large_image');
    updateMetaTag('twitter:title', title);
    updateMetaTag('twitter:description', description);
    updateMetaTag('twitter:image', image);

    // Dynamic JSON-LD Schema Injection
    let schemaObj: any = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'AutoDecor Hub',
      url: canonicalUrl,
      logo: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?q=80&w=400',
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+1-800-555-AUTO',
        contactType: 'Customer Concierge Service',
        areaServed: 'Worldwide',
        availableLanguage: ['English', 'German', 'Spanish', 'Arabic']
      },
      sameAs: [
        'https://instagram.com/autodecorhub',
        'https://youtube.com/autodecorhub'
      ]
    };

    if (type === 'product' && selectedProductId) {
      const activeProd = products.find((p) => p.id === selectedProductId);
      if (activeProd) {
        schemaObj = {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: activeProd.name,
          image: activeProd.images,
          description: activeProd.description,
          sku: activeProd.sku,
          brand: {
            '@type': 'Brand',
            name: activeProd.brand
          },
          offers: {
            '@type': 'Offer',
            url: `${canonicalUrl}/product/${activeProd.slug}`,
            priceCurrency: 'USD',
            price: activeProd.price,
            itemCondition: 'https://schema.org/NewCondition',
            availability: activeProd.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock'
          },
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: activeProd.rating,
            reviewCount: activeProd.reviewCount || 1
          }
        };
      }
    }

    let scriptTag = document.getElementById('json-ld-schema');
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = 'json-ld-schema';
      scriptTag.setAttribute('type', 'application/ld+json');
      document.head.appendChild(scriptTag);
    }
    scriptTag.textContent = JSON.stringify(schemaObj);

  }, [title, description, keywords, canonicalUrl, type, image, selectedProductId, products]);

  return null;
};
