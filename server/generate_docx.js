const fs = require('fs');
const path = require('path');
const {
  Document,
  Packer,
  Paragraph,
  TextRun,
  Table,
  TableRow,
  TableCell,
  HeadingLevel,
  AlignmentType,
  BorderStyle,
  WidthType,
  ShadingType,
  Header,
  Footer,
  PageNumber
} = require('docx');

// Colors matching Word document style
const NAVY_BLUE = '1F497D';
const GREEN_BG = 'E2EFDA';
const GREEN_BORDER = 'A9D08E';
const GREEN_TEXT = '375623';
const TABLE_HEADER_BG = '1F497D';
const TABLE_BORDER = 'D9D9D9';

// Helper to create instruction boxes ("HOW TO USE THIS SECTION")
function createInstructionBox(text) {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: {
      top: { style: BorderStyle.SINGLE, size: 4, color: GREEN_BORDER },
      bottom: { style: BorderStyle.SINGLE, size: 4, color: GREEN_BORDER },
      left: { style: BorderStyle.SINGLE, size: 4, color: GREEN_BORDER },
      right: { style: BorderStyle.SINGLE, size: 4, color: GREEN_BORDER },
    },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            shading: { fill: GREEN_BG, type: ShadingType.CLEAR },
            margins: { top: 120, bottom: 120, left: 180, right: 180 },
            children: [
              new Paragraph({
                children: [
                  new TextRun({ text: '✎ HOW TO USE THIS SECTION: ', bold: true, color: GREEN_TEXT, size: 20 }),
                  new TextRun({ text, italic: true, color: GREEN_TEXT, size: 20 })
                ]
              })
            ]
          })
        ]
      })
    ]
  });
}

