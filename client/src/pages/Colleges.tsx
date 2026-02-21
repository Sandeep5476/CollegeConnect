import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useSearchParams } from 'react-router-dom';
import api from '../api/axios';

interface College {
    _id: string;
    name: { en: string; te: string };
    slug: string;
    type: string;
    location: { city: { en: string; te: string }; state: { en: string; te: string } };
    averageRating: number;
    totalReviews: number;
    feeRange: { min: number; max: number };
    courses: { name: { en: string; te: string }; duration: string; fee: number }[];
    facilities: string[];
}

export default function Colleges() {
    const { t, i18n } = useTranslation();
    const navigate = useNavigate();
    const [params] = useSearchParams();
    const lang = i18n.language as 'en' | 'te';

    const [colleges, setColleges] = useState<College[]>([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        search: params.get('search') || '',
        city: '',
        type: '',
        course: '',
        minRating: '',
    });

    const fetchColleges = () => {
        setLoading(true);
        const query = new URLSearchParams();
        if (filters.search) query.set('search', filters.search);
        if (filters.city) query.set('city', filters.city);
        if (filters.type) query.set('type', filters.type);
        if (filters.course) query.set('course', filters.course);
        if (filters.minRating) query.set('minRating', filters.minRating);

        api.get(`/colleges?${query.toString()}`).then((res) => {
            const data = res.data.data;
            setColleges(Array.isArray(data) ? data : data.colleges || []);
            setLoading(false);
        }).catch(() => setLoading(false));
    };

    useEffect(() => { fetchColleges(); }, []);

    const renderStars = (rating: number) =>
        Array.from({ length: 5 }, (_, i) => (
            <span key={i} className={`star ${i < Math.round(rating) ? '' : 'empty'}`}>★</span>
        ));

    const getBadgeClass = (type: string) => {
        const map: Record<string, string> = { Government: 'badge-govt', Private: 'badge-private', Autonomous: 'badge-autonomous', Deemed: 'badge-deemed' };
        return `badge ${map[type] || 'badge-govt'}`;
    };

    return (
        <div className="page-container" style={{ padding: '40px 24px' }}>
            <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: 32 }}>{t('colleges.title')}</h1>

            {/* Filter Bar */}
            <div style={{
                display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 32,
                padding: 20, background: 'rgba(30, 41, 59, 0.6)',
                borderRadius: 14, border: '1px solid rgba(99, 102, 241, 0.1)',
            }}>
                <input className="input-field" style={{ flex: '2 1 200px' }}
                    placeholder={t('home.search_placeholder')} value={filters.search}
                    onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                />
                <input className="input-field" style={{ flex: '1 1 150px' }}
                    placeholder={t('colleges.filter_city')} value={filters.city}
                    onChange={(e) => setFilters({ ...filters, city: e.target.value })}
                />
                <select className="input-field" style={{ flex: '1 1 150px' }}
                    value={filters.type} onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                >
                    <option value="">{t('colleges.filter_type')} - {t('common.all')}</option>
                    <option value="Government">Government</option>
                    <option value="Private">Private</option>
                    <option value="Deemed">Deemed</option>
                    <option value="Autonomous">Autonomous</option>
                </select>
                <input className="input-field" style={{ flex: '1 1 150px' }}
                    placeholder={t('colleges.filter_course')} value={filters.course}
                    onChange={(e) => setFilters({ ...filters, course: e.target.value })}
                />
                <select className="input-field" style={{ flex: '1 1 120px' }}
                    value={filters.minRating} onChange={(e) => setFilters({ ...filters, minRating: e.target.value })}
                >
                    <option value="">{t('colleges.filter_rating')}</option>
                    <option value="3">3+ ★</option>
                    <option value="4">4+ ★</option>
                    <option value="4.5">4.5+ ★</option>
                </select>
                <button className="btn-primary" onClick={fetchColleges}>{t('home.search_btn')}</button>
            </div>

            {/* Results */}
            {loading ? (
                <p style={{ textAlign: 'center', color: '#94a3b8', padding: 40 }}>{t('common.loading')}</p>
            ) : colleges.length === 0 ? (
                <p style={{ textAlign: 'center', color: '#94a3b8', padding: 40 }}>{t('colleges.no_results')}</p>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 24 }}>
                    {colleges.map((college, i) => (
                        <div key={college._id} className="glass-card animate-fade-in-up"
                            style={{ animationDelay: `${i * 0.08}s`, cursor: 'pointer' }}
                            onClick={() => navigate(`/colleges/${college.slug}`)}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                                <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>{college.name[lang] || college.name.en}</h3>
                                <span className={getBadgeClass(college.type)}>{college.type}</span>
                            </div>
                            <p style={{ color: '#94a3b8', fontSize: '0.85rem', marginBottom: 8 }}>
                                📍 {college.location.city[lang] || college.location.city.en}
                            </p>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                                <div className="stars">{renderStars(college.averageRating)}</div>
                                <span style={{ color: '#94a3b8', fontSize: '0.8rem' }}>{college.averageRating.toFixed(1)} ({college.totalReviews})</span>
                            </div>
                            <p style={{ color: '#64748b', fontSize: '0.8rem', marginBottom: 10 }}>
                                💰 ₹{college.feeRange.min.toLocaleString()} - ₹{college.feeRange.max.toLocaleString()}
                            </p>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                                {college.facilities.slice(0, 5).map((f) => (
                                    <span key={f} style={{
                                        background: 'rgba(99, 102, 241, 0.1)', color: '#818cf8',
                                        padding: '2px 8px', borderRadius: 6, fontSize: '0.7rem',
                                    }}>{f}</span>
                                ))}
                            </div>
                            <button className="btn-secondary" style={{ width: '100%', marginTop: 16, padding: '8px 0', fontSize: '0.85rem' }}>
                                {t('colleges.view_details')}
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
