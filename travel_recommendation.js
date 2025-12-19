const btnSearch = document.getElementById('btnSearch');
const btnClear = document.getElementById('btnClear');
const searchInput = document.getElementById('searchInput');
const resultsContainer = document.getElementById('results-container');

function search() {
    const keyword = searchInput.value.toLowerCase();
    resultsContainer.innerHTML = ''; // Eski sonuçları temizle

    fetch('travel_recommendation_api.json')
        .then(res => res.json())
        .then(data => {
            if (keyword.includes('beach')) {
                displayResults(data.beaches);
            } else if (keyword.includes('temple')) {
                displayResults(data.temples);
            } else if (keyword.includes('japan') || keyword.includes('australia')) {
                // Ülke bazlı arama (İlgili ülkenin şehirlerini gösterir)
                const country = data.countries.find(c => c.name.toLowerCase().includes(keyword));
                if (country) displayResults(country.cities);
            } else {
                resultsContainer.innerHTML = '<p>No results found. Try "beach", "temple" or "Japan".</p>';
            }
        })
        .catch(err => console.error("Error fetching data:", err));
}

function displayResults(items) {
    items.forEach(item => {
        const card = `
            <div class="result-card">
                <img src="${item.imageUrl}" alt="${item.name}">
                <div>
                    <h3>${item.name}</h3>
                    <p>${item.description}</p>
                    <button style="background:#2ecc71; color:white; border:none; padding:8px; border-radius:4px;">Visit</button>
                </div>
            </div>
        `;
        resultsContainer.innerHTML += card;
    });
}

function clearResults() {
    searchInput.value = '';
    resultsContainer.innerHTML = '';
}

btnSearch.addEventListener('click', search);
btnClear.addEventListener('click', clearResults);