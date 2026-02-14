/**
 * Ranking Renderer
 * Fetches data from GAS and renders ranking list or grid.
 * Requires: RAW_POSTS (from blog_content.js)
 */

function renderRanking(targetId, limit, mode) {
    const container = document.getElementById(targetId);
    if (!container) return;

    // If RAW_POSTS is missing, log error and return.
    if (typeof RAW_POSTS === 'undefined' || !Array.isArray(RAW_POSTS)) {
        console.error("RAW_POSTS is not defined or not an array. Cannot render ranking.");
        return;
    }

    // Helper: Correctly render the list based on data
    const renderData = (data) => {
        if (!data || data.length === 0) {
            container.innerHTML = '<p style="padding:10px; font-size:0.9rem;">記事が見つかりませんでした。</p>';
            return;
        }

        container.innerHTML = ''; // Clear content
        let count = 0;

        data.forEach((item) => {
            if (count >= limit) return;

            // Normalize ID
            let cleanId = item.id;
            if (cleanId.startsWith('post_')) cleanId = cleanId.replace('post_', '');

            // Skip invalid IDs or HTML file names
            if (cleanId.includes('html') || !cleanId) return;

            const post = RAW_POSTS.find(p => p.link.includes(cleanId));
            if (post) {
                count++;
                const rank = count;
                let imgSrc = post.image_url;
                if (!imgSrc || imgSrc.trim() === "") imgSrc = 'images/default_blog.jpg';

                const displayTitle = post.title
                    .replace(/：\d{4}年\d{1,2}月\d{1,2}日.*$/, '')
                    .replace(/｜.*/, '');

                if (mode === 'sidebar') {
                    // Sidebar List Item
                    const li = document.createElement('li');
                    li.style.cssText = 'margin-bottom:15px; border-bottom:1px solid #eee; padding-bottom:10px; list-style:none;';
                    li.innerHTML = `
                        <a href="blog-post.html?id=${cleanId}" style="display: flex; align-items: center; gap: 10px; text-decoration: none; color: #333;">
                            <span style="
                                background:${rank <= 3 ? '#d4af37' : '#999'}; 
                                color:#fff; 
                                width:20px; height:20px; 
                                border-radius:50%; 
                                font-size:11px; 
                                display:flex; align-items:center; justify-content:center; 
                                font-weight:bold;
                                flex-shrink: 0;
                            ">${rank}</span>
                            <span style="font-size: 0.9rem; line-height: 1.4; display: block; overflow: hidden; text-overflow: ellipsis; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;">${displayTitle}</span>
                        </a>
                    `;
                    container.appendChild(li);
                } else if (mode === 'grid') {
                    // Grid Card (if used somewhere else)
                    const article = document.createElement('article');
                    article.className = 'blog-card';
                    article.innerHTML = `<a href="blog-post.html?id=${cleanId}">${displayTitle}</a>`;
                    container.appendChild(article);
                }
            }
        });
    };

    // Fetch from local counts.json
    fetch('counts.json?t=' + Date.now())
        .then(res => {
            if (!res.ok) throw new Error('Network Error');
            return res.json();
        })
        .then(data => {
            // Convert object { "ID": count, ... } to array [{id: "ID", count: count}, ...]
            const sortedData = Object.keys(data)
                .map(key => ({ id: key, count: data[key] }))
                .sort((a, b) => b.count - a.count); // Sort by count descending

            if (!sortedData || sortedData.length === 0) throw new Error('Empty Data');
            renderData(sortedData);
        })
        .catch(err => {
            console.error("Ranking Fetch Error (counts.json):", err);
            // Fallback to random if file fails
            if (typeof RAW_POSTS !== 'undefined' && RAW_POSTS.length > 0) {
                const shuffled = [...RAW_POSTS].sort(() => 0.5 - Math.random());
                const mockData = shuffled.slice(0, limit).map(p => {
                    let pid = "0";
                    try {
                        const m = p.link.match(/bid([a-zA-Z0-9]+)/);
                        if (m) pid = m[1];
                    } catch (e) { }
                    return { id: pid, count: 0 };
                });
                renderData(mockData);
            } else {
                container.innerHTML = '<p>データがありません。</p>';
            }
        });
}
