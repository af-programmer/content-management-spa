const fs = require('fs');
const path = require('path');

// קריאת קובץ db.json
const dbPath = path.join(__dirname, 'db.json');
const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

// הוספת updatedAt לכל הפוסטים
db.posts = db.posts.map((post, index) => {
  // יצירת תאריכים מהעבר - כל פוסט יקבל תאריך שונה
  const daysAgo = Math.floor(Math.random() * 365); // עד שנה אחורה
  const hoursAgo = Math.floor(Math.random() * 24);
  const minutesAgo = Math.floor(Math.random() * 60);
  
  const updatedAt = new Date();
  updatedAt.setDate(updatedAt.getDate() - daysAgo);
  updatedAt.setHours(updatedAt.getHours() - hoursAgo);
  updatedAt.setMinutes(updatedAt.getMinutes() - minutesAgo);
  
  return {
    ...post,
    updatedAt: updatedAt.toISOString()
  };
});

// שמירת הקובץ המעודכן
fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
console.log(`Updated ${db.posts.length} posts with updatedAt field`);
