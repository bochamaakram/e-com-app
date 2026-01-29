import React from 'react';

const Footer = () => {
    return (
        <footer style={{ backgroundColor: 'var(--surface)', borderTop: '1px solid var(--border)', padding: '4rem 0 2rem' }}>
            <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem' }}>

                {/* Brand */}
                <div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--primary)', marginBottom: '1rem' }}>LUXE.</h3>
                    <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>
                        Elevating your lifestyle with curated premium goods. Quality you can trust, style you can wear.
                    </p>
                </div>

                {/* Links */}
                <div>
                    <h4 style={{ fontWeight: '600', marginBottom: '1rem' }}>Shop</h4>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', color: 'var(--text-muted)' }}>
                        <li><a href="#">New Arrivals</a></li>
                        <li><a href="#">Best Sellers</a></li>
                        <li><a href="#">Accessories</a></li>
                        <li><a href="#">Sale</a></li>
                    </ul>
                </div>

                {/* Links */}
                <div>
                    <h4 style={{ fontWeight: '600', marginBottom: '1rem' }}>Company</h4>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', color: 'var(--text-muted)' }}>
                        <li><a href="#">About Us</a></li>
                        <li><a href="#">Careers</a></li>
                        <li><a href="#">Privacy Policy</a></li>
                        <li><a href="#">Terms of Service</a></li>
                    </ul>
                </div>

                {/* Newsletter */}
                <div>
                    <h4 style={{ fontWeight: '600', marginBottom: '1rem' }}>Stay Updated</h4>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>Subscribe to our newsletter for early access to drops.</p>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            style={{
                                flex: 1,
                                padding: '0.75rem',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid var(--border)',
                                fontFamily: 'inherit'
                            }}
                        />
                        <button className="btn btn-primary" style={{ padding: '0.75rem 1rem' }}>→</button>
                    </div>
                </div>

            </div>
            <div className="container" style={{ borderTop: '1px solid var(--border)', marginTop: '3rem', paddingTop: '2rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                &copy; {new Date().getFullYear()} LUXE E-commerce. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
