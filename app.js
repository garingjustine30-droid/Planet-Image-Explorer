const searchBtn = document.getElementById('deep-search-btn');
const searchInput = document.getElementById('deep-search-input');
const resultsEngine = document.getElementById('results-engine');
const statusConsole = document.getElementById('status-console');
const planetBadges = document.querySelectorAll('.tag-btn');

const aboutNavTrigger = document.getElementById('about-nav-trigger');
const aboutPanel = document.getElementById('about-panel');

const assetModal = document.getElementById('asset-modal');
const closeAssetModalBtn = document.getElementById('close-modal');

const modalImage = document.getElementById('modal-image');
const modalTitle = document.getElementById('modal-title');
const modalDate = document.getElementById('modal-date');
const modalID = document.getElementById('modal-id');
const modalDescription = document.getElementById('modal-description');

// ===============================
// Initialization
// ===============================
document.addEventListener('DOMContentLoaded', () => {
    fetchApodToday();
    searchNasaDatabase('planets');
});

// ===============================
// Featured NASA Image
// ===============================
async function fetchApodToday() {
    const mediaContainer = document.getElementById('apod-media-container');
    const apodTitle = document.getElementById('apod-title');
    const apodDate = document.getElementById('apod-date');
    const apodExplanation = document.getElementById('apod-explanation');

    const url = 'https://images-api.nasa.gov/search?q=universe&media_type=image';

    try {
        const response = await fetch(url);
        const data = await response.json();

        const items = data.collection.items;

        if (!items || items.length === 0) return;

        const asset = items[Math.floor(Math.random() * Math.min(items.length, 20))];

        const imageUrl = asset.links?.[0]?.href || '';

        apodTitle.textContent = asset.data?.[0]?.title || 'NASA Image';

        apodDate.textContent =
            `Date: ${asset.data?.[0]?.date_created?.split('T')[0] || 'Unknown'}`;

        apodExplanation.textContent =
            asset.data?.[0]?.description || 'No description available.';

        mediaContainer.innerHTML = `
            <img
                src="${imageUrl}"
                alt="${asset.data?.[0]?.title || 'NASA Image'}"
                style="width:100%;max-height:480px;object-fit:cover;border-radius:16px;"
            >
        `;
    } catch (error) {
        console.error('APOD Error:', error);
    }
}

// ===============================
// Planet Category Filters
// ===============================
planetBadges.forEach(badge => {
    badge.addEventListener('click', function () {
        planetBadges.forEach(btn => btn.classList.remove('active'));
        this.classList.add('active');

        const selectedPlanet = this.getAttribute('data-planet');

        const queryMap = {
            all: 'planets',
            sun: 'sun',
            moon: 'earth moon',
            mars: 'Mars planet',
            saturn: 'Saturn'
        };

        searchNasaDatabase(
            queryMap[selectedPlanet?.toLowerCase()] || 'planets'
        );
    });
});

// ===============================
// Search Events
// ===============================
searchBtn?.addEventListener('click', runSearchProcess);

searchInput?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        runSearchProcess();
    }
});

function runSearchProcess() {
    const query = searchInput.value.trim();

    if (query) {
        searchNasaDatabase(query);
    }
}

// ===============================
// NASA Search
// ===============================
async function searchNasaDatabase(keyword) {
    const url = `https://images-api.nasa.gov/search?q=${encodeURIComponent(
        keyword
    )}&media_type=image`;

    resultsEngine.innerHTML =
        '<div class="skeleton-card"></div>'.repeat(6);

    try {
        const response = await fetch(url);
        const data = await response.json();

        const items = data.collection.items;

        resultsEngine.innerHTML = '';

        if (!items || items.length === 0) {
            statusConsole.textContent = 'Walang nahanap na resulta.';
            statusConsole.classList.remove('hidden');
            return;
        }

        statusConsole.classList.add('hidden');

        items.slice(0, 24).forEach(item => {
            const dataInfo = item.data?.[0];

            if (!dataInfo) return;

            const imageUrl = item.links?.[0]?.href || '';

            const card = document.createElement('div');
            card.className = 'asset-card';

            card.innerHTML = `
                <img
                    src="${imageUrl}"
                    alt="${dataInfo.title || 'NASA Image'}"
                    loading="lazy"
                >
                <div class="card-body">
                    <h3>${dataInfo.title || 'Untitled'}</h3>
                </div>
            `;

            card.addEventListener('click', () => {
                modalImage.src = imageUrl;

                modalTitle.textContent =
                    dataInfo.title || 'Untitled';

                modalDate.textContent =
                    dataInfo.date_created?.split('T')[0] || 'Unknown';

                modalID.textContent =
                    dataInfo.nasa_id || 'N/A';

                modalDescription.textContent =
                    dataInfo.description ||
                    'No description available.';

                assetModal.classList.remove('hidden');
                document.body.style.overflow = 'hidden';
            });

            resultsEngine.appendChild(card);
        });
    } catch (error) {
        console.error('NASA Search Error:', error);

        resultsEngine.innerHTML = '';

        statusConsole.textContent =
            'May problema sa pagkuha ng data mula sa NASA API.';
        statusConsole.classList.remove('hidden');
    }
}

// ===============================
// Modal Close
// ===============================
closeAssetModalBtn?.addEventListener('click', () => {
    assetModal.classList.add('hidden');
    document.body.style.overflow = '';
});

// Close when clicking outside modal
assetModal?.addEventListener('click', (e) => {
    if (e.target === assetModal) {
        assetModal.classList.add('hidden');
        document.body.style.overflow = '';
    }
});