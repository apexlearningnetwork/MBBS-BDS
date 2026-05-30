/**
 * College Dynamic Filtering System
 * Binds Search inputs and Category tabs to filter cards dynamically
 */

document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.querySelector('.search-input');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const collegeCards = document.querySelectorAll('.college-card');
    const collegesGrid = document.querySelector('.colleges-grid');
    
    // Create "No Results" state element if it doesn't exist
    let noResultsEl = document.querySelector('.no-results');
    if (!noResultsEl && collegesGrid) {
        noResultsEl = document.createElement('div');
        noResultsEl.className = 'no-results';
        noResultsEl.style.display = 'none';
        noResultsEl.innerHTML = `
            <i class="fas fa-university"></i>
            <h3>No Colleges Found</h3>
            <p>We couldn't find any medical or dental colleges matching your criteria. Try adjusting your search query or filters.</p>
        `;
        collegesGrid.appendChild(noResultsEl);
    }

    let activeFilter = 'all';
    let searchQuery = '';

    // Search input listener
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value.toLowerCase().trim();
            applyFilters();
        });
    }

    // Filter button listeners
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active states
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            activeFilter = button.getAttribute('data-filter') || 'all';
            applyFilters();
        });
    });

    function applyFilters() {
        let visibleCount = 0;

        collegeCards.forEach(card => {
            const name = card.querySelector('.college-title')?.textContent.toLowerCase() || '';
            const highlights = Array.from(card.querySelectorAll('.college-highlights li'))
                .map(li => li.textContent.toLowerCase())
                .join(' ');
            const category = card.getAttribute('data-category') || '';
            
            // Check matching rules
            const matchesSearch = name.includes(searchQuery) || highlights.includes(searchQuery);
            const matchesCategory = (activeFilter === 'all') || 
                                    (activeFilter === 'budget-high' && parseFee(card) >= 15) || 
                                    (activeFilter === 'budget-low' && parseFee(card) < 15) ||
                                    (activeFilter === category);

            if (matchesSearch && matchesCategory) {
                card.style.display = 'flex';
                // Add fade-in-up animation style
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
                visibleCount++;
            } else {
                card.style.display = 'none';
                card.style.opacity = '0';
                card.style.transform = 'translateY(10px)';
            }
        });

        // Toggle No Results screen
        if (visibleCount === 0) {
            noResultsEl.style.display = 'block';
        } else {
            noResultsEl.style.display = 'none';
        }
    }

    // Utility function to extract numerical fee values from approx text
    function parseFee(card) {
        const feeText = card.querySelector('.college-fee-badge')?.textContent || '';
        // Extract numbers from strings like "Approx Fee: ₹10L - ₹15L / Year"
        const matches = feeText.match(/₹?(\d+(?:\.\d+)?)/g);
        if (matches && matches.length > 0) {
            // Take the first fee limit found
            return parseFloat(matches[0].replace('₹', ''));
        }
        return 0;
    }
});
