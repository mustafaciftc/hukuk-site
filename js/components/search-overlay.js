// Search Overlay Functionality
document.addEventListener('DOMContentLoaded', () => {
    const searchBtns = document.querySelectorAll('.attorna-top-search');
    const searchOverlay = document.getElementById('attorna-search-overlay');
    const searchInput = searchOverlay.querySelector('input');
    const searchClose = document.getElementById('search-close');
    const searchSubmit = document.getElementById('search-submit');

    // Open search overlay
    searchBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            searchOverlay.classList.add('active');
            searchInput.focus();
        });
    });

    // Close search overlay
    searchClose.addEventListener('click', () => {
        searchOverlay.classList.remove('active');
        searchInput.value = '';
    });

    // Submit search
    searchSubmit.addEventListener('click', () => {
        performSearch(searchInput.value);
    });

    // Enter key to submit
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch(searchInput.value);
        }
    });

    // Close on ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && searchOverlay.classList.contains('active')) {
            searchOverlay.classList.remove('active');
            searchInput.value = '';
        }
    });

    function performSearch(query) {
        if (query.trim()) {
            alert(`"${query}" için arama yapılıyor...`);
            // In a real implementation, you would redirect to search results page
            // window.location.href = `/search?q=${encodeURIComponent(query)}`;
        } else {
            alert('Lütfen bir arama terimi girin.');
            searchInput.focus();
        }
    }
});