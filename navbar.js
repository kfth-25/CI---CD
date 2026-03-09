document.addEventListener("DOMContentLoaded", function() {
    const navbarHTML = `
    <nav class="navbar">
        <div class="nav-container">
            <a href="#" class="nav-logo">
                <span>⚡</span> CI/CD Notes
            </a>
            <ul class="nav-links">
                <li><a href="catatan-vcs-git.html">VCS & Git</a></li>
                <li><a href="catatan-containerization.html">Containerization</a></li>
            </ul>
        </div>
    </nav>
    `;

    const navbarCSS = `
    .navbar {
        background: rgba(10, 10, 15, 0.85);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        position: sticky;
        top: 0;
        z-index: 1000;
        padding: 1rem 0;
        width: 100%;
    }

    .nav-container {
        max-width: 920px;
        margin: 0 auto;
        padding: 0 1.5rem;
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

    .nav-logo {
        font-family: monospace;
        font-family: var(--mono, monospace);
        font-weight: 700;
        color: #fff;
        color: var(--text, #fff);
        text-decoration: none;
        font-size: 1rem;
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }

    .nav-logo span {
        color: #0db7ed;
    }

    .nav-links {
        display: flex;
        gap: 1.5rem;
        list-style: none;
        margin: 0;
        padding: 0;
    }

    .nav-links a {
        color: #888;
        color: var(--muted, #888);
        text-decoration: none;
        font-family: sans-serif;
        font-family: var(--sans, sans-serif);
        font-size: 0.85rem;
        font-weight: 600;
        transition: all 0.2s;
    }

    .nav-links a:hover {
        color: #fff;
        color: var(--text, #fff);
    }
    
    .nav-links a.active {
        color: #0db7ed;
        color: var(--accent2, var(--docker-blue, #0db7ed));
    }
    
    @media (max-width: 600px) {
        .nav-container {
            flex-direction: column;
            gap: 1rem;
        }
    }
    `;

    // Inject CSS
    const style = document.createElement('style');
    style.textContent = navbarCSS;
    document.head.appendChild(style);

    // Inject HTML
    const body = document.body;
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = navbarHTML;
    body.insertBefore(tempDiv.firstElementChild, body.firstChild);
    
    // Set active link
    const currentPath = window.location.pathname.split('/').pop();
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        // Simple check: if href matches the end of the pathname
        if (currentPath.endsWith(link.getAttribute('href'))) {
            link.classList.add('active');
        }
    });
});
