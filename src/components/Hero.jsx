import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <div style={{
            backgroundColor: 'var(--text-main)',
            color: 'white',
            padding: '4rem 1rem',
            borderRadius: 'var(--radius-lg)',
            marginBottom: '3rem',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '400px',
            background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)'
        }}>
            <h1 style={{
                fontSize: '3rem',
                fontWeight: '800',
                marginBottom: '1rem',
                lineHeight: '1.2'
            }}>
                Redefine Your Style.
            </h1>
            <p style={{
                fontSize: '1.25rem',
                color: '#94a3b8',
                maxWidth: '600px',
                marginBottom: '2rem'
            }}>
                Discover the latest trends in fashion and accessories.
                Premium quality, sustainable materials, and timeless designs.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
                <Link to="/products" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>
                    Shop Collection
                </Link>
                <Link to="/about" className="btn btn-secondary" style={{
                    padding: '1rem 2rem',
                    fontSize: '1.125rem',
                    backgroundColor: 'transparent',
                    color: 'white',
                    borderColor: 'rgba(255,255,255,0.2)'
                }}>
                    Learn More
                </Link>
            </div>
        </div>
    );
};

export default Hero;
