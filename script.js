$(document).ready(function () {
  $("a").on("click", function (event) {
    if (this.hash !== "") {
      event.preventDefault();

      var hash = this.hash;
      $("html, body").animate(
        {
          scrollTop: $(hash).offset().top,
        },
        800,
        function () {
          window.location.hash = hash;
        }
      );
    }
  });
});

$(".menu-items a").click(function () {
  $("#checkbox").prop("checked", false);
});

// Frontend search: calls /api/search?q= and renders results into #search-results
document.addEventListener('DOMContentLoaded', function () {
  const searchBtn = document.getElementById('search-btn');
  const searchInput = document.getElementById('search-input');
  const resultsContainer = document.getElementById('search-results');

  function renderResults(items) {
    if (!resultsContainer) return;
    resultsContainer.innerHTML = '';
    if (!items || items.length === 0) {
      resultsContainer.innerHTML = '<p>No products found.</p>';
      return;
    }

    const grid = document.createElement('div');
    grid.className = 'search-grid';

    items.forEach(p => {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.innerHTML = `
        <div class="prod-img"><img src="${p.image || ''}" alt="${p.name || ''}"/></div>
        <div class="prod-info">
          <h4>${p.name || ''}</h4>
          <p class="prod-price">${p.price ? '₹' + p.price : ''}</p>
          <p class="prod-desc">${p.description || ''}</p>
        </div>
      `;
      grid.appendChild(card);
    });

    resultsContainer.appendChild(grid);
  }
  // Navigate to a dedicated search results page when clicking Search or pressing Enter
  function goToSearchPage() {
    if (!searchInput) return;
    const q = searchInput.value.trim();
    const url = '/search.html' + (q ? '?q=' + encodeURIComponent(q) : '');
    window.location.href = url;
  }

  if (searchBtn) searchBtn.addEventListener('click', goToSearchPage);
  if (searchInput) searchInput.addEventListener('keyup', function (e) { if (e.key === 'Enter') goToSearchPage(); });

});