import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

interface College {
    _id: string;
    name: { en: string; te: string };
    slug: string;
    description: { en: string; te: string };
    type: string;
    location: { city: { en: string; te: string }; state: { en: string; te: string } };
    averageRating: number;
    totalReviews: number;
    feeRange: { min: number; max: number };
    facilities: string[];
}

export default function Home() {
    const { t, i18n } = useTranslation();
    const navigate = useNavigate();
    const lang = i18n.language as 'en' | 'te';
    const [search, setSearch] = useState('');
    const [colleges, setColleges] = useState<College[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/colleges').then((res) => {
            setColleges(res.data.data.colleges || []);
            setLoading(false);
        }).catch(() => setLoading(false));
    }, []);

    const handleSearch = () => {
        if (search.trim()) navigate(`/colleges?search=${encodeURIComponent(search)}`);
    };

    const getBadgeClass = (type: string) => {
        const map: Record<string, string> = { Government: 'badge-govt', Private: 'badge-private', Autonomous: 'badge-autonomous', Deemed: 'badge-deemed' };
        return `badge ${map[type] || 'badge-govt'}`;
    };

    const renderStars = (rating: number) => {
        return Array.from({ length: 5 }, (_, i) => (
            <span key={i} className={`star ${i < Math.round(rating) ? '' : 'empty'}`}>★</span>
        ));
    };

    return (
        <div>
            {/* Hero Section */}
            <section style={{
                padding: '100px 24px 80px', textAlign: 'center',
                background: 'radial-gradient(ellipse at top, rgba(99, 102, 241, 0.12) 0%, transparent 60%)',
            }}>
                <div className="animate-fade-in-up" style={{ maxWidth: 720, margin: '0 auto' }}>
                    <h1 style={{
                        fontSize: 'clamp(2.2rem, 5vw, 3.6rem)', fontWeight: 800,
                        lineHeight: 1.1, marginBottom: 20,
                        background: 'linear-gradient(135deg, #f8fafc 0%, #818cf8 50%, #0ea5e9 100%)',
                        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                    }}>
                        {t('home.hero_title')}
                    </h1>
                    <p style={{ color: '#94a3b8', fontSize: '1.15rem', lineHeight: 1.6, marginBottom: 40 }}>
                        {t('home.hero_subtitle')}
                    </p>

                    {/* Search Bar */}
                    <div style={{
                        display: 'flex', maxWidth: 560, margin: '0 auto',
                        background: 'rgba(30, 41, 59, 0.8)', borderRadius: 14,
                        border: '1px solid rgba(99, 102, 241, 0.2)',
                        overflow: 'hidden',
                    }}>
                        <input
                            className="input-field"
                            style={{ border: 'none', borderRadius: '14px 0 0 14px', flex: 1 }}
                            placeholder={t('home.search_placeholder')}
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                        />
                        <button className="btn-primary" style={{ borderRadius: '0 14px 14px 0', padding: '12px 28px' }} onClick={handleSearch}>
                            {t('home.search_btn')}
                        </button>
                    </div>
                </div>

                {/* Stats */}
                <div style={{
                    display: 'flex', justifyContent: 'center', gap: 48, marginTop: 60,
                    flexWrap: 'wrap',
                }}>
                    {[
                        { value: colleges.length || '50+', label: t('home.stats_colleges') },
                        { value: '200+', label: t('home.stats_reviews') },
                        { value: '500+', label: t('home.stats_students') },
                    ].map((stat, i) => (
                        <div key={i} className="animate-fade-in-up" style={{ animationDelay: `${i * 0.15}s`, textAlign: 'center' }}>
                            <div style={{ fontSize: '2.2rem', fontWeight: 800, color: '#818cf8' }}>{stat.value}</div>
                            <div style={{ color: '#94a3b8', fontSize: '0.9rem', marginTop: 4 }}>{stat.label}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Featured Colleges */}
            <section className="page-container" style={{ padding: '60px 24px' }}>
                <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: 32, textAlign: 'center' }}>
                    {t('home.featured_title')}
                </h2>

                {loading ? (
                    <p style={{ textAlign: 'center', color: '#94a3b8' }}>{t('common.loading')}</p>
                ) : (
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                        gap: 24,
                    }}>
                        {colleges.slice(0, 6).map((college, i) => (
                            <div
                                key={college._id}
                                className="glass-card animate-fade-in-up"
                                style={{ animationDelay: `${i * 0.1}s`, cursor: 'pointer' }}
                                onClick={() => navigate(`/colleges/${college.slug}`)}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                                    <h3 style={{ fontSize: '1.15rem', fontWeight: 700, flex: 1 }}>{college.name[lang] || college.name.en}</h3>
                                    <span className={getBadgeClass(college.type)}>{college.type}</span>
                                </div>
                                <p style={{ color: '#94a3b8', fontSize: '0.85rem', marginBottom: 12 }}>
                                    📍 {college.location.city[lang] || college.location.city.en}, {college.location.state[lang] || college.location.state.en}
                                </p>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                                    <div className="stars">{renderStars(college.averageRating)}</div>
                                    <span style={{ color: '#94a3b8', fontSize: '0.8rem' }}>{college.averageRating.toFixed(1)}</span>
                                </div>
                                <p style={{ color: '#64748b', fontSize: '0.8rem' }}>
                                    💰 ₹{college.feeRange.min.toLocaleString()} - ₹{college.feeRange.max.toLocaleString()} / year
                                </p>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 12 }}>
                                    {college.facilities.slice(0, 4).map((f) => (
                                        <span key={f} style={{
                                            background: 'rgba(99, 102, 241, 0.1)', color: '#818cf8',
                                            padding: '3px 10px', borderRadius: 6, fontSize: '0.7rem',
                                        }}>{f}</span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            {/* CTA Section */}
            <section style={{
                padding: '80px 24px', textAlign: 'center',
                background: 'radial-gradient(ellipse at bottom, rgba(14, 165, 233, 0.1) 0%, transparent 60%)',
            }}>
                <div className="animate-fade-in-up" style={{ maxWidth: 600, margin: '0 auto' }}>
                    <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: 16 }}>{t('home.cta_title')}</h2>
                    <p style={{ color: '#94a3b8', marginBottom: 32, lineHeight: 1.6 }}>{t('home.cta_subtitle')}</p>
                    <button className="btn-primary" onClick={() => navigate('/register')}>{t('home.cta_btn')}</button>
                </div>
            </section>
        </div>
    );
}
