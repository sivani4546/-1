// src/components/WelcomeScreen.jsx
import React from 'react';

function WelcomeScreen({ onStart, rows, setRows, columns, setColumns }) {
    return (
        <div className="welcome-screen">
            <h1 className="main-title">4 IN A ROW</h1>

            <p style={{ fontSize: '1.2rem', marginBottom: '10px', opacity: 0.8 }}>
                ניתן לראות במשחק :
            </p>
                <p style={{ fontSize: '1.2rem', marginBottom: '10px', opacity: 0.8 }}>
                1. כפתור reset
            </p>
                <p style={{ fontSize: '1.2rem', marginBottom: '10px', opacity: 0.8 }}>
                2. בחירת גודל לוח
                </p>
                    <p style={{ fontSize: '1.2rem', marginBottom: '10px', opacity: 0.8 }}>
                3. אנימציה
                    </p>
                        <p style={{ fontSize: '1.2rem', marginBottom: '10px', opacity: 0.8 }}>
                4. סטטיסטיקה
                        </p>
                            <p style={{ fontSize: '1.2rem', marginBottom: '10px', opacity: 0.8 }}>
                5. רמז
                            </p>
                                <p style={{ fontSize: '1.2rem', marginBottom: '10px', opacity: 0.8 }}>
                6. טיימר זמנים
            </p>
            <p style={{ fontSize: '1.2rem', marginBottom: '30px', opacity: 0.8 }}>
                הגדירו את גודל הלוח והתחילו לשחק!
            </p>

            {/* אזור ההגדרות החדש */}
            <div className="settings-panel" style={{ marginBottom: '30px', background: 'rgba(255,255,255,0.1)' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    <label style={{ fontSize: '0.9rem' }}>רוחב (עמודות)</label>
                    <input
                        type="number"
                        value={columns}
                        onChange={(e) => setColumns(e.target.value)}
                        style={{ width: '80px', textAlign: 'center' }}
                    />
                </div>

                <span style={{ fontSize: '1.5rem', alignSelf: 'center', marginTop: '15px' }}>X</span>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    <label style={{ fontSize: '0.9rem' }}>גובה (שורות)</label>
                    <input
                        type="number"
                        value={rows}
                        onChange={(e) => setRows(e.target.value)}
                        style={{ width: '80px', textAlign: 'center' }}
                    />
                </div>
            </div>

            <button className="btn-primary" style={{ padding: '15px 50px', fontSize: '1.5rem' }} onClick={onStart}>
                התחל משחק ▶
            </button>
        </div>
    );
}

export default WelcomeScreen;