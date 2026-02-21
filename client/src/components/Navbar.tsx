import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Navbar() {
    const { t, i18n } = useTranslation();
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem('cc_user') || 'null');
    const isLoggedIn = !!localStorage.getItem('cc_token');

    const toggleLang = () => {
        const newLang = i18n.language === 'en' ? 'te' : 'en';
        i18n.changeLanguage(newLang);
    };

    const logout = () => {
        localStorage.removeItem('cc_token');
        localStorage.removeItem('cc_user');
        navigate('/login');
    };

    return (
        <nav style={{
            position: 'sticky', top: 0, zIndex: 50,
            background: 'rgba(15, 23, 42, 0.85)',
            backdropFilter: 'blur(20px)',
            borderBottom: '1px solid rgba(99, 102, 241, 0.15)',
            padding: '0 24px',
        }}>
            <div style={{
                maxWidth: 1280, margin: '0 auto',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                height: 64,
            }}>
                {/* Logo */}
                <Link to="/" style={{
                    fontSize: '1.4rem', fontWeight: 800,
                    background: 'linear-gradient(135deg, #818cf8, #0ea5e9)',
                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                    letterSpacing: '-0.02em',
                }}>
                    College<span style={{ WebkitTextFillColor: '#f59e0b' }}>Connect</span>
                </Link>

                {/* Desktop Links */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
                    <Link to="/" style={{ color: '#94a3b8', fontWeight: 500, fontSize: '0.9rem' }}>{t('nav.home')}</Link>
                    <Link to="/colleges" style={{ color: '#94a3b8', fontWeight: 500, fontSize: '0.9rem' }}>{t('nav.colleges')}</Link>

                    {isLoggedIn && user?.role === 'Admin' && (
                        <Link to="/admin" style={{ color: '#f59e0b', fontWeight: 500, fontSize: '0.9rem' }}>{t('nav.admin')}</Link>
                    )}

                    {/* Language Toggle */}
                    <button onClick={toggleLang} style={{
                        background: 'rgba(99, 102, 241, 0.1)', border: '1px solid rgba(99, 102, 241, 0.3)',
                        color: '#818cf8', padding: '6px 14px', borderRadius: 8,
                        cursor: 'pointer', fontWeight: 600, fontSize: '0.8rem',
                    }}>
                        {i18n.language === 'en' ? 'తెలుగు' : 'English'}
                    </button>

                    {isLoggedIn ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                            <span style={{ color: '#94a3b8', fontSize: '0.85rem' }}>{user?.name}</span>
                            <button onClick={logout} className="btn-secondary" style={{ padding: '6px 16px', fontSize: '0.8rem' }}>
                                {t('nav.logout')}
                            </button>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', gap: 8 }}>
                            <Link to="/login"><button className="btn-secondary" style={{ padding: '6px 16px', fontSize: '0.8rem' }}>{t('nav.login')}</button></Link>
                            <Link to="/register"><button className="btn-primary" style={{ padding: '6px 16px', fontSize: '0.8rem' }}>{t('nav.register')}</button></Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
}
