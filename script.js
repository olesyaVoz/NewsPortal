document.addEventListener('DOMContentLoaded', () => {
    fetch('content.txt')
        .then(response => response.text())
        .then(text => {
            const lines = text.trim().split('\n');
            const newsItems = lines.map(line => {
                const [title, date, category, announcement] = line.split(';');
                return { title, date, category, announcement };
            });

            renderNews(newsItems.slice(0, 5));
            renderTop(newsItems.slice(0, 5));
        });

    function renderNews(news) {
        const container = document.getElementById('news-container');
        news.forEach(item => {
            const article = document.createElement('article');

            const h2 = document.createElement('h2');
            h2.textContent = item.title;

            const date = document.createElement('p');
            date.textContent = `Дата: ${item.date}`;

            const category = document.createElement('p');
            category.textContent = `Категория: ${item.category}`;

            const announcement = document.createElement('p');
            announcement.textContent = item.announcement;
            announcement.classList.add('announcement');

            const btn = document.createElement('button');
            btn.textContent = 'Читать далее';
            btn.addEventListener('click', () => {
                if (announcement.style.display === 'block') {
                    announcement.style.display = 'none';
                    btn.textContent = 'Читать далее';
                } else {
                    announcement.style.display = 'block';
                    btn.textContent = 'Свернуть';
                }
            });

            article.appendChild(h2);
            article.appendChild(date);
            article.appendChild(category);
            article.appendChild(announcement);
            article.appendChild(btn);

            container.appendChild(article);
        });
    }

    function renderTop(news) {
        const list = document.getElementById('top-news-list');
        news.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item.title;
            list.appendChild(li);
        });
    }
});
