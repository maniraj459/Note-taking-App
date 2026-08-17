const PptxGenJS = require('pptxgenjs');
const path = require('path');

const pptx = new PptxGenJS();

pptx.layout = 'LAYOUT_16x9';

// Color Palette
const NAVY = '1E293B';
const BLUE = '0284C7';
const LIGHT_BG = 'F8FAFC';
const WHITE = 'FFFFFF';
const DARK_TEXT = '0F172A';
const GRAY_TEXT = '64748B';

// Slide 1: Title Slide
const slide1 = pptx.addSlide();
slide1.background = { color: NAVY };
slide1.addText('Note Taking Web Application', {
  x: 0.8,
  y: 2.2,
  w: 11.5,
  h: 1.2,
  fontSize: 40,
  bold: true,
  color: WHITE,
  fontFace: 'Arial',
});
slide1.addText('Full-Stack Web Development Project Presentation', {
  x: 0.8,
  y: 3.4,
  w: 11.5,
  h: 0.6,
  fontSize: 22,
  color: BLUE,
  fontFace: 'Arial',
});
slide1.addText('Technologies: React.js | Vite | Node.js | Express.js | MongoDB Atlas', {
  x: 0.8,
  y: 5.5,
  w: 11.5,
  h: 0.5,
  fontSize: 14,
  color: GRAY_TEXT,
  fontFace: 'Arial',
});

// Helper for Content Slides
function createContentSlide(title) {
  const slide = pptx.addSlide();
  slide.background = { color: LIGHT_BG };
  
  // Header bar shape
  slide.addShape('rect', {
    x: 0,
    y: 0,
    w: 13.33,
    h: 1.1,
    fill: { color: NAVY },
    line: { color: NAVY }
  });
  
  slide.addText(title, {
    x: 0.8,
    y: 0.25,
    w: 11.5,
    h: 0.6,
    fontSize: 24,
    bold: true,
    color: WHITE,
    fontFace: 'Arial'
  });

  return slide;
}

// Slide 2: Introduction & Problem Statement
const slide2 = createContentSlide('1. Introduction & Problem Statement');
slide2.addText('Background', { x: 0.8, y: 1.4, fontSize: 18, bold: true, color: BLUE });
slide2.addText('• Traditional paper note-taking leads to physical loss and search inefficiency.\n• Modern users require an accessible, cloud-synced workspace from any web browser.', { x: 0.8, y: 1.8, w: 5.5, h: 2.2, fontSize: 14, color: DARK_TEXT, lineSpacing: 22 });

slide2.addText('Problem Statement', { x: 6.8, y: 1.4, fontSize: 18, bold: true, color: BLUE });
slide2.addText('• Desktop text editors lack secure cloud synchronization and multi-device access.\n• Shared computers present security risks without dedicated user authentication.', { x: 6.8, y: 1.8, w: 5.5, h: 2.2, fontSize: 14, color: DARK_TEXT, lineSpacing: 22 });

// Slide 3: Project Objectives
const slide3 = createContentSlide('2. Project Objectives');
const objectives = [
  'Full-Stack Architecture: Build a responsive client-server web application.',
  'Secure Authentication: Implement password hashing (bcrypt) and session persistence.',
  'CRUD Capabilities: Full note creation, real-time editing, searching, and deletion.',
  'Cloud Persistence: Store user accounts and note data securely on MongoDB Atlas.',
  'Modern UI/UX: Deliver an intuitive glassmorphism interface using Tailwind CSS.'
];
objectives.forEach((obj, idx) => {
  slide3.addText(`0${idx + 1}`, { x: 0.8, y: 1.5 + idx * 0.9, w: 0.6, h: 0.6, fontSize: 20, bold: true, color: BLUE });
  slide3.addText(obj, { x: 1.5, y: 1.5 + idx * 0.9, w: 10.5, h: 0.6, fontSize: 15, color: DARK_TEXT });
});

// Slide 4: Tech Stack
const slide4 = createContentSlide('3. Technology Stack');
const rows = [
  [ { text: 'Layer', options: { bold: true, color: WHITE, fill: { color: NAVY } } },
    { text: 'Technology', options: { bold: true, color: WHITE, fill: { color: NAVY } } },
    { text: 'Key Reason for Choice', options: { bold: true, color: WHITE, fill: { color: NAVY } } } ],
  [ 'Frontend', 'React.js + Vite', 'Component-based architecture & ultra-fast HMR updates' ],
  [ 'Styling', 'Tailwind CSS', 'Utility-first framework for clean, responsive UI components' ],
  [ 'Backend', 'Node.js + Express', 'High-speed asynchronous I/O REST API processing' ],
  [ 'Database', 'MongoDB Atlas', 'Scalable JSON document storage with Mongoose ODM' ],
  [ 'Auth & Session', 'express-session + bcrypt', 'Salted password encryption and MongoDB session store' ]
];
slide4.addTable(rows, { x: 0.8, y: 1.5, w: 11.5, colW: [2.0, 3.0, 6.5], fontSize: 13, border: { pt: 1, color: 'CBD5E1' } });

