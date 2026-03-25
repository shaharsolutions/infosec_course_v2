window.courseData = {
  "name": "אבטחת מידע והגנת הפרטיות 2026 | Improve-IT",
  "splash": {
    "logo": "logos/1774333631508_improve-it_logo-removebg-preview.png",
    "audio": "audio/1774350304393_into-improve-it.wav",
    "title": "אבטחת מידע והגנת הפרטיות 2026 | Improve-IT",
    "styles": {
      "transparency": 90
    },
    "bgImage": "assets/new_scene_welcome.png",
    "content": "",
    "logoSize": 215,
    "logoBgColor": "#ffffff",
    "logoBgTransparency": 100
  },
  "screens": [
    {
      "id": "welcome",
      "logo": "logos/1774333631508_improve-it_logo-removebg-preview.png",
      "audio": "audio/1774333967765_1-leda.wav",
      "title": "",
      "styles": {
        "transparency": 60
      },
      "bgImage": "assets/new_scene_welcome.png",
      "content": "שלום לכם, אני מיה. בשנת 2026, המידע הוא הנכס היקר ביותר של כל ארגון. היום נלמד איך להגן על המידע האישי והעסקי שלנו בעידן של איומים מתקדמים ושינויי חקיקה דרמטיים.",
      "minDelay": 3,
      "logoBgColor": "#ffffff",
      "waitForAudio": false,
      "deletedRanges": [
        {
          "end": 2.276182083253602,
          "start": 0
        }
      ]
    },
    {
      "id": "objectives",
      "audio": "audio/1774350991591_2-leda.wav",
      "title": "מה נלמד היום?",
      "styles": {
        "transparency": 60
      },
      "bgImage": "assets/new_scene_welcome.png",
      "content": "נבצע סקירה של תיקון 13 לחוק הגנת הפרטיות, נכיר את חובות הדיווח החדשות, ננתח מקרי תקיפה אמיתיים מהשנים האחרונות ונלמד כלים פרקטיים להגנה יומיומית.",
      "endTime": 0,
      "minDelay": 3,
      "startTime": 0,
      "waitForAudio": false,
      "deletedRanges": []
    },
    {
      "id": "privacy-law-intro",
      "audio": "audio/1774334104779_3-leda.wav",
      "title": "תיקון 13 לחוק הגנת הפרטיות",
      "alerts": [
        {
          "icon": "fas fa-exclamation-triangle",
          "text": "אי-עמידה בתקנות עלולה לגרור קנסות של מאות אלפי שקלים לחברה.",
          "type": "danger",
          "title": "קנסות כבדים!",
          "animation": "slide-right",
          "waitForTyping": true
        }
      ],
      "styles": {
        "transparency": 60
      },
      "bgImage": "assets/new_scene_explanation.png",
      "content": "בשנת 2024-2025 עבר תיקון 13 ההיסטורי לחוק הגנת הפרטיות. התיקון מעניק לרשות להגנת הפרטיות סמכויות אכיפה חסרות תקדים, כולל קנסות מינהליים שיכולים להגיע למאות אלפי שקלים גם לעסקים קטנים.",
      "minDelay": 3,
      "waitForAudio": false
    },
    {
      "id": "sensitive-info",
      "audio": "audio/1774338925760_4-leda.wav",
      "cards": [
        {
          "icon": "fas fa-fingerprint",
          "text": "טביעות אצבע, זיהוי פנים ומבנה קשתית העין.",
          "title": "נתונים ביומטריים"
        },
        {
          "icon": "fas fa-map-marker-alt",
          "text": "מעקב GPS קבוע אחרי עובדים או לקוחות.",
          "title": "נתוני מיקום"
        },
        {
          "icon": "fas fa-money-bill-wave",
          "text": "נתוני שכר, מצב חשבון בנק ודירוג אשראי.",
          "title": "מידע כלכלי"
        }
      ],
      "title": "הגדרת מידע רגיש (2026)",
      "styles": {
        "transparency": 60
      },
      "bgImage": "assets/new_scene_explanation.png",
      "content": "החוק מרחיב את הגדרת המידע הרגיש. היום, לא רק נתונים רפואיים או דעות פוליטיות נחשבים לרגישים, אלא גם נתונים ביומטריים, נתוני מיקום קבועים ומידע על מצבו הכלכלי של אדם.\nלחצו על הכרטיסיות מטה כדי להפוך אותן.",
      "endTime": 0,
      "minDelay": 3,
      "startTime": 0,
      "waitForAudio": false,
      "deletedRanges": [
        {
          "end": 19.292954366015945,
          "start": 18.6926119545461
        }
      ]
    },
    {
      "id": "report-duty",
      "audio": "audio/1774335209074_5-leda.wav",
      "title": "חובת דיווח על אירוע אבטחה",
      "alerts": [
        {
          "icon": "fas fa-clock",
          "text": "הדיווח חייב להתבצע תוך 72 שעות מרגע הגילוי הראשוני של האירוע.",
          "type": "warning",
          "title": "זמן תגובה קריטי"
        }
      ],
      "styles": {
        "transparency": 60
      },
      "bgImage": "assets/new_scene_explanation.png",
      "content": "קרה אירוע? עליכם לדווח לרשות להגנת הפרטיות תוך 72 שעות מרגע הגילוי. אי-דיווח נחשב לעבירה חמורה וגורר סנקציות כבדות, במיוחד אם המידע הדלף כולל נתונים אישיים של לקוחות.",
      "minDelay": 3,
      "question": null,
      "waitForAudio": false
    },
    {
      "id": "case-study-1-intro",
      "audio": "audio/1774333876449_6-leda.wav",
      "title": "סיפור מקרה: מתקפת שרשרת אספקה - Hertz (2025)",
      "styles": {
        "transparency": 60
      },
      "bgImage": "assets/new_scene_explanation.png",
      "content": "בשנת 2025, ענקית הרכב Hertz נפגעה בעקבות פריצה לספקית שירות ניהול הקבצים שלה (Cleo Communications). התוקפים ניצלו פרצה בתוכנה של הספק כדי להגיע למידע רגיש של לקוחות Hertz.",
      "minDelay": 3,
      "question": null,
      "waitForAudio": false
    },
    {
      "id": "case-study-1-result",
      "audio": "audio/1774339069358_7-leda.wav",
      "title": "מה למדנו מהמקרה?",
      "styles": {
        "transparency": 60
      },
      "bgImage": "assets/new_scene_explanation.png",
      "content": "גם אם הארגון שלכם מאובטח, אתם חשופים דרך הספקים שלכם. תיקון 13 מחייב ארגונים לוודא שגם הספקים שלהם עומדים בסטנדרטים של אבטחת מידע, אחרת האחריות המשפטית עלולה ליפול עליכם.",
      "endTime": 0,
      "minDelay": 3,
      "question": null,
      "startTime": 0,
      "waitForAudio": false,
      "deletedRanges": []
    },
    {
      "id": "phishing-2026",
      "audio": "audio/1774339126535_8-leda.wav",
      "title": "פישינג והתחזות (2023-2026)",
      "styles": {
        "transparency": 60
      },
      "bgImage": "assets/new_scene_explanation.png",
      "content": "בשנים 2023-2026 ראינו גלי תקיפה רחבים בהם תוקפים התחזו לגופים כמו כביש 6, דואר ישראל ורשות המסים. הם שלחו הודעות SMS עם לינק לתשלום חוב כביכול, במטרה לגנוב פרטי אשראי.",
      "endTime": 0,
      "minDelay": 3,
      "question": null,
      "startTime": 0,
      "waitForAudio": false,
      "deletedRanges": []
    },
    {
      "id": "phishing-auto-added",
      "logo": "",
      "type": "phishing-test",
      "audio": "audio/1774339233561_9-leda.wav",
      "title": "סימולציית פישינג - זיהוי באימייל",
      "styles": {
        "transparency": 60
      },
      "bgImage": "assets/bg_content.png",
      "content": "לפניכם דוגמה למייל פישינג. סמנו את כל נורות האזהרה במייל באמצעות לחיצה עליהן.",
      "endTime": 0,
      "minDelay": 3,
      "phishing": {
        "flags": [
          "sender",
          "greeting",
          "link"
        ]
      },
      "startTime": 0,
      "logoBgColor": "#38bdf8",
      "waitForAudio": false,
      "deletedRanges": []
    },
    {
      "id": "case-study-1-q",
      "audio": "audio/1774339292291_10-leda.wav",
      "title": "בדיקת הבנה: שרשרת אספקה",
      "styles": {
        "transparency": 60
      },
      "bgImage": "assets/new_scene_question.png",
      "content": "האם עסק קטן אחראי לפי חוק אם מידע דלף בגלל פריצה לתוכנת ענן חיצונית שהוא משתמש בה?",
      "endTime": 0,
      "minDelay": 3,
      "question": {
        "text": "האם עסק קטן אחראי לפי חוק אם מידע דלף בגלל פריצה לתוכנת ענן חיצונית שהוא משתמש בה?",
        "options": [
          {
            "text": "לא, זו אשמת חברת התוכנה בלבד.",
            "correct": false
          },
          {
            "text": "כן, בעל המאגר (העסק) אחראי לוודא את רמת האבטחה של ספקי השירות שלו.",
            "correct": true
          },
          {
            "text": "רק אם העסק לא שילם על חבילת אבטחה.",
            "correct": false
          }
        ],
        "feedback": "האחריות על המידע חלה על בעל המאגר, ועליו לבצע בקרת ספקים (Vendor Risk Management) תקופתית."
      },
      "startTime": 0,
      "waitForAudio": false,
      "deletedRanges": []
    },
    {
      "id": "case-study-2-intro",
      "audio": "audio/1774352450638_11-leda.wav",
      "title": "סיפור מקרה: המרכז הרפואי שמיר (2025)",
      "styles": {
        "transparency": 60
      },
      "bgImage": "assets/new_scene_explanation.png",
      "content": "בשנת 2025, במהלך חגי תשרי, המרכז הרפואי \"שמיר\" (אסף הרופא) חווה ניסיון שיבוש מערכות רחב היקף. מטרת התוקפים הייתה לשתק את פעילות בית החולים ולדרוש כופר עבור שחזור הנתונים.",
      "endTime": 0,
      "minDelay": 3,
      "question": null,
      "startTime": 0,
      "waitForAudio": false,
      "deletedRanges": []
    },
    {
      "id": "case-study-2-result",
      "audio": "audio/1774352464559_12-leda.wav",
      "title": "עירנות מצילת חיים",
      "styles": {
        "transparency": 60
      },
      "bgImage": "assets/new_scene_explanation.png",
      "content": "המתקפה נבלמה בזכות זיהוי מוקדם של מערך הסייבר הלאומי וצוותי ה-IT. המקרה ממחיש שבישראל, מתקפות סייבר הן לא רק נזק כלכלי אלא איום ממשי על חיי אדם ותפקוד מדינה.",
      "endTime": 0,
      "minDelay": 3,
      "question": null,
      "startTime": 0,
      "waitForAudio": false,
      "deletedRanges": []
    },
    {
      "id": "prevention-bec",
      "audio": "audio/1774333912943_13-leda.wav",
      "title": "איך מונעים הונאת ספקים?",
      "styles": {
        "transparency": 60
      },
      "bgImage": "assets/new_scene_explanation.png",
      "content": "כלל הזהב: אימות ערוץ כפול. בקשה לשינוי פרטי בנק? מרימים טלפון למספר המוכר (לא מהמייל החדש!) ומאמתים קולית את הבקשה לפני העברת כספים.",
      "minDelay": 3,
      "waitForAudio": false
    },
    {
      "id": "password-mfa",
      "audio": "audio/1774352481388_14-leda.wav",
      "cards": [
        {
          "icon": "fas fa-key",
          "text": "לפחות 12 תווים, שילוב של אותיות, מספרים וסימנים.",
          "title": "סיסמה חזקה"
        },
        {
          "icon": "fas fa-mobile-alt",
          "text": "עדיף להשתמש ב-Authenticator על פני SMS.",
          "title": "אפליקציית אימות"
        }
      ],
      "title": "סיסמאות ואימות דו-שלבי (MFA)",
      "styles": {
        "transparency": 60
      },
      "bgImage": "assets/new_scene_explanation.png",
      "content": "סיסמה לבד כבר לא מספיקה ב-2026. אימות דו-שלבי (אפליקציית Authenticator או קוד ב-SMS) הוא חובה לכל חשבון עסקי. הוא מונע 99% מניסיונות הפריצה לחשבונות.",
      "endTime": 0,
      "minDelay": 3,
      "question": null,
      "startTime": 0,
      "waitForAudio": false,
      "deletedRanges": []
    },
    {
      "id": "case-study-3-intro",
      "audio": "audio/1774340100790_15-leda.wav",
      "title": "סיפור מקרה: שירביט - Shirbit (2020)",
      "styles": {
        "transparency": 60
      },
      "bgImage": "assets/new_scene_explanation.png",
      "content": "בשנת 2020, אחד האירועים המכוננים בישראל היה הפריצה לחברת \"שירביט\". תוקפים השיגו גישה למאגר המידע, הדליפו מסמכים אישיים של לקוחות (כולל צילומי תעודות זהות) וניהלו מו\"מ פומבי ומביך בטלגרם.",
      "endTime": 0,
      "minDelay": 3,
      "startTime": 0,
      "waitForAudio": false,
      "deletedRanges": []
    },
    {
      "id": "case-study-3-result",
      "audio": "audio/1774340434807_16-leda.wav",
      "title": "נזק בלתי הפיך",
      "styles": {
        "transparency": 60
      },
      "bgImage": "assets/new_scene_explanation.png",
      "content": "האירוע הוביל למכירת החברה בהפסד ניכר ולתביעות פיצויים של מיליונים. המקרה של שירביט הוכיח שהפקרת אבטחת המידע יכולה להוביל לחיסול עסקי מוחלט של חברה ותיקה.",
      "endTime": 0,
      "minDelay": 3,
      "startTime": 0,
      "waitForAudio": false,
      "deletedRanges": []
    },
    {
      "id": "social-engineering",
      "audio": "audio/1774346486040_17-leda.wav",
      "title": "הנדסה חברתית",
      "styles": {
        "transparency": 60
      },
      "bgImage": "assets/new_scene_explanation.png",
      "content": "תוקפים לא תמיד פורצים דרך הקוד. לפעמים הם פשוט מבקשים. \"היי, אני מהתמיכה הטכנית, שכחתי את הסיסמה לשרת, יכול לשלוח לי?\". לעולם אל תמסרו פרטי גישה לאחרים.",
      "endTime": 0,
      "minDelay": 3,
      "startTime": 0,
      "waitForAudio": false,
      "deletedRanges": []
    },
    {
      "id": "shadow-it",
      "audio": "audio/1774346521436_18-leda.wav",
      "title": "סיכון: Shadow IT",
      "styles": {
        "transparency": 60
      },
      "bgImage": "assets/new_scene_explanation.png",
      "content": "שימוש באפליקציות שלא אושרו על ידי הארגון (כמו העלאת מסמכים עסקיים ל-AI ציבורי או אחסון בענן פרטי) הוא פרצת אבטחה חמורה. המידע הארגוני חייב להישאר במערכות הארגוניות.",
      "endTime": 0,
      "minDelay": 3,
      "question": null,
      "startTime": 0,
      "waitForAudio": false,
      "deletedRanges": []
    },
    {
      "id": "quiz-intro",
      "audio": "audio/1774346541967_19-leda.wav",
      "title": "בואו נבדוק מה למדנו",
      "styles": {
        "transparency": 60
      },
      "bgImage": "assets/new_scene_question.png",
      "content": "הגענו לשלב הסיכום. לפנינו מספר שאלות קצרות לווידוא הבנה של עקרונות אבטחת המידע והחוק.",
      "endTime": 0,
      "minDelay": 3,
      "question": null,
      "startTime": 0,
      "waitForAudio": false,
      "deletedRanges": []
    },
    {
      "id": "quiz-1",
      "audio": "audio/1774346564574_20-leda.wav",
      "title": "בוחן: מהי חובת הדיווח?",
      "styles": {
        "transparency": 60
      },
      "bgImage": "assets/new_scene_question.png",
      "content": "",
      "endTime": 0,
      "minDelay": 3,
      "question": {
        "text": "תוך כמה זמן יש לדווח על אירוע אבטחה חמור לרשות להגנת הפרטיות?",
        "options": [
          {
            "text": "בסוף החודש הקלנדרי.",
            "correct": false
          },
          {
            "text": "תוך 72 שעות מרגע הגילוי.",
            "correct": true
          },
          {
            "text": "רק אם המידע שנגנב הוא כספי.",
            "correct": false
          }
        ],
        "feedback": "72 שעות זה החלון המקסימלי לדיווח לפי התקנות החדשות."
      },
      "startTime": 0,
      "waitForAudio": false,
      "deletedRanges": []
    },
    {
      "id": "quiz-2",
      "audio": "audio/1774346583550_21-leda.wav",
      "title": "בוחן: הונאת ספקים",
      "styles": {
        "transparency": 60
      },
      "bgImage": "assets/new_scene_question.png",
      "content": "",
      "endTime": 0,
      "minDelay": 3,
      "question": {
        "text": "קיבלת מייל מספק ותיק המבקש שינוי פרטי חשבון בנק. מה הפעולה הנכונה?",
        "options": [
          {
            "text": "להעביר את התשלום מיד כדי לא לעכב את הסחורה.",
            "correct": false
          },
          {
            "text": "לשלוח מייל חוזר לספק ולאמת את הבקשה.",
            "correct": false
          },
          {
            "text": "להתקשר למספר המוכר של הספק ולאמת קולית את השינוי.",
            "correct": true
          }
        ],
        "feedback": "אימות בערוץ נפרד (טלפון) הוא הדרך היחידה למנוע הונאות BEC."
      },
      "startTime": 0,
      "waitForAudio": false,
      "deletedRanges": []
    },
    {
      "id": "quiz-3",
      "audio": "audio/1774346596862_22-leda.wav",
      "title": "בוחן: אימות דו-שלבי",
      "styles": {
        "transparency": 60
      },
      "bgImage": "assets/new_scene_question.png",
      "content": "",
      "endTime": 0,
      "minDelay": 3,
      "question": {
        "text": "למה חשוב להפעיל MFA (אימות דו-שלבי)?",
        "options": [
          {
            "text": "כי זה הופך את הכניסה למערכת למהירה יותר.",
            "correct": false
          },
          {
            "text": "כדי לספק שכבת הגנה נוספת למקרה שהסיסמה נגנבה.",
            "correct": true
          },
          {
            "text": "רק כי ה-IT דורש את זה.",
            "correct": false
          }
        ],
        "feedback": "השכבה הנוספת היא קריטית להגנה על החשבון."
      },
      "startTime": 0,
      "waitForAudio": false,
      "deletedRanges": []
    },
    {
      "id": "summary",
      "audio": "audio/1774346608808_23-leda.wav",
      "title": "סיכום וסיום",
      "styles": {
        "transparency": 60
      },
      "bgImage": "assets/new_scene_welcome.png",
      "content": "אבטחת מידע היא לא רק אחריות של מחלקת המחשוב - היא האחריות של כל אחד מאיתנו. עירנות, זהירות ועמידה בהוראות החוק יגנו עליכם ועל הארגון. תודה על השתתפותכם!",
      "endTime": 0,
      "minDelay": 3,
      "question": null,
      "startTime": 0,
      "waitForAudio": false,
      "deletedRanges": []
    },
    {
      "id": "officer_details",
      "audio": "audio/1774346623901_24-leda.wav",
      "title": "ממונה אבטחת מידע בארגון",
      "styles": {
        "transparency": 60
      },
      "bgImage": "assets/new_scene_welcome.png",
      "content": "לכל שאלה או דיווח על אירוע אבטחה, ניתן לפנות לממונה אבטחת המידע של הארגון:",
      "endTime": 0,
      "officer": {
        "name": "ישראל ישראלי",
        "role": "ממונה אבטחת מידע",
        "email": "security@org.co.il",
        "phone": "050-1234567"
      },
      "minDelay": 3,
      "startTime": 0,
      "waitForAudio": false,
      "deletedRanges": []
    }
  ],
  "globalStyles": {
    "transparency": 0
  }
};