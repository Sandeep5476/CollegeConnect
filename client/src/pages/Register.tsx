import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';

export default function Register() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const [form, setForm] = useState({ name: '', email: '', password: '', role: 'Aspirant' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const res = await api.post('/auth/register', form);
            localStorage.setItem('cc_token', res.data.data.token);
            localStorage.setItem('cc_user', JSON.stringify(res.data.data.user));
            navigate('/');
        } catch (err: any) {
            setError(err.response?.data?.message || t('common.error'));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            minHeight: 'calc(100vh - 64px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: 24,
            background: 'radial-gradient(ellipse at center, rgba(14, 165, 233, 0.08) 0%, transparent 50%)',
        }}>
            <div className="glass-card animate-fade-in-up" style={{ width: '100%', maxWidth: 440 }}>
                <h2 style={{ fontSize: '1.6rem', fontWeight: 800, textAlign: 'center', marginBottom: 6 }}>{t('auth.register_title')}</h2>
                <p style={{ color: '#94a3b8', textAlign: 'center', marginBottom: 28, fontSize: '0.9rem' }}>{t('auth.register_subtitle')}</p>

                {error && <div style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', padding: '10px 14px', borderRadius: 8, marginBottom: 16, fontSize: '0.85rem' }}>{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: 16 }}>
                        <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.85rem', marginBottom: 6, fontWeight: 500 }}>{t('auth.name')}</label>
                        <input className="input-field" type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                    </div>
                    <div style={{ marginBottom: 16 }}>
                        <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.85rem', marginBottom: 6, fontWeight: 500 }}>{t('auth.email')}</label>
                        <input className="input-field" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                    </div>
                    <div style={{ marginBottom: 16 }}>
                        <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.85rem', marginBottom: 6, fontWeight: 500 }}>{t('auth.password')}</label>
                        <input className="input-field" type="password" required minLength={6} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
                    </div>
                    <div style={{ marginBottom: 24 }}>
                        <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.85rem', marginBottom: 6, fontWeight: 500 }}>{t('auth.role')}</label>
                        <select className="input-field" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                            <option value="Aspirant">{t('auth.role_aspirant')}</option>
                            <option value="Aspirant">{t('auth.role_student')}</option>
                        </select>
                    </div>
                    <button className="btn-primary" type="submit" style={{ width: '100%', padding: 14 }} disabled={loading}>
                        {loading ? t('common.loading') : t('auth.submit_register')}
                    </button>
                </form>

                <p style={{ textAlign: 'center', marginTop: 20, color: '#64748b', fontSize: '0.85rem' }}>
                    <Link to="/login">{t('auth.switch_to_login')}</Link>
                </p>
            </div>
        </div>
    );
}
