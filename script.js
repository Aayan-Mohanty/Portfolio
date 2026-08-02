/* style.css */
:root {
    --bg-color: #0f172a;
    --text-primary: #f8fafc;
    --text-secondary: #94a3b8;
    --accent: #38bdf8;
}

body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background-color: var(--bg-color);
    color: var(--text-primary);
    line-height: 1.6;
    margin: 0;
    padding: 0;
    overflow-x: hidden;
}

header {
    text-align: center;
    padding: 4rem 2rem;
    background: linear-gradient(135deg, rgba(15,23,42,1) 0%, rgba(30,41,59,1) 100%);
}

h1, h2, h3 { 
    margin: 0 0 1rem 0; 
}

h1 { 
    font-size: 3rem; 
    color: var(--accent); 
}

.container {
    max-width: 1000px;
    margin: 0 auto;
    padding: 2rem;
}

/* Glassmorphism styling */
.glass-card {
    background: rgba(255, 255, 255, 0.03);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 12px;
    padding: 1.5rem;
    margin-bottom: 2rem;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.3);
    transition: transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out;
}

.glass-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 12px rgba(0, 0, 0, 0.4);
}

.section-title {
    border-bottom: 2px solid var(--accent);
    display: inline-block;
    padding-bottom: 0.5rem;
    margin-bottom: 1.5rem;
    font-size: 1.8rem;
}

ul { 
    padding-left: 1.2rem; 
    color: var(--text-secondary); 
}

li { 
    margin-bottom: 0.5rem; 
}

.tags { 
    display: flex; 
    flex-wrap: wrap; 
    gap: 0.5rem; 
    margin-bottom: 1rem; 
}

.tag {
    background: rgba(56, 189, 248, 0.15);
    color: var(--accent);
    padding: 0.3rem 0.8rem;
    border-radius: 20px;
    font-size: 0.85rem;
    border: 1px solid rgba(56, 189, 248, 0.3);
}

.contact-info a { 
    color: var(--accent); 
    text-decoration: none; 
}

.contact-info a:hover { 
    text-decoration: underline; 
}

.date-text {
    color: var(--accent);
    font-size: 0.9rem;
}

.skill-category {
    color: var(--text-primary);
}

.edu-text {
    color: var(--text-secondary);
}

/* Animation Classes mapped for JS */
.fade-in {
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.6s ease-out, transform 0.6s ease-out;
}

.fade-in.visible {
    opacity: 1;
    transform: translateY(0);
}
