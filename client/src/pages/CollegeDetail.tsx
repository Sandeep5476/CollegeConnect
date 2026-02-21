import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import api from '../api/axios';

export default function CollegeDetail() {
    const { slug } = useParams();
    const { t, i18n } = useTranslation();
    const lang = i18n.language as 'en' | 'te';
    const [college, setCollege] = useState<any>(null);
    const [reviews, setReviews] = useState<any[]>([]);
    const [questions, setQuestions] = useState<any[]>([]);
    const [activeTab, setActiveTab] = useState<'info' | 'reviews' | 'qa'>('info');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get(`/colleges/slug/${slug}`).then((res) => {
            setCollege(res.data.data);
            setLoading(false);
            // Fetch reviews & QA
            if (res.data.data._id) {
                api.get(`/reviews/college/${res.data.data._id}`).then(r => setReviews(r.data.data.reviews || [])).catch(() => { });
                api.get(`/qa/college/${res.data.data._id}`).then(r => setQuestions(r.data.data.questions || [])).catch(() => { });
            }
        }).catch(() => setLoading(false));
    }, [slug]);

    const renderStars = (r: number) => Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={`star ${i < Math.round(r) ? '' : 'empty'}`}>★</span>
    ));

    if (loading) return <div className="page-container" style={{ padding: 60, textAlign: 'center', color: '#94a3b8' }}>{t('common.loading')}</div>;
    if (!college) return <div className="page-container" style={{ padding: 60, textAlign: 'center', color: '#ef4444' }}>College not found</div>;

    return (
        <div className="page-container" style={{ padding: '40px 24px' }}>
            {/* Header */}
            <div className="glass-card animate-fade-in-up" style={{ marginBottom: 24 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
                    <div>
                        <h1 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: 8 }}>{college.name[lang] || college.name.en}</h1>
                        <p style={{ color: '#94a3b8', marginBottom: 8 }}>📍 {college.location.address[lang] || college.location.address.en}</p>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <div className="stars">{renderStars(college.averageRating)}</div>
                            <span style={{ color: '#f59e0b', fontWeight: 700 }}>{college.averageRating.toFixed(1)}</span>
                            <span style={{ color: '#64748b', fontSize: '0.85rem' }}>({college.totalReviews} reviews)</span>
                        </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                        <span className={`badge ${college.type === 'Government' ? 'badge-govt' : college.type === 'Private' ? 'badge-private' : 'badge-autonomous'}`} style={{ fontSize: '0.85rem', padding: '6px 16px' }}>
                            {college.type}
                        </span>
                        {college.website && (
                            <p style={{ marginTop: 8 }}><a href={college.website} target="_blank" rel="noreferrer" style={{ color: '#0ea5e9', fontSize: '0.85rem' }}>🌐 Website</a></p>
                        )}
                    </div>
                </div>
            </div>

            {/* Tab Navigation */}
            <div style={{ display: 'flex', gap: 4, marginBottom: 24 }}>
                {(['info', 'reviews', 'qa'] as const).map((tab) => (
                    <button key={tab} onClick={() => setActiveTab(tab)} style={{
                        padding: '10px 24px', borderRadius: '10px 10px 0 0',
                        fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer', border: 'none',
                        background: activeTab === tab ? 'rgba(99, 102, 241, 0.2)' : 'transparent',
                        color: activeTab === tab ? '#818cf8' : '#64748b',
                        borderBottom: activeTab === tab ? '2px solid #6366f1' : '2px solid transparent',
                    }}>
                        {tab === 'info' ? '📋 Info' : tab === 'reviews' ? `⭐ ${t('colleges.reviews_tab')}` : `💬 ${t('colleges.qa_tab')}`}
                    </button>
                ))}
            </div>

            {/* Info Tab */}
            {activeTab === 'info' && (
                <div className="animate-fade-in-up">
                    <div className="glass-card" style={{ marginBottom: 20 }}>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 12, color: '#818cf8' }}>📝 Description</h3>
                        <p style={{ color: '#94a3b8', lineHeight: 1.7 }}>{college.description[lang] || college.description.en}</p>
                    </div>

                    <div className="glass-card" style={{ marginBottom: 20 }}>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 16, color: '#818cf8' }}>📚 {t('colleges.courses')}</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 12 }}>
                            {college.courses.map((c: any, i: number) => (
                                <div key={i} style={{ background: 'rgba(51, 65, 85, 0.5)', borderRadius: 10, padding: 14 }}>
                                    <div style={{ fontWeight: 600, marginBottom: 4 }}>{c.name[lang] || c.name.en}</div>
                                    <div style={{ color: '#94a3b8', fontSize: '0.8rem' }}>⏱️ {c.duration} • 💰 ₹{c.fee.toLocaleString()}/year</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="glass-card">
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 12, color: '#818cf8' }}>🏗️ {t('colleges.facilities')}</h3>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                            {college.facilities.map((f: string) => (
                                <span key={f} style={{ background: 'rgba(34, 197, 94, 0.1)', color: '#22c55e', padding: '6px 14px', borderRadius: 8, fontSize: '0.8rem', fontWeight: 500 }}>{f}</span>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Reviews Tab */}
            {activeTab === 'reviews' && (
                <div className="animate-fade-in-up">
                    {reviews.length === 0 ? (
                        <div className="glass-card" style={{ textAlign: 'center', padding: 40, color: '#64748b' }}>No reviews yet</div>
                    ) : reviews.map((rev: any) => (
                        <div key={rev._id} className="glass-card" style={{ marginBottom: 14 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                                <span style={{ fontWeight: 700 }}>{rev.title}</span>
                                <div className="stars">{renderStars(rev.overallRating)}</div>
                            </div>
                            <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: 10 }}>{rev.comment}</p>
                            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', fontSize: '0.8rem', color: '#64748b' }}>
                                <span>🏗️ {t('review.infrastructure')}: {rev.ratings.infrastructure}/5</span>
                                <span>💼 {t('review.placement')}: {rev.ratings.placement}/5</span>
                                <span>👨‍🏫 {t('review.faculty')}: {rev.ratings.faculty}/5</span>
                            </div>
                            <p style={{ marginTop: 8, fontSize: '0.75rem', color: '#475569' }}>by {rev.author?.name || 'Anonymous'}</p>
                        </div>
                    ))}
                </div>
            )}

            {/* Q&A Tab */}
            {activeTab === 'qa' && (
                <div className="animate-fade-in-up">
                    {questions.length === 0 ? (
                        <div className="glass-card" style={{ textAlign: 'center', padding: 40, color: '#64748b' }}>No questions yet. Be the first to ask!</div>
                    ) : questions.map((q: any) => (
                        <div key={q._id} className="glass-card" style={{ marginBottom: 14 }}>
                            <h4 style={{ fontWeight: 700, marginBottom: 6 }}>{q.title}</h4>
                            <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: 10 }}>{q.body}</p>
                            {q.answers.length > 0 && (
                                <div style={{ borderLeft: '2px solid #6366f1', paddingLeft: 14, marginTop: 10 }}>
                                    {q.answers.map((a: any, i: number) => (
                                        <div key={i} style={{ marginBottom: 8 }}>
                                            <p style={{ color: '#cbd5e1', fontSize: '0.85rem' }}>{a.body}</p>
                                            <p style={{ fontSize: '0.7rem', color: '#475569' }}>— {a.author?.name} ({a.author?.role})</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
