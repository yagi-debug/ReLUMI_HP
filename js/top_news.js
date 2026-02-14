document.addEventListener('DOMContentLoaded', function () {
    const newsList = document.getElementById('news-list');

    // Check if RAW_POSTS is available (from blog_content.js)
    if (!newsList || typeof RAW_POSTS === 'undefined') {
        console.error("News list element or blog data missing.");
        return;
    }

    // Sort by date (just in case, though RAW_POSTS seems pre-sorted or we take top)
    // Assuming RAW_POSTS is already sorted new -> old.
    // Take top 3
    const latestPosts = RAW_POSTS.slice(0, 3);

    newsList.innerHTML = latestPosts.map((post, index) => {
        // Convert "2025年12月28日" to "2025.12.28"
        // Handle potential different formats (e.g. if scraping failed)
        let dateStr = post.date || "2025.01.01";
        dateStr = dateStr.replace(/年/g, '.').replace(/月/g, '.').replace(/日/g, '');

        // Generate local link ID
        // Link format: .../blog/bid([A-Z0-9]+).html
        let localLink = "blog.html";
        const idMatch = post.link.match(/bid([a-zA-Z0-9]+)/);
        if (idMatch) {
            localLink = `blog-post.html?id=${idMatch[1]}`;
        }

        // Limit title length if needed
        let title = post.title;
        if (title.length > 36) {
            title = title.substring(0, 36) + "...";
        }

        // Simple Single Line Layout: Date + Title (No Tag)
        return `
            <li class="news-item" style="border-bottom: 1px solid #eee;">
                <a href="${localLink}" class="news-link" style="display: flex; align-items: center; gap: 15px; padding: 15px 0; color: inherit; text-decoration: none;">
                    <span class="news-date" style="font-size: 0.9rem; color: #888; white-space: nowrap;">${dateStr}</span>
                    <span class="news-title" style="font-size: 1rem; color: #333; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${title}</span>
                </a>
            </li>
        `;
    }).join('');
});
