import { useAuthStore } from "../../../shared/store/auth.store";
import "./LoginPage.css";

function GoogleIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path fill="#4285F4" d="M21.35 12.2c0-.64-.06-1.26-.17-1.85H12v3.5h5.25a4.48 4.48 0 0 1-1.95 2.94v2.27h3.16c1.85-1.7 2.89-4.22 2.89-6.86Z" />
            <path fill="#34A853" d="M12 21.75c2.64 0 4.86-.88 6.48-2.38l-3.16-2.45c-.88.59-2 .94-3.32.94-2.55 0-4.71-1.72-5.48-4.04H3.26v2.53A9.79 9.79 0 0 0 12 21.75Z" />
            <path fill="#FBBC05" d="M6.52 13.82A5.9 5.9 0 0 1 6.21 12c0-.63.11-1.24.31-1.82V7.65H3.26A9.76 9.76 0 0 0 2.25 12c0 1.57.37 3.06 1.01 4.35l3.26-2.53Z" />
            <path fill="#EA4335" d="M12 6.14c1.44 0 2.73.49 3.75 1.46l2.81-2.81A9.43 9.43 0 0 0 12 2.25a9.79 9.79 0 0 0-8.74 5.4l3.26 2.53C7.29 7.86 9.45 6.14 12 6.14Z" />
        </svg>
    );
}

function BrandMark() {
    return (
        <span className="brand-mark" aria-hidden="true">
            <span className="brand-mark__orbit" />
            <span className="brand-mark__letter">R</span>
        </span>
    );
}

export const LoginPage = () => {
    const loginGoogle  = useAuthStore((s)=>s.loginGoogle);

    return (
        <main className="login-page">
            <section className="login-visual" aria-label="Tecnología para operaciones más inteligentes">
                <div className="visual-grid" aria-hidden="true" />
                <div className="visual-glow visual-glow--one" aria-hidden="true" />
                <div className="visual-glow visual-glow--two" aria-hidden="true" />

                <div className="visual-topline">
                    <span className="visual-topline__dot" aria-hidden="true" />
                    RODRIGO / OPERACIONES
                </div>

                <div className="system-visual" aria-hidden="true">
                    <svg className="network-map" viewBox="0 0 680 520" fill="none">
                        <defs>
                            <linearGradient id="line-gradient" x1="105" y1="60" x2="570" y2="460" gradientUnits="userSpaceOnUse">
                                <stop stopColor="#7689FF" stopOpacity="0.1" />
                                <stop offset="0.5" stopColor="#49D7FF" stopOpacity="0.75" />
                                <stop offset="1" stopColor="#8C7CFF" stopOpacity="0.08" />
                            </linearGradient>
                            <radialGradient id="core-gradient">
                                <stop stopColor="#60DCFF" stopOpacity="0.34" />
                                <stop offset="1" stopColor="#5167E8" stopOpacity="0" />
                            </radialGradient>
                        </defs>
                        <circle cx="340" cy="260" r="150" stroke="#8297C9" strokeOpacity=".16" />
                        <circle cx="340" cy="260" r="96" stroke="#8297C9" strokeOpacity=".2" strokeDasharray="5 8" />
                        <circle cx="340" cy="260" r="64" fill="url(#core-gradient)" />
                        <path d="M125 118 261 210M419 201l134-95M427 327l132 75M259 325l-137 89M340 164V67M340 356v99" stroke="url(#line-gradient)" strokeWidth="1.5" />
                        <path d="M213 89c52-34 116-51 181-41 67 11 126 51 162 106M550 372c-43 78-128 126-218 119-78-5-148-51-186-118" stroke="#69D9FF" strokeOpacity=".14" strokeDasharray="4 10" />
                        {[
                            [125, 118], [553, 106], [559, 402], [122, 414], [340, 67], [340, 455],
                        ].map(([cx, cy], index) => (
                            <g key={index}>
                                <circle cx={cx} cy={cy} r="8" fill="#071329" stroke="#6EDCFF" strokeOpacity=".65" />
                                <circle cx={cx} cy={cy} r="2.5" fill="#8BE7FF" />
                            </g>
                        ))}
                    </svg>

                    <div className="core-node">
                        <span className="core-node__pulse" />
                        <BrandMark />
                        <span>CORE</span>
                    </div>

                    <div className="data-card data-card--status">
                        <div className="data-card__header">
                            <span>Estado del sistema</span>
                            <span className="status-pill"><i /> En línea</span>
                        </div>
                        <strong>99,98%</strong>
                        <span className="data-card__caption">Disponibilidad operativa</span>
                        <div className="data-card__graph">
                            {[42, 55, 47, 70, 61, 82, 75, 92, 79, 96].map((height, index) => (
                                <i key={index} style={{ height: `${height}%` }} />
                            ))}
                        </div>
                    </div>

                    <div className="data-card data-card--sync">
                        <span className="sync-icon"><i /><i /><i /></span>
                        <div>
                            <strong>Datos sincronizados</strong>
                            <span>Actualizado hace un momento</span>
                        </div>
                    </div>

                    <div className="system-chip system-chip--left"><i /> NODO 04</div>
                    <div className="system-chip system-chip--right"><i /> FLUJO ACTIVO</div>
                </div>

                <div className="visual-copy">
                    <span className="visual-copy__eyebrow">Inteligencia en cada conexión</span>
                    <h2>Tu operación, en perfecta sincronía.</h2>
                    <p>Información clara, decisiones ágiles y control en tiempo real desde un solo lugar.</p>
                </div>
            </section>

            <section className="login-panel" aria-labelledby="login-title">
                <div className="login-form-wrap">
                    <div className="login-brand" aria-label="Rodrigo">
                        <BrandMark />
                        <span>rodrigo</span>
                    </div>

                    <header className="login-header">
                        <span className="login-eyebrow">Acceso a la plataforma</span>
                        <h1 id="login-title">Bienvenido de nuevo</h1>
                        <p>Inicia sesión con tu cuenta corporativa para continuar</p>
                    </header>

                    <div className="google-access-card">
                        <span className="google-access-card__icon"><GoogleIcon /></span>
                        <div>
                            <strong>Acceso seguro con Google</strong>
                            <p>Usaremos tu cuenta autorizada para identificarte.</p>
                        </div>
                        <span className="google-access-card__status" aria-label="Servicio disponible" />
                    </div>

                    <button
                        className="primary-button"
                        type="button"
                        onClick={loginGoogle}
                        aria-label="Iniciar sesión con Google"
                    >
                        <span className="primary-button__google"><GoogleIcon /></span>
                        <span>Iniciar sesión</span>
                        <span className="button-arrow" aria-hidden="true">→</span>
                    </button>

                    <p className="security-note">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <rect x="5" y="10" width="14" height="10" rx="2.5" />
                            <path d="M8.5 10V7.5a3.5 3.5 0 0 1 7 0V10" />
                            <path d="M12 14.25v2.5" />
                        </svg>
                        Conexión segura y datos protegidos
                    </p>
                </div>
            </section>
        </main>
    );
}