// Slide 5: Core Features
const slide5 = createContentSlide('4. Core System Features');
slide5.addText('🔐 User Authentication', { x: 0.8, y: 1.5, fontSize: 16, bold: true, color: BLUE });
slide5.addText('Secure registration, password hashing, and persistent cookie-based login state.', { x: 0.8, y: 1.9, w: 5.5, h: 1.2, fontSize: 13, color: DARK_TEXT });

slide5.addText('📝 Complete Note CRUD', { x: 6.8, y: 1.5, fontSize: 16, bold: true, color: BLUE });
slide5.addText('Create, view, update, and delete notes instantly with cloud database sync.', { x: 6.8, y: 1.9, w: 5.5, h: 1.2, fontSize: 13, color: DARK_TEXT });

slide5.addText('🔍 Instant Search & Filter', { x: 0.8, y: 3.5, fontSize: 16, bold: true, color: BLUE });
slide5.addText('Filter notes in real time by title or content keywords as you type.', { x: 0.8, y: 3.9, w: 5.5, h: 1.2, fontSize: 13, color: DARK_TEXT });

slide5.addText('🎨 Glassmorphism UI', { x: 6.8, y: 3.5, fontSize: 16, bold: true, color: BLUE });
slide5.addText('Sleek translucent panels, custom micro-interactions, and mobile responsiveness.', { x: 6.8, y: 3.9, w: 5.5, h: 1.2, fontSize: 13, color: DARK_TEXT });

// Slide 6: API Endpoints
const slide6 = createContentSlide('5. REST API Architecture');
const apiRows = [
  [ { text: 'Method', options: { bold: true, color: WHITE, fill: { color: NAVY } } },
    { text: 'Endpoint', options: { bold: true, color: WHITE, fill: { color: NAVY } } },
    { text: 'Description', options: { bold: true, color: WHITE, fill: { color: NAVY } } } ],
  [ 'POST', '/api/auth/register', 'Register a new user account' ],
  [ 'POST', '/api/auth/login', 'Authenticate credentials & create session' ],
  [ 'GET', '/api/auth/me', 'Fetch current active user session profile' ],
  [ 'GET', '/api/notes', 'Retrieve all notes belonging to logged-in user' ],
  [ 'POST', '/api/notes', 'Create a new note record' ],
  [ 'PUT', '/api/notes/:id', 'Update an existing note' ],
  [ 'DELETE', '/api/notes/:id', 'Delete a note record' ]
];
slide6.addTable(apiRows, { x: 0.8, y: 1.4, w: 11.5, colW: [1.8, 3.5, 6.2], fontSize: 12, border: { pt: 1, color: 'CBD5E1' } });

// Slide 7: Conclusion & Learnings
const slide7 = createContentSlide('6. Conclusion & Learnings');
slide7.addText('Key Learnings & Successes', { x: 0.8, y: 1.5, fontSize: 18, bold: true, color: BLUE });
slide7.addText('• Mastered end-to-end full-stack integration with React, Express, and MongoDB.\n• Implemented secure cookie-based session management backed by MongoStore.\n• Optimized Vite proxy routing to resolve localhost and CORS challenges.', { x: 0.8, y: 2.0, w: 11.5, h: 1.8, fontSize: 14, color: DARK_TEXT, lineSpacing: 22 });

slide7.addText('Future Scope', { x: 0.8, y: 4.2, fontSize: 18, bold: true, color: BLUE });
slide7.addText('• Rich-text markdown support and tags color coding.\n• Dark mode toggle and offline local storage synchronization.', { x: 0.8, y: 4.7, w: 11.5, h: 1.5, fontSize: 14, color: DARK_TEXT, lineSpacing: 22 });

// Slide 8: Thank You
const slide8 = pptx.addSlide();
slide8.background = { color: NAVY };
slide8.addText('Thank You!', { x: 0.8, y: 2.5, w: 11.5, h: 1.0, fontSize: 48, bold: true, color: WHITE, align: 'center' });
slide8.addText('Questions & Answers', { x: 0.8, y: 3.8, w: 11.5, h: 0.6, fontSize: 24, color: BLUE, align: 'center' });

// Output path
const desktopPath = path.join('C:', 'Users', 'N I T R O', 'OneDrive', 'Desktop', 'Note_Taking_App_Presentation.pptx');

pptx.writeFile({ fileName: desktopPath }).then((fileName) => {
  console.log('Saved presentation to:', fileName);
  process.exit(0);
}).catch((err) => {
  console.error('Error generating PPT:', err);
  process.exit(1);
});
