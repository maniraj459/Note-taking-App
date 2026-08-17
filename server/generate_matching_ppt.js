const PptxGenJS = require('pptxgenjs');
const path = require('path');

const pptx = new PptxGenJS();
pptx.layout = 'LAYOUT_16x9';

// Color Palette matching modern tech defense slides
const DARK_BG = '0F172A'; // Slate 900
const NAVY = '1E293B';    // Slate 800
const BLUE = '0284C7';    // Sky 600
const LIGHT_BG = 'F8FAFC';// Slate 50
const WHITE = 'FFFFFF';
const DARK_TEXT = '1E293B';
const GRAY_TEXT = '64748B';

function createTitleSlide() {
  const slide = pptx.addSlide();
  slide.background = { color: DARK_BG };

  slide.addText('Note Taking Web Application', {
    x: 0.8,
    y: 2.0,
    w: 11.5,
    h: 1.2,
    fontSize: 42,
    bold: true,
    color: WHITE,
    fontFace: 'Arial'
  });

  slide.addText('A Full-Stack Project Built with the MERN Stack', {
    x: 0.8,
    y: 3.2,
    w: 11.5,
    h: 0.6,
    fontSize: 22,
    color: BLUE,
    fontFace: 'Arial'
  });

  slide.addText('Project Defense Presentation', {
    x: 0.8,
    y: 5.2,
    w: 11.5,
    h: 0.5,
    fontSize: 16,
    color: GRAY_TEXT,
    fontFace: 'Arial'
  });

  return slide;
}

