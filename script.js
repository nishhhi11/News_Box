const newsContainer = document.getElementById("newsContainer");
const loading = document.getElementById("loading");
const API_URL = "https://api.sampleapis.com/futurama/episodes";

async function fetchNews() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();

        loading.style.display = "none";
        displayNews(data);
    } catch (error) {
        loading.innerText = "Failed to load news 😢";
        console.error(error);
    }
}

function displayNews(articles) {
    articles.slice(0, 6).forEach(article => {
        const card = document.createElement("div");
        card.classList.add("news-card");

        card.innerHTML = `
            <img src="https://via.placeholder.com/300">
            <div class="news-content">
                <h3>${article.title}</h3>
                <p>${article.desc}</p>
                <a href="#" target="_blank">Read More →</a>
            </div>
        `;

        newsContainer.appendChild(card);
    });
}
fetchNews();