// Create Document
const doc = new Document({
  sections: [
    {
      properties: {
        page: {
          margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 } // 1 inch margins
        }
      },
      headers: {
        default: new Header({
          children: [
            new Paragraph({
              alignment: AlignmentType.RIGHT,
              children: [
                new TextRun({ text: 'Note Taking Web Application', color: '888888', italic: true, size: 18 })
              ]
            })
          ]
        })
      },
      footers: {
        default: new Footer({
          children: [
            new Paragraph({
              alignment: AlignmentType.CENTER,
              children: [
                new TextRun({ text: 'Page ', color: '555555', size: 18 }),
                new TextRun({ children: [PageNumber.CURRENT], color: '555555', size: 18 })
              ]
            })
          ]
        })
      },
      children: [

        // Title Header
        new Paragraph({
          text: 'Table of Contents',
          heading: HeadingLevel.HEADING_1,
          spacing: { before: 200, after: 200 }
        }),

        createInstructionBox("Right-click this table in Word and choose 'Update Field' → 'Update entire table' once you've written your headings, and it will fill itself in automatically. Don't type page numbers by hand."),

        new Paragraph({ spacing: { after: 200 } }),

        // Manual TOC representation
        new Paragraph({ children: [new TextRun({ text: 'Table of Contents .................................................................................................................................................. 2', size: 20 })] }),
        new Paragraph({ children: [new TextRun({ text: '1. Introduction ...................................................................................................................................................... 3', bold: true, size: 20 })] }),
        new Paragraph({ children: [new TextRun({ text: '   1.1 Background ................................................................................................................................................. 3', size: 20 })] }),
        new Paragraph({ children: [new TextRun({ text: '   1.2 Problem Statement ..................................................................................................................................... 3', size: 20 })] }),
        new Paragraph({ children: [new TextRun({ text: '   1.3 Objectives .................................................................................................................................................... 3', size: 20 })] }),
        new Paragraph({ children: [new TextRun({ text: '   1.4 Scope and Limitations ................................................................................................................................ 3', size: 20 })] }),
        new Paragraph({ children: [new TextRun({ text: '2. Tech Stack ......................................................................................................................................................... 3', bold: true, size: 20 })] }),
        new Paragraph({ children: [new TextRun({ text: '3. Core Modules .................................................................................................................................................... 4', bold: true, size: 20 })] }),
        new Paragraph({ children: [new TextRun({ text: '   3.1 Main UI Modules ........................................................................................................................................ 4', size: 20 })] }),
        new Paragraph({ children: [new TextRun({ text: '   3.2 Main API Endpoints ................................................................................................................................... 4', size: 20 })] }),
        new Paragraph({ children: [new TextRun({ text: '4. Conclusion ......................................................................................................................................................... 5', bold: true, size: 20 })] }),
        new Paragraph({ children: [new TextRun({ text: '5. References .......................................................................................................................................................... 5', bold: true, size: 20 })] }),

        new Paragraph({ pageBreakBefore: true }),

        // SECTION 1: Introduction
        new Paragraph({
          text: '1. Introduction',
          heading: HeadingLevel.HEADING_1,
          spacing: { before: 200, after: 150 }
        }),

        createInstructionBox("This is where you explain, in plain language, what your project is and why you built it. Imagine explaining it to a friend who knows nothing about it. Aim for 1-2 pages total across the sub-parts below."),

        new Paragraph({ spacing: { after: 150 } }),

        // 1.1 Background
        new Paragraph({
          text: '1.1 Background',
          heading: HeadingLevel.HEADING_2,
          spacing: { before: 150, after: 100 }
        }),
        createInstructionBox("A few sentences on the general problem area. Example: 'Many small shops still record sales and stock by hand in notebooks, which is slow and error-prone.'"),
        new Paragraph({
          children: [
            new TextRun({ text: "In today's fast-paced digital world, individuals handle large volumes of daily information, including task lists, study notes, meeting summaries, and personal ideas. Traditional paper-based note-taking is prone to physical loss, degradation, and inefficiency during keyword searches. While default text tools exist on computers, users require a centralized, secure, and accessible platform to record, manage, and retrieve thoughts seamlessly from any browser without hardware restrictions.", size: 22 })
          ],
          spacing: { before: 100, after: 200 }
        }),

        // 1.2 Problem Statement
        new Paragraph({
          text: '1.2 Problem Statement',
          heading: HeadingLevel.HEADING_2,
          spacing: { before: 150, after: 100 }
        }),
        createInstructionBox("State the specific problem your project solves, in 2-3 sentences. Keep it simple: 'There is no easy way for X to do Y, so we built Z.'"),
        new Paragraph({
          children: [
            new TextRun({ text: "Users struggle to securely organize and retrieve personal notes across different sessions and shared computers. Existing local desktop text files lack user authentication and cloud synchronization, leaving confidential notes vulnerable to local system crashes or unauthorized access. To resolve this, we built the Note Taking Web Application—a full-stack, session-authenticated note manager with real-time cloud database persistence.", size: 22 })
          ],
          spacing: { before: 100, after: 200 }
        }),

        // 1.3 Objectives
        new Paragraph({
          text: '1.3 Objectives',
          heading: HeadingLevel.HEADING_2,
          spacing: { before: 150, after: 100 }
        }),
        createInstructionBox("List 3-5 short, concrete goals using bullet points. Start each with a verb: 'To build...', 'To allow users to...'"),
        new Paragraph({ bullet: { level: 0 }, children: [new TextRun({ text: 'To design and develop a responsive full-stack system that allows users to create, read, update, and delete (CRUD) personal notes.', size: 22 })] }),
        new Paragraph({ bullet: { level: 0 }, children: [new TextRun({ text: 'To implement secure salted password encryption (bcrypt) and persistent server sessions (express-session + connect-mongo).', size: 22 })] }),
        new Paragraph({ bullet: { level: 0 }, children: [new TextRun({ text: 'To enable real-time keyword filtering and search capabilities across user notes.', size: 22 })] }),
        new Paragraph({ bullet: { level: 0 }, children: [new TextRun({ text: 'To deploy cloud database persistence using MongoDB Atlas.', size: 22 })] }),

        new Paragraph({ spacing: { after: 200 } }),

        // 1.4 Scope and Limitations
        new Paragraph({
          text: '1.4 Scope and Limitations',
          heading: HeadingLevel.HEADING_2,
          spacing: { before: 150, after: 100 }
        }),
        createInstructionBox("What your project *does* do, and what it deliberately does *not* do. Every project has limits — stating them clearly is normal and expected, not a weakness."),
        new Paragraph({
          children: [
            new TextRun({ text: "Scope: ", bold: true, size: 22 }),
            new TextRun({ text: "Includes secure user registration/login, session management, full note CRUD operations, real-time search, and a glassmorphism responsive user interface.", size: 22 })
          ],
          spacing: { before: 100, after: 100 }
        }),
        new Paragraph({
          children: [
            new TextRun({ text: "Limitations: ", bold: true, size: 22 }),
            new TextRun({ text: "Requires an active internet connection to sync with MongoDB Atlas. Does not support real-time multi-user collaborative editing on a single note.", size: 22 })
          ],
          spacing: { before: 0, after: 200 }
        }),

        // SECTION 2: Tech Stack
        new Paragraph({
          text: '2. Tech Stack',
          heading: HeadingLevel.HEADING_1,
          spacing: { before: 200, after: 150 }
        }),
        createInstructionBox("List the tools, languages, and frameworks you used and *why* you picked each one. A short table is the clearest way to present this — fill in the example below."),
        
        new Paragraph({ spacing: { after: 150 } }),

        // Tech Stack Table
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          borders: {
            top: { style: BorderStyle.SINGLE, size: 4, color: TABLE_BORDER },
            bottom: { style: BorderStyle.SINGLE, size: 4, color: TABLE_BORDER },
            left: { style: BorderStyle.SINGLE, size: 4, color: TABLE_BORDER },
            right: { style: BorderStyle.SINGLE, size: 4, color: TABLE_BORDER },
            insideHorizontal: { style: BorderStyle.SINGLE, size: 4, color: TABLE_BORDER },
            insideVertical: { style: BorderStyle.SINGLE, size: 4, color: TABLE_BORDER }
          },
          rows: [
            new TableRow({
              children: [
                new TableCell({ shading: { fill: TABLE_HEADER_BG, type: ShadingType.CLEAR }, children: [new Paragraph({ children: [new TextRun({ text: 'Layer', bold: true, color: 'FFFFFF', size: 20 })] })] }),
                new TableCell({ shading: { fill: TABLE_HEADER_BG, type: ShadingType.CLEAR }, children: [new Paragraph({ children: [new TextRun({ text: 'Technology Used', bold: true, color: 'FFFFFF', size: 20 })] })] }),
                new TableCell({ shading: { fill: TABLE_HEADER_BG, type: ShadingType.CLEAR }, children: [new Paragraph({ children: [new TextRun({ text: 'Reason for Choosing', bold: true, color: 'FFFFFF', size: 20 })] })] })
              ]
            }),
            new TableRow({
              children: [
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: 'Frontend', bold: true, size: 20 })] })] }),
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: 'React.js (Vite)', size: 20 })] })] }),
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: 'Component-based UI architecture, fast state updates, and instant HMR development build speeds.', size: 20 })] })] })
              ]
            }),
            new TableRow({
              children: [
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: 'Styling', bold: true, size: 20 })] })] }),
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: 'Tailwind CSS', size: 20 })] })] }),
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: 'Utility-first styling framework enabling modern glassmorphism aesthetic and rapid responsive design.', size: 20 })] })] })
              ]
            }),
            new TableRow({
              children: [
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: 'Backend', bold: true, size: 20 })] })] }),
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: 'Node.js + Express', size: 20 })] })] }),
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: 'High-speed asynchronous non-blocking event-driven runtime for building scalable RESTful APIs.', size: 20 })] })] })
              ]
            }),
            new TableRow({
              children: [
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: 'Database', bold: true, size: 20 })] })] }),
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: 'MongoDB Atlas', size: 20 })] })] }),
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: 'Flexible cloud JSON document storage with seamless Mongoose object data modeling.', size: 20 })] })] })
              ]
            }),
            new TableRow({
              children: [
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: 'Version Control', bold: true, size: 20 })] })] }),
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: 'Git & GitHub', size: 20 })] })] }),
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: 'Standard source code version management and remote backup storage.', size: 20 })] })] })
              ]
            }),
            new TableRow({
              children: [
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: 'Other Tools', bold: true, size: 20 })] })] }),
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: 'VS Code & Nodemon', size: 20 })] })] }),
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: 'Modern IDE development environment and live automatic server reloader.', size: 20 })] })] })
              ]
            })
          ]
        }),

        new Paragraph({ pageBreakBefore: true }),

        // SECTION 3: Core Modules
        new Paragraph({
          text: '3. Core Modules',
          heading: HeadingLevel.HEADING_1,
          spacing: { before: 200, after: 150 }
        }),
        createInstructionBox("This is the heart of your report. Explain the main parts of your system: what the user sees (UI) and what happens behind the scenes (APIs). Use screenshots for the UI part if you can."),

        new Paragraph({ spacing: { after: 150 } }),

        // 3.1 Main UI Modules
        new Paragraph({
          text: '3.1 Main UI Modules',
          heading: HeadingLevel.HEADING_2,
          spacing: { before: 150, after: 100 }
        }),
        createInstructionBox("For each major screen/page of your app, write a short paragraph: what it's for, and a screenshot if possible. Copy this pattern for every screen."),

        new Paragraph({
          text: '3.1.1 Authentication Page (Login / Register)',
          heading: HeadingLevel.HEADING_3,
          spacing: { before: 150, after: 80 }
        }),
        new Paragraph({
          children: [
            new TextRun({ text: 'The Authentication module allows new users to register an account and returning users to securely log in. It features masked password fields, form validation, error message prompts (e.g., "Invalid email or password"), and seamlessly manages session cookies across browser refreshes.', size: 22 })
          ],
          spacing: { before: 50, after: 150 }
        }),

        new Paragraph({
          text: '3.1.2 Dashboard & Notes Management Page',
          heading: HeadingLevel.HEADING_3,
          spacing: { before: 150, after: 80 }
        }),
        new Paragraph({
          children: [
            new TextRun({ text: 'The Dashboard screen serves as the user\'s primary workspace. It fetches and displays all notes associated with the logged-in user in a responsive grid. Users can click "Add Note" to open a modal window, edit existing notes inline or via modal forms, and remove unwanted notes with immediate database synchronization.', size: 22 })
          ],
          spacing: { before: 50, after: 200 }
        }),

        // 3.2 Main API Endpoints
        new Paragraph({
          text: '3.2 Main API Endpoints',
          heading: HeadingLevel.HEADING_2,
          spacing: { before: 150, after: 100 }
        }),
        createInstructionBox("List the key backend routes your app uses. A table like this is the standard, easy-to-read way to show them — one row per endpoint."),

        new Paragraph({ spacing: { after: 150 } }),

        // API Endpoints Table
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          borders: {
            top: { style: BorderStyle.SINGLE, size: 4, color: TABLE_BORDER },
            bottom: { style: BorderStyle.SINGLE, size: 4, color: TABLE_BORDER },
            left: { style: BorderStyle.SINGLE, size: 4, color: TABLE_BORDER },
            right: { style: BorderStyle.SINGLE, size: 4, color: TABLE_BORDER },
            insideHorizontal: { style: BorderStyle.SINGLE, size: 4, color: TABLE_BORDER },
            insideVertical: { style: BorderStyle.SINGLE, size: 4, color: TABLE_BORDER }
          },
          rows: [
            new TableRow({
              children: [
                new TableCell({ shading: { fill: TABLE_HEADER_BG, type: ShadingType.CLEAR }, children: [new Paragraph({ children: [new TextRun({ text: 'Method', bold: true, color: 'FFFFFF', size: 20 })] })] }),
                new TableCell({ shading: { fill: TABLE_HEADER_BG, type: ShadingType.CLEAR }, children: [new Paragraph({ children: [new TextRun({ text: 'Endpoint', bold: true, color: 'FFFFFF', size: 20 })] })] }),
                new TableCell({ shading: { fill: TABLE_HEADER_BG, type: ShadingType.CLEAR }, children: [new Paragraph({ children: [new TextRun({ text: 'Description', bold: true, color: 'FFFFFF', size: 20 })] })] }),
                new TableCell({ shading: { fill: TABLE_HEADER_BG, type: ShadingType.CLEAR }, children: [new Paragraph({ children: [new TextRun({ text: 'Example Use', bold: true, color: 'FFFFFF', size: 20 })] })] })
              ]
            }),
            new TableRow({
              children: [
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: 'GET', bold: true, color: '0284C7', size: 20 })] })] }),
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: '/api/notes', size: 20 })] })] }),
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: 'Fetches all notes for logged-in user', size: 20 })] })] }),
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: 'Load list on page open', size: 20 })] })] })
              ]
            }),
            new TableRow({
              children: [
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: 'POST', bold: true, color: '16A34A', size: 20 })] })] }),
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: '/api/notes', size: 20 })] })] }),
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: 'Creates a new note item', size: 20 })] })] }),
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: "'Add New' button", size: 20 })] })] })
              ]
            }),
            new TableRow({
              children: [
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: 'PUT', bold: true, color: 'D97706', size: 20 })] })] }),
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: '/api/notes/:id', size: 20 })] })] }),
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: 'Updates an existing note item', size: 20 })] })] }),
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: "'Edit' button", size: 20 })] })] })
              ]
            }),
            new TableRow({
              children: [
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: 'DELETE', bold: true, color: 'DC2626', size: 20 })] })] }),
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: '/api/notes/:id', size: 20 })] })] }),
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: 'Deletes a note item', size: 20 })] })] }),
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: "'Delete' button", size: 20 })] })] })
              ]
            }),
            new TableRow({
              children: [
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: 'POST', bold: true, color: '16A34A', size: 20 })] })] }),
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: '/api/auth/register', size: 20 })] })] }),
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: 'Registers a new user account', size: 20 })] })] }),
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: "'Sign Up' form", size: 20 })] })] })
              ]
            }),
            new TableRow({
              children: [
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: 'POST', bold: true, color: '16A34A', size: 20 })] })] }),
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: '/api/auth/login', size: 20 })] })] }),
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: 'Authenticates user credentials', size: 20 })] })] }),
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: "'Sign In' form", size: 20 })] })] })
              ]
            })
          ]
        }),

        createInstructionBox("Replace the example rows above with your project's real endpoints. Keep one row per route — don't merge unrelated routes into one row."),

        new Paragraph({ pageBreakBefore: true }),

        // SECTION 4: Conclusion
        new Paragraph({
          text: '4. Conclusion',
          heading: HeadingLevel.HEADING_1,
          spacing: { before: 200, after: 150 }
        }),
        createInstructionBox("Wrap up in a short paragraph: what you built, what you learned, and one or two ideas for future improvement. 4-6 sentences is enough."),

        new Paragraph({
          children: [
            new TextRun({ text: "The Note Taking Web Application was successfully designed, developed, and connected to a cloud database infrastructure. By combining React.js and Vite on the frontend with Node.js, Express, and MongoDB Atlas on the backend, the project delivers a fast, responsive, and secure note management workspace. Through this project, core web engineering concepts were mastered, including RESTful API architecture, salted password security with bcrypt, state management, Vite proxy configurations, and cloud database DNS resolution. Future improvements include rich-text markdown formatting, visual category tags, and offline caching support.", size: 22 })
          ],
          spacing: { before: 100, after: 200 }
        }),

        // SECTION 5: References
        new Paragraph({
          text: '5. References',
          heading: HeadingLevel.HEADING_1,
          spacing: { before: 200, after: 150 }
        }),
        createInstructionBox("List any tutorials, documentation, or articles you used. One per line is fine — you don't need a special citation style for a beginner project unless your teacher asks for one."),

        new Paragraph({ children: [new TextRun({ text: 'React Documentation — https://react.dev', size: 22 })], spacing: { after: 80 } }),
        new Paragraph({ children: [new TextRun({ text: 'MDN Web Docs — https://developer.mozilla.org', size: 22 })], spacing: { after: 80 } }),
        new Paragraph({ children: [new TextRun({ text: 'Express.js Guide — https://expressjs.com', size: 22 })], spacing: { after: 80 } }),
        new Paragraph({ children: [new TextRun({ text: 'MongoDB Atlas Documentation — https://www.mongodb.com/docs/atlas/', size: 22 })], spacing: { after: 80 } }),
        new Paragraph({ children: [new TextRun({ text: 'Tailwind CSS Documentation — https://tailwindcss.com', size: 22 })], spacing: { after: 80 } })
      ]
    }
  ]
});

// Output files
const desktopDocxPath = path.join('C:', 'Users', 'N I T R O', 'OneDrive', 'Desktop', 'Note_Taking_App_Project_Report.docx');
const projectDocxPath = path.join(__dirname, '..', 'Note_Taking_App_Project_Report.docx');

Packer.toBuffer(doc).then((buffer) => {
  fs.writeFileSync(desktopDocxPath, buffer);
  fs.writeFileSync(projectDocxPath, buffer);
  console.log('Successfully created Word DOCX reports at:');
  console.log('1. ', desktopDocxPath);
  console.log('2. ', projectDocxPath);
  process.exit(0);
}).catch((err) => {
  console.error('Error creating DOCX:', err);
  process.exit(1);
});
