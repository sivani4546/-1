// src/components/ScoreBoard.jsx
import React from 'react';

// שימי לב לסוגריים המסולסלים סביב { scores }
function ScoreBoard({ scores }) {

    // הגנה: אם scores לא הגיע מסיבה כלשהי, נציג 0 כדי לא לקרוס
    if (!scores) {
        return null;
    }

    return (
        <div className="scoreboard">
            <div className="score-item red">
                <div className="score-dot red"></div>
                {/* שימוש בסימן שאלה כדי למנוע שגיאות אם הנתונים חסרים */}
                <span>אדום: {scores.red || 0}</span>
            </div>
            <div className="score-item yellow">
                <div className="score-dot yellow"></div>
                <span>צהוב: {scores.yellow || 0}</span>
            </div>
        </div>
    );
}

export default ScoreBoard;