function createHeaderSlide(title) {
  const slide = pptx.addSlide();
  slide.background = { color: LIGHT_BG };

  // Header Banner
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

// 1. Title Slide
createTitleSlide();

// 2. Introduction
const slide2 = createHeaderSlide('1. Introduction');
slide2.addText('• A simple full-stack note-taking platform where users can register, log in, and manage personal notes.', { x: 0.8, y: 1.5, w: 11.5, h: 0.6, fontSize: 16, color: DARK_TEXT });
slide2.addText('• Built to practice core concepts of full-stack web development and user session management.', { x: 0.8, y: 2.3, w: 11.5, h: 0.6, fontSize: 16, color: DARK_TEXT });
slide2.addText('• Combines a Node.js/Express backend with a React (Vite) frontend application.', { x: 0.8, y: 3.1, w: 11.5, h: 0.6, fontSize: 16, color: DARK_TEXT });
slide2.addText('• Persists user records and note entries securely in MongoDB Atlas using Mongoose ODM.', { x: 0.8, y: 3.9, w: 11.5, h: 0.6, fontSize: 16, color: DARK_TEXT });

// 3. Objectives
const slide3 = createHeaderSlide('2. Project Objectives');
const objs = [
  'Practice building RESTful APIs with Node.js and Express.',
  'Implement session-based user authentication using express-session and connect-mongo.',
  'Perform complete CRUD (Create, Read, Update, Delete) operations with MongoDB Atlas.',
  'Build a responsive React frontend that consumes the backend API seamlessly.',
  'Handle file uploads (note image attachments) with Multer middleware.'
];
objs.forEach((o, i) => {
  slide3.addText(`• ${o}`, { x: 0.8, y: 1.5 + i * 0.9, w: 11.5, h: 0.6, fontSize: 15, color: DARK_TEXT });
});

// 4. Tech Stack
const slide4 = createHeaderSlide('3. Technology Stack');
const stackRows = [
  [{ text: 'Layer', options: { bold: true, color: WHITE, fill: { color: NAVY } } },
   { text: 'Technologies & Libraries', options: { bold: true, color: WHITE, fill: { color: NAVY } } }],
  ['Backend', 'Node.js, Express.js, MongoDB Atlas, Mongoose, Express-session, connect-mongo, Bcrypt, Multer'],
  ['Frontend', 'React.js, Vite, React Router DOM, Axios, TailwindCSS, Lucide React (icons)']
];
slide4.addTable(stackRows, { x: 0.8, y: 1.5, w: 11.5, colW: [2.5, 9.0], fontSize: 14, border: { pt: 1, color: 'CBD5E1' } });

// 5. System Architecture
const slide5 = createHeaderSlide('4. System Architecture');
slide5.addText('• Client (React + Vite) and Server (Express) operate as decoupled applications.', { x: 0.8, y: 1.5, w: 11.5, h: 0.6, fontSize: 15, color: DARK_TEXT });
slide5.addText('• Client runs on port 5173, Server runs on port 5000.', { x: 0.8, y: 2.3, w: 11.5, h: 0.6, fontSize: 15, color: DARK_TEXT });
slide5.addText('• Axios forwards client HTTP requests with credentials (withCredentials: true).', { x: 0.8, y: 3.1, w: 11.5, h: 0.6, fontSize: 15, color: DARK_TEXT });
slide5.addText('• Express session cookies (stored in MongoDB via connect-mongo) track logged-in users.', { x: 0.8, y: 3.9, w: 11.5, h: 0.6, fontSize: 15, color: DARK_TEXT });
slide5.addText('• Static files and uploads are served directly from the backend /uploads directory.', { x: 0.8, y: 4.7, w: 11.5, h: 0.6, fontSize: 15, color: DARK_TEXT });

// 6. Backend Structure
const slide6 = createHeaderSlide('5. Backend Architecture (server/)');
const beItems = [
  'models/ — Mongoose schemas for User and Note collections.',
  'controllers/ — Business logic handlers for authentication and notes management.',
  'routes/ — Express router definitions mapping HTTP requests to controllers.',
  'middleware/ — Auth protection checks and Multer file upload configurations.',
  'config/ — MongoDB database connection logic and custom DNS handling.',
  'server.js — Main application entry point initializing CORS, session, and routes.'
];
beItems.forEach((item, idx) => {
  slide6.addText(`• ${item}`, { x: 0.8, y: 1.4 + idx * 0.8, w: 11.5, h: 0.6, fontSize: 14, color: DARK_TEXT });
});

// 7. Frontend Structure
const slide7 = createHeaderSlide('6. Frontend Architecture (client/src/)');
const feItems = [
  'api/ — Configured Axios instance with baseUrl and proxy target.',
  'context/ — AuthContext for global authentication session state.',
  'components/ — Reusable UI components (NoteCard, Header, Navbar, Modals).',
  'pages/ — Page views (Login, Register, Dashboard, EditNote, Profile).',
  'App.jsx — Root component handling declarative routes and global layout.'
];
feItems.forEach((item, idx) => {
  slide7.addText(`• ${item}`, { x: 0.8, y: 1.5 + idx * 0.9, w: 11.5, h: 0.6, fontSize: 15, color: DARK_TEXT });
});

// 8. Core Features
const slide8 = createHeaderSlide('7. Core Features');
const feats = [
  'User registration and login with salted bcrypt password hashing.',
  'Session persistence using cookies and MongoDB session storage.',
  'Complete Create, Read, Update, and Delete (CRUD) operations for notes.',
  'Image attachment support for notes via Multer.',
  'Owner-only permission validation for note editing and deletion.',
  'Responsive grid view displaying note cards with search filtering.'
];
feats.forEach((item, idx) => {
  slide8.addText(`• ${item}`, { x: 0.8, y: 1.4 + idx * 0.8, w: 11.5, h: 0.6, fontSize: 14, color: DARK_TEXT });
});

// 9. Data Models
const slide9 = createHeaderSlide('8. Data Models (Schemas)');
slide9.addText('User Schema', { x: 0.8, y: 1.4, fontSize: 18, bold: true, color: BLUE });
slide9.addText('• username (String, required)\n• email (String, unique, required)\n• password (String, hashed)\n• avatar (String)\n• timestamps (createdAt, updatedAt)', { x: 0.8, y: 1.9, w: 5.5, h: 3.5, fontSize: 14, color: DARK_TEXT, lineSpacing: 22 });

slide9.addText('Note Schema', { x: 6.8, y: 1.4, fontSize: 18, bold: true, color: BLUE });
slide9.addText('• title (String, required)\n• body / content (String, required)\n• image (String)\n• author (ObjectId, ref: User)\n• timestamps (createdAt, updatedAt)', { x: 6.8, y: 1.9, w: 5.5, h: 3.5, fontSize: 14, color: DARK_TEXT, lineSpacing: 22 });

// 10. Authentication Flow
const slide10 = createHeaderSlide('9. Authentication Flow');
const flow = [
  '1. User submits credentials via Registration or Login form.',
  '2. Server validates input and compares hashed passwords using bcrypt.',
  '3. On successful authentication, user session is initialized in req.session.',
  '4. Session object is serialized and saved in MongoDB Atlas via connect-mongo.',
  '5. Protected backend routes check req.session.user before allowing access.'
];
flow.forEach((step, idx) => {
  slide10.addText(step, { x: 0.8, y: 1.5 + idx * 0.9, w: 11.5, h: 0.6, fontSize: 15, color: DARK_TEXT });
});

// 11. API Routes Overview
const slide11 = createHeaderSlide('10. API Routes Overview');
const routeRows = [
  [{ text: 'Category', options: { bold: true, color: WHITE, fill: { color: NAVY } } },
   { text: 'Method', options: { bold: true, color: WHITE, fill: { color: NAVY } } },
   { text: 'Endpoint', options: { bold: true, color: WHITE, fill: { color: NAVY } } },
   { text: 'Access', options: { bold: true, color: WHITE, fill: { color: NAVY } } }],
  ['Auth', 'POST', '/api/auth/register', 'Public'],
  ['Auth', 'POST', '/api/auth/login', 'Public'],
  ['Auth', 'POST', '/api/auth/logout', 'Protected'],
  ['Auth', 'GET', '/api/auth/me', 'Protected'],
  ['Notes', 'GET', '/api/notes', 'Protected'],
  ['Notes', 'GET', '/api/notes/:id', 'Protected'],
  ['Notes', 'POST', '/api/notes', 'Protected'],
  ['Notes', 'PUT', '/api/notes/:id', 'Protected'],
  ['Notes', 'DELETE', '/api/notes/:id', 'Protected']
];
slide11.addTable(routeRows, { x: 0.8, y: 1.4, w: 11.5, colW: [1.8, 1.8, 4.5, 3.4], fontSize: 12, border: { pt: 1, color: 'CBD5E1' } });

// 12. How to Run the Project
const slide12 = createHeaderSlide('11. How to Run the Project');
const steps = [
  '1. Configure Database: Connect MongoDB Atlas URI in server/.env.',
  '2. Start Backend: cd server -> npm install -> npm run dev (runs on port 5000).',
  '3. Start Frontend: cd client -> npm install -> npm run dev (runs on port 5173).',
  '4. Access Application: Open http://localhost:5173 in any modern browser.'
];
steps.forEach((st, idx) => {
  slide12.addText(st, { x: 0.8, y: 1.5 + idx * 1.0, w: 11.5, h: 0.7, fontSize: 16, color: DARK_TEXT });
});

// 13. Challenges & Learnings
const slide13 = createHeaderSlide('12. Challenges & Learnings');
const challenges = [
  'Understanding session-based cookies vs JWT token-based authentication.',
  'Handling file upload streaming and static directory serving with Multer.',
  'Managing global authentication state across React pages with Context API.',
  'Resolving Windows IPv4/IPv6 localhost DNS lookup and proxy routing issues (CORS, credentials).'
];
challenges.forEach((ch, idx) => {
  slide13.addText(`• ${ch}`, { x: 0.8, y: 1.5 + idx * 1.0, w: 11.5, h: 0.7, fontSize: 15, color: DARK_TEXT });
});

// 14. Conclusion & Thank You
const slide14 = createHeaderSlide('13. Conclusion');
slide14.addText('• This project demonstrates a complete full-stack web development workflow: from database modeling to a responsive user interface.', { x: 0.8, y: 1.6, w: 11.5, h: 0.8, fontSize: 16, color: DARK_TEXT });
slide14.addText('• It covers essential full-stack engineering fundamentals: authentication, CRUD operations, file uploads, and client-server REST communication.', { x: 0.8, y: 2.6, w: 11.5, h: 0.8, fontSize: 16, color: DARK_TEXT });

slide14.addText('Thank You!', { x: 0.8, y: 4.2, w: 11.5, h: 0.8, fontSize: 36, bold: true, color: BLUE, align: 'center' });

// Save outputs
const desktopPath = path.join('C:', 'Users', 'N I T R O', 'OneDrive', 'Desktop', 'Note_Taking_App_Defense_Presentation.pptx');
const projectPath = path.join(__dirname, '..', 'Note_Taking_App_Defense_Presentation.pptx');

pptx.writeFile({ fileName: desktopPath }).then(() => {
  return pptx.writeFile({ fileName: projectPath });
}).then(() => {
  console.log('Successfully generated matching defense presentation pptx at:');
  console.log('1. ', desktopPath);
  console.log('2. ', projectPath);
  process.exit(0);
}).catch((err) => {
  console.error('Error generating PPT:', err);
  process.exit(1);
});
