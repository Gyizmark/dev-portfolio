export const projects = [
  {
    id: 'taskflow',
    title: 'TaskFlow',
    tagline: 'A clean to-do app with drag-and-drop and local storage',
    description:
      'A task management web app built with React and Tailwind CSS. Users can create, organize, and delete tasks across three columns — To Do, In Progress, and Done. State persists in localStorage so nothing is lost on refresh.',
    tags: ['React', 'Tailwind CSS', 'localStorage', 'JavaScript'],
    status: 'production',
    stars: 12,
    year: '2024',
    links: {
      github: 'https://github.com/Gyiz',
      live: 'https://example.com',
    },
    featured: true,
    metrics: ['3 columns', 'localStorage persist', 'Mobile responsive'],
    detail: {
      overview:
        'TaskFlow is a personal productivity app I built to practice React state management and component design. It mimics a basic Kanban board where you can move tasks between columns and everything saves automatically to the browser.',
      problem:
        'I kept forgetting tasks during study sessions and wanted a simple tool I could open in the browser without signing up anywhere. Most todo apps felt too bloated, so I built a minimal one from scratch.',
      features: [
        'Add, edit, and delete tasks across three status columns',
        'Persistent state using localStorage — data survives page refresh',
        'Clean responsive layout built entirely with Tailwind CSS',
        'Task count badge on each column header',
        'Empty state illustration when a column has no tasks',
        'Keyboard-accessible — all actions work without a mouse',
      ],
      techStack: [
        { category: 'Frontend', items: ['React.js', 'Tailwind CSS', 'JavaScript (ES6+)'] },
        { category: 'State', items: ['React useState', 'React useEffect', 'localStorage API'] },
        { category: 'Tooling', items: ['Vite', 'npm', 'Git'] },
        { category: 'Deployment', items: ['Vercel'] },
      ],
      challenges: [
        {
          title: 'Keeping localStorage in sync with React state',
          body: 'The tricky part was making sure the localStorage write happened after every state change without causing stale reads on initial load. I solved it with a useEffect that watches the tasks array and writes on every change, and a separate initialiser function that reads from storage on first mount.',
        },
        {
          title: 'Making the layout work on mobile',
          body: 'Three side-by-side columns break on small screens. I used Tailwind\'s responsive prefixes to stack them vertically on mobile and switch to a horizontal grid on md and above.',
        },
        {
          title: 'Controlled vs uncontrolled inputs for inline editing',
          body: 'Inline task editing required keeping a local edit state per task without losing the global list state. I ended up lifting the edit value into a temporary piece of state and committing it on blur or Enter keypress.',
        },
      ],
      lessons: [
        'useEffect dependency arrays are easy to get wrong — I initially had an infinite loop because I forgot to memoize a helper function that was listed as a dependency.',
        'Tailwind makes rapid prototyping very fast but the class lists get long quickly. Extracting repeated patterns into small components kept the code readable.',
        'Building something I actually use every day made me care more about the edge cases — like what happens when you try to add an empty task.',
      ],
      screenshots: [
        {
          label: 'Kanban board view',
          placeholder: 'bg-gradient-to-br from-terminal-surface to-terminal-card',
          accent: 'border-terminal-green/20',
          description: 'Three-column board with tasks in each status column',
        },
        {
          label: 'Add task modal',
          placeholder: 'bg-gradient-to-br from-[#0a1628] to-terminal-card',
          accent: 'border-terminal-cyan/20',
          description: 'Simple form for adding a new task with a title and optional note',
        },
        {
          label: 'Mobile layout',
          placeholder: 'bg-gradient-to-br from-[#1a0a28] to-terminal-card',
          accent: 'border-terminal-amber/20',
          description: 'Stacked single-column layout on small screens',
        },
      ],
    },
  },
  {
    id: 'weathernow',
    title: 'WeatherNow',
    tagline: 'Real-time weather lookup using the OpenWeatherMap API',
    description:
      'A weather app where users type any city name and get current conditions — temperature, humidity, wind speed, and a matching weather icon. Built with vanilla JavaScript and the OpenWeatherMap free API tier.',
    tags: ['JavaScript', 'REST API', 'HTML', 'CSS'],
    status: 'production',
    stars: 8,
    year: '2024',
    links: {
      github: 'https://github.com/Gyiz',
      live: 'https://example.com',
    },
    featured: true,
    metrics: ['Live API data', 'City search', 'Dynamic icons'],
    detail: {
      overview:
        'WeatherNow was my first project working with a real external API. It fetches live weather data from OpenWeatherMap and displays it in a clean card layout. The background gradient changes based on temperature — cool blues for cold weather, warm oranges for hot.',
      problem:
        'I wanted to understand how fetch, async/await, and API keys work in a real project rather than just reading about them. A weather app is a classic beginner project but I tried to push the UI beyond the typical tutorial version.',
      features: [
        'City search with instant weather data from the OpenWeatherMap API',
        'Displays temperature (°C/°F toggle), humidity, wind speed, and weather condition',
        'Dynamic background gradient that reflects the current temperature range',
        'Weather condition icons from the OpenWeatherMap icon set',
        'Error message when a city is not found or the request fails',
        'Last searched city saved to localStorage',
      ],
      techStack: [
        { category: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript (ES6+)'] },
        { category: 'API', items: ['OpenWeatherMap REST API', 'fetch / async-await'] },
        { category: 'Storage', items: ['localStorage'] },
        { category: 'Deployment', items: ['Netlify'] },
      ],
      challenges: [
        {
          title: 'Handling API errors gracefully',
          body: 'When a user types a city that doesn\'t exist the API returns a 404. I had to check the response status before calling .json() and display a friendly error message rather than letting the app crash.',
        },
        {
          title: 'Keeping the API key out of the repository',
          body: 'Committing API keys to GitHub is a security risk. I used a Netlify environment variable for the deployed version and a local .env file during development, accessed through a simple serverless function proxy.',
        },
        {
          title: 'Unit conversion without a library',
          body: 'The OpenWeatherMap API returns temperature in Kelvin by default. I wrote a small utility function to convert between Kelvin, Celsius, and Fahrenheit and tied it to the toggle button.',
        },
      ],
      lessons: [
        'Always check response.ok before parsing JSON — I learned this the hard way when .json() threw an unexpected error on a 404 response.',
        'Environment variables are essential even for small projects. Hardcoding an API key and pushing to a public repo is a mistake you only make once.',
        'Progressive enhancement matters — I added a loading spinner after a classmate pointed out the app looked broken during the half-second before data arrived.',
      ],
      screenshots: [
        {
          label: 'Weather card',
          placeholder: 'bg-gradient-to-br from-terminal-surface to-terminal-card',
          accent: 'border-terminal-cyan/20',
          description: 'Current conditions card with temperature, icon, and stats',
        },
        {
          label: 'Search input',
          placeholder: 'bg-gradient-to-br from-[#0a1628] to-terminal-card',
          accent: 'border-terminal-green/20',
          description: 'City search bar with loading state',
        },
        {
          label: 'Error state',
          placeholder: 'bg-gradient-to-br from-[#1a0a0a] to-terminal-card',
          accent: 'border-terminal-red/20',
          description: 'Friendly error message when a city is not found',
        },
      ],
    },
  },
  {
    id: 'devblog',
    title: 'DevBlog',
    tagline: 'A personal blog platform with a Node.js and MongoDB backend',
    description:
      'A full-stack blog where I write about things I\'m learning. The frontend is React with Tailwind CSS. The backend is Express with MongoDB for storage. Includes an admin panel to write and publish posts using a Markdown editor.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    status: 'production',
    stars: 21,
    year: '2024',
    links: {
      github: 'https://github.com/Gyiz',
      live: 'https://example.com',
    },
    featured: true,
    metrics: ['Full-stack', 'JWT auth', 'Markdown editor'],
    detail: {
      overview:
        'DevBlog is the most complete project I have built so far. It is a full-stack application with a React frontend, an Express REST API backend, and a MongoDB database. I built it to document what I learn and to practice connecting all the layers of a web application together.',
      problem:
        'I wanted a place to write about what I was studying but all the free blogging platforms felt generic. Building my own gave me full control over the design and was itself a great learning project.',
      features: [
        'Public blog listing and post detail pages with Markdown rendering',
        'Admin dashboard protected by JWT authentication',
        'Create, edit, and delete posts from the admin panel',
        'Draft and publish workflow — posts stay hidden until published',
        'Tag-based filtering on the public blog listing page',
        'Responsive design that reads well on phone and desktop',
        'Search posts by title or content',
      ],
      techStack: [
        { category: 'Frontend', items: ['React.js', 'Tailwind CSS', 'React Router'] },
        { category: 'Backend', items: ['Node.js', 'Express.js', 'REST API'] },
        { category: 'Database', items: ['MongoDB', 'Mongoose'] },
        { category: 'Auth', items: ['JWT', 'bcryptjs'] },
        { category: 'Deployment', items: ['Vercel (frontend)', 'Render (backend)'] },
      ],
      challenges: [
        {
          title: 'Connecting the frontend to the backend during development',
          body: 'CORS errors blocked my React app from talking to the Express server. I fixed it by adding the cors package to Express and configuring the allowed origin, and set up a Vite proxy so API calls during development go through the same port.',
        },
        {
          title: 'Protecting the admin routes',
          body: 'I needed certain routes to only be accessible when logged in. I wrote a middleware function that reads the Authorization header, verifies the JWT, and either passes the request through or returns a 401. On the frontend, a React context stores the token and a custom hook guards protected pages.',
        },
        {
          title: 'Deploying a split frontend and backend',
          body: 'Deploying the React app to Vercel and the Express API to Render meant environment variables needed to be configured in two places and the frontend needed to know the production API URL. I used Vite environment variables to handle this cleanly.',
        },
      ],
      lessons: [
        'Planning the data shape before writing any code saved a lot of refactoring — I sketched the Mongoose schema on paper first and it largely held up throughout the project.',
        'JWT tokens need to be stored carefully. I store mine in memory via React context and localStorage for persistence, and always send them in the Authorization header rather than cookies.',
        'Deploying to production revealed bugs that never appeared locally — mostly environment variable issues and one CORS misconfiguration that only showed up on the live domain.',
      ],
      screenshots: [
        {
          label: 'Public blog listing',
          placeholder: 'bg-gradient-to-br from-terminal-surface to-terminal-card',
          accent: 'border-terminal-green/20',
          description: 'List of published posts with tags, date, and reading time',
        },
        {
          label: 'Admin post editor',
          placeholder: 'bg-gradient-to-br from-[#0a1628] to-terminal-card',
          accent: 'border-terminal-cyan/20',
          description: 'Markdown editor with draft/publish controls and metadata sidebar',
        },
        {
          label: 'Post detail page',
          placeholder: 'bg-gradient-to-br from-[#0f1a10] to-terminal-card',
          accent: 'border-terminal-amber/20',
          description: 'Full article view with rendered Markdown and tag links',
        },
      ],
    },
  },
  {
    id: 'shoplist',
    title: 'ShopList',
    tagline: 'A shared shopping list app with real-time updates',
    description:
      'A collaborative shopping list built with React and a Node.js backend. Multiple people can share the same list via a link. Items update in real time across all open tabs using polling. Styled with Tailwind CSS.',
    tags: ['React', 'Node.js', 'Express', 'Tailwind CSS', 'MongoDB'],
    status: 'production',
    stars: 6,
    year: '2023',
    links: {
      github: 'https://github.com/Gyiz',
      live: null,
    },
    featured: false,
    metrics: ['Shared via link', 'Auto-refresh', 'Mobile friendly'],
    detail: {
      overview:
        'ShopList lets a group of people maintain a shared grocery list without any sign-up. You create a list, share the URL, and anyone with the link can add or check off items. It was a fun project to figure out how to share state between users without learning WebSockets yet.',
      problem:
        'My family kept sending shopping list updates in a WhatsApp group chat and items would get missed. I wanted to build something simple that anyone could use from their phone without an account.',
      features: [
        'Create a list and share it via a unique URL',
        'Add and remove items from the list',
        'Check off items as you shop — strikethrough with one tap',
        'List auto-refreshes every 10 seconds to pick up changes from others',
        'Fully usable on mobile — large tap targets and a clean layout',
        'Lists expire after 7 days to keep the database clean',
      ],
      techStack: [
        { category: 'Frontend', items: ['React.js', 'Tailwind CSS', 'React Router'] },
        { category: 'Backend', items: ['Node.js', 'Express.js'] },
        { category: 'Database', items: ['MongoDB', 'Mongoose'] },
        { category: 'Tooling', items: ['Vite', 'Git'] },
      ],
      challenges: [
        {
          title: 'Sharing state between users without WebSockets',
          body: 'Real-time sync is complex. I kept it simple by polling the API every 10 seconds with setInterval inside a useEffect. It\'s not instant but it\'s reliable and easy to understand.',
        },
        {
          title: 'Generating unique shareable list IDs',
          body: 'I used MongoDB\'s ObjectId as the list identifier and encoded it in the URL. That meant anyone with the link could access the list without authentication, which was the intended behaviour.',
        },
      ],
      lessons: [
        'Polling is not elegant but it works and is far easier to implement than WebSockets for a first real-time project.',
        'Always clean up setInterval in the useEffect return function — I had a memory leak because I forgot this on the first version.',
      ],
      screenshots: [
        {
          label: 'List view',
          placeholder: 'bg-gradient-to-br from-terminal-surface to-terminal-card',
          accent: 'border-terminal-green/20',
          description: 'Shopping list with checked and unchecked items',
        },
        {
          label: 'Share prompt',
          placeholder: 'bg-gradient-to-br from-[#0a1628] to-terminal-card',
          accent: 'border-terminal-cyan/20',
          description: 'One-tap copy link button to share the list',
        },
        {
          label: 'Mobile view',
          placeholder: 'bg-gradient-to-br from-[#0a0a1a] to-terminal-card',
          accent: 'border-terminal-amber/20',
          description: 'Full-screen mobile layout optimised for one-handed use',
        },
      ],
    },
  },
  {
    id: 'portfoliosite',
    title: 'Portfolio Site',
    tagline: 'This site — built with React, Tailwind CSS, and a Node.js backend',
    description:
      'My personal portfolio and blog, built from scratch. The frontend uses React and Tailwind CSS. The backend is Express with MongoDB, handling contact form submissions and blog post management through a custom admin dashboard.',
    tags: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB'],
    status: 'production',
    stars: 15,
    year: '2024',
    links: {
      github: 'https://github.com/Gyiz',
      live: 'https://example.com',
    },
    featured: false,
    metrics: ['Full-stack', 'Admin dashboard', 'Blog + contact'],
    detail: {
      overview:
        'This portfolio site is the project I am most proud of because it ties together everything I have learned. It has a public-facing side with a homepage, projects section, blog, and contact form, and a password-protected admin dashboard for managing blog posts and reading contact messages.',
      problem:
        'I needed a professional online presence to show to potential employers and clients. I wanted something that felt like a real product rather than a template, so I designed and built it from scratch.',
      features: [
        'Responsive homepage with hero, about, skills, projects, and contact sections',
        'Live contact form that saves messages to MongoDB and displays them in the admin dashboard',
        'Blog with Markdown rendering, tag filtering, and reading time estimates',
        'Admin dashboard with JWT-protected login and sidebar navigation',
        'Blog post editor with draft/publish workflow',
        'Message inbox with read/unread tracking and delete actions',
        'Dark terminal-inspired design built with Tailwind CSS',
      ],
      techStack: [
        { category: 'Frontend', items: ['React.js', 'Tailwind CSS', 'React Router'] },
        { category: 'Backend', items: ['Node.js', 'Express.js'] },
        { category: 'Database', items: ['MongoDB', 'Mongoose'] },
        { category: 'Auth', items: ['JWT', 'bcryptjs'] },
        { category: 'Deployment', items: ['Vercel', 'Render'] },
      ],
      challenges: [
        {
          title: 'Building the admin dashboard layout',
          body: 'Getting the sidebar to work correctly on both mobile and desktop took more CSS than expected. I used a fixed sidebar with a backdrop overlay on mobile, toggled by a hamburger button in the top bar.',
        },
        {
          title: 'Markdown rendering without a heavy library',
          body: 'I wrote a small custom Markdown renderer rather than pulling in a large dependency. It handles headings, bold, italic, code blocks, lists, and links — everything I actually use when writing.',
        },
      ],
      lessons: [
        'Starting with a clear component hierarchy made the codebase much easier to navigate as the project grew.',
        'Building something real and deploying it teaches you more than any tutorial. The deployment problems alone taught me a huge amount about how web apps actually work.',
      ],
      screenshots: [
        {
          label: 'Homepage hero',
          placeholder: 'bg-gradient-to-br from-terminal-surface to-terminal-card',
          accent: 'border-terminal-green/20',
          description: 'Dark terminal-themed landing section with typewriter effect',
        },
        {
          label: 'Admin dashboard',
          placeholder: 'bg-gradient-to-br from-[#0a1628] to-terminal-card',
          accent: 'border-terminal-cyan/20',
          description: 'Protected admin area with sidebar navigation and stats cards',
        },
        {
          label: 'Blog listing',
          placeholder: 'bg-gradient-to-br from-[#0f1a10] to-terminal-card',
          accent: 'border-terminal-amber/20',
          description: 'Public blog page with tag filter and article previews',
        },
      ],
    },
  },
  {
    id: 'quizapp',
    title: 'QuizApp',
    tagline: 'A multiple-choice quiz with a score tracker and timer',
    description:
      'A browser-based quiz app built with HTML, CSS, and vanilla JavaScript. Questions are stored in a JS array. The player has 30 seconds per question, earns points for correct answers, and sees a score summary at the end.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    status: 'stable',
    stars: 5,
    year: '2023',
    links: {
      github: 'https://github.com/Gyiz',
      live: 'https://example.com',
    },
    featured: false,
    metrics: ['30s timer', 'Score tracking', 'No dependencies'],
    detail: {
      overview:
        'QuizApp was one of my first JavaScript projects beyond basic DOM manipulation. It taught me how to manage application state — the current question index, the score, the timer — using plain variables and functions before I had learned React.',
      problem:
        'I built this during my first semester as a way to test myself on study material. It started as a personal tool and I later cleaned it up and put it on GitHub.',
      features: [
        'Ten multiple-choice questions with four options each',
        'Countdown timer — 30 seconds per question, auto-advances on timeout',
        'Score tracking with correct / incorrect feedback after each answer',
        'Progress bar showing how far through the quiz you are',
        'Final score screen with a message based on how well you did',
        'Restart button to retake the quiz with reshuffled question order',
      ],
      techStack: [
        { category: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript (ES6+)'] },
        { category: 'Tooling', items: ['Git', 'GitHub Pages'] },
      ],
      challenges: [
        {
          title: 'Managing the countdown timer',
          body: 'Using setInterval to run a countdown and then clearing it correctly when the player answers or when it runs out was the trickiest part. I had a bug early on where multiple intervals would stack up on question re-renders.',
        },
        {
          title: 'Shuffling questions and answers randomly',
          body: 'I implemented the Fisher-Yates shuffle algorithm to randomise both the question order and the position of the correct answer within each question\'s options array.',
        },
      ],
      lessons: [
        'Understanding the event loop and how setInterval works under the hood became much clearer after debugging the stacking timer bug.',
        'Keeping all state in plain variables is manageable for a small app but I could see immediately why a library like React exists once the quiz got more complex.',
      ],
      screenshots: [
        {
          label: 'Question screen',
          placeholder: 'bg-gradient-to-br from-terminal-surface to-terminal-card',
          accent: 'border-terminal-green/20',
          description: 'Active question with four answer buttons and countdown timer',
        },
        {
          label: 'Correct answer feedback',
          placeholder: 'bg-gradient-to-br from-[#0a1a0a] to-terminal-card',
          accent: 'border-terminal-green/20',
          description: 'Green highlight on correct answer after selection',
        },
        {
          label: 'Results screen',
          placeholder: 'bg-gradient-to-br from-[#0a1628] to-terminal-card',
          accent: 'border-terminal-cyan/20',
          description: 'Final score summary with a personalised message and restart button',
        },
      ],
    },
  },
]

export const featuredProjects = projects.filter((p) => p.featured)

export const getProjectBySlug = (slug) => projects.find((p) => p.id === slug) ?? null
