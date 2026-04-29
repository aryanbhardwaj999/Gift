import { useState, useEffect, useRef } from 'react';
import './Products.css';

const productsData = [
  {
    id: 1,
    name: '3D Mobile Skin - Marvel & DC',
    description: 'High quality 3D mobile skins featuring your favorite Marvel and DC superheroes. Premium protection with stunning designs. Available for all phone models.',
    image: 'https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?w=600&h=400&fit=crop',
    category: '3D Mobile Skin'
  },
  {
    id: 2,
    name: '3D Mobile Skin - Anime & Dragon Ball',
    description: 'Express your anime passion with our exclusive Dragon Ball and anime character mobile skins. Vibrant colors and premium 3D finish for ultimate style.',
    image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&h=400&fit=crop',
    category: '3D Mobile Skin'
  },
  {
    id: 3,
    name: 'Pattern Skin Collection',
    description: 'Elegant pattern designs including contour patterns, geometric shapes, and artistic prints. Perfect for those who love minimalist and modern aesthetics.',
    image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop',
    category: 'Pattern Skin'
  },
  {
    id: 4,
    name: 'Flip & Fold Phone Skin',
    description: 'Specialty skins designed specifically for flip and fold phones. Premium quality protection that adapts to your device\'s unique form factor.',
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&h=400&fit=crop',
    category: 'Flip & Fold Skin'
  },
  {
    id: 5,
    name: 'Spiritual Skin Collection',
    description: 'Beautiful spiritual and religious designs including mandala patterns, spiritual symbols, and cultural motifs. Show your faith with style.',
    image: 'https://images.unsplash.com/photo-1579546929518-9e396b3cc485?w=600&h=400&fit=crop',
    category: 'Spiritual Skin'
  },
  {
    id: 6,
    name: 'India Skin Collection',
    description: 'Patriotic and cultural designs celebrating India. Features national symbols, cultural patterns, and vibrant colors that represent Indian heritage.',
    image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600&h=400&fit=crop',
    category: 'India Skin'
  },
  {
    id: 7,
    name: 'Car & Bike Skin Collection',
    description: 'Automotive themed mobile skins featuring cars, bikes, and racing designs. Perfect for vehicle enthusiasts and speed lovers.',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&h=400&fit=crop',
    category: 'Car & Bike Skin'
  },
  {
    id: 8,
    name: 'Tempered Glass',
    description: 'Premium tempered glass screen protectors for ultimate screen protection. Crystal clear visibility with anti-fingerprint coating and easy installation.',
    image: 'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=600&h=400&fit=crop',
    category: 'Accessories'
  },
  {
    id: 9,
    name: 'Transparent Cover',
    description: 'Crystal clear transparent phone covers that protect your device while showcasing its original design. Slim fit and premium quality.',
    image: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=600&h=400&fit=crop',
    category: 'Accessories'
  },
  {
    id: 10,
    name: 'Laptop Stand Metal',
    description: 'Sturdy metal laptop stand for ergonomic workspace setup. Adjustable height and angle, portable design perfect for home and office use.',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&h=400&fit=crop',
    category: 'Cool Gadgets'
  },
  {
    id: 11,
    name: 'Portable Mini LED Projector',
    description: 'Compact and portable mini LED projector with remote controller. Perfect for home theater experience, presentations, and entertainment on the go.',
    image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?w=600&h=400&fit=crop',
    category: 'Cool Gadgets'
  },
  {
    id: 12,
    name: 'Universal Travel Adapter',
    description: 'Universal travel adapter compatible with 150+ countries. Compact design with multiple plug types, USB ports, and safety features for global travelers.',
    image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=600&h=400&fit=crop',
    category: 'Cool Gadgets'
  }
];

const Products = ({ onOrderClick }) => {
  const [visibleProducts, setVisibleProducts] = useState([]);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            productsData.forEach((product, index) => {
              setTimeout(() => {
                setVisibleProducts((prev) => [...prev, product.id]);
              }, index * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section id="products" className="products section" ref={sectionRef}>
      <div className="container">
        <h2 className="section-title">Top Collections</h2>
        <p className="section-subtitle">
          Show off your style with Fonbee's exclusive collection—where tech meets trend.
        </p>
        
        <div className="products-grid">
          {productsData.map((product) => (
            <div
              key={product.id}
              className={`product-card ${visibleProducts.includes(product.id) ? 'visible' : ''}`}
            >
              <div className="product-image-container">
                <img
                  src={product.image}
                  alt={product.name}
                  className="product-image"
                  loading="lazy"
                />
                <div className="product-overlay">
                  <span className="product-category">{product.category}</span>
                </div>
              </div>
              <div className="product-content">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">{product.description}</p>
                <div className="product-actions">
                  <button
                    className="btn btn-primary product-btn"
                    onClick={() => onOrderClick(product)}
                  >
                    Contact for Price
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
