// Blog posts data - 25 posts across 5 categories
const blogPosts = [
    // Tech Posts (5 posts)
    {
        id: 1,
        title: "Getting Started with React Hooks",
        description: "Learn how to use React Hooks to manage state and side effects in your functional components.",
        category: "tech",
        date: "2026-02-10",
        image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop"
    },
    {
        id: 4,
        title: "Understanding JavaScript Closures",
        description: "Deep dive into JavaScript closures and how they work under the hood with practical examples.",
        category: "tech",
        date: "2026-02-03",
        image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=250&fit=crop"
    },
    {
        id: 7,
        title: "CSS Grid vs Flexbox: When to Use Each",
        description: "Learn the differences between CSS Grid and Flexbox and when to use each layout system.",
        category: "tech",
        date: "2026-01-25",
        image: "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=400&h=250&fit=crop"
    },
    {
        id: 10,
        title: "Introduction to TypeScript",
        description: "Start using TypeScript in your projects and enjoy the benefits of static typing in JavaScript.",
        category: "tech",
        date: "2026-01-18",
        image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400&h=250&fit=crop"
    },
    {
        id: 13,
        title: "Building REST APIs with Node.js",
        description: "Learn how to build scalable and secure REST APIs using Node.js and Express framework.",
        category: "tech",
        date: "2026-01-10",
        image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=250&fit=crop"
    },
    
    // Travel Posts (5 posts)
    {
        id: 2,
        title: "10 Must-Visit Destinations in 2026",
        description: "Explore the most beautiful and exciting places to travel this year, from tropical beaches to mountain peaks.",
        category: "travel",
        date: "2026-02-08",
        image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=250&fit=crop"
    },
    {
        id: 5,
        title: "Backpacking Through Southeast Asia",
        description: "A complete guide to backpacking through Thailand, Vietnam, and Cambodia on a budget.",
        category: "travel",
        date: "2026-02-01",
        image: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=400&h=250&fit=crop"
    },
    {
        id: 8,
        title: "Hidden Gems of Japan",
        description: "Discover the lesser-known but absolutely stunning locations in Japan beyond Tokyo and Kyoto.",
        category: "travel",
        date: "2026-01-22",
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400&h=250&fit=crop"
    },
    {
        id: 11,
        title: "Road Trip Across New Zealand",
        description: "Experience the breathtaking landscapes of New Zealand with this comprehensive road trip guide.",
        category: "travel",
        date: "2026-01-15",
        image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=400&h=250&fit=crop"
    },
    {
        id: 14,
        title: "European Train Travel Guide",
        description: "Navigate Europe by train with this complete guide to rail passes, routes, and tips.",
        category: "travel",
        date: "2026-01-08",
        image: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=400&h=250&fit=crop"
    },
    
    // Food Posts (5 posts)
    {
        id: 3,
        title: "The Ultimate Guide to Italian Pasta",
        description: "Master the art of making authentic Italian pasta from scratch with these simple tips and recipes.",
        category: "food",
        date: "2026-02-05",
        image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=250&fit=crop"
    },
    {
        id: 6,
        title: "Healthy Smoothie Bowl Recipes",
        description: "Start your morning right with these delicious and nutritious smoothie bowl recipes.",
        category: "food",
        date: "2026-01-28",
        image: "https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400&h=250&fit=crop"
    },
    {
        id: 9,
        title: "Homemade Pizza Dough Recipe",
        description: "Create the perfect pizza dough at home with this foolproof recipe that rivals any pizzeria.",
        category: "food",
        date: "2026-01-20",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=250&fit=crop"
    },
    {
        id: 12,
        title: "Vegan Desserts You'll Love",
        description: "Indulge in these delicious vegan dessert recipes that everyone will enjoy, plant-based or not.",
        category: "food",
        date: "2026-01-12",
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=250&fit=crop"
    },
    {
        id: 15,
        title: "Mastering French Cooking Basics",
        description: "Learn the fundamental techniques of French cuisine that will elevate your cooking skills.",
        category: "food",
        date: "2026-01-05",
        image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=400&h=250&fit=crop"
    },
    
    // Sports Posts (5 posts) - NEW
    {
        id: 16,
        title: "Complete Guide to Marathon Training",
        description: "Everything you need to know to train for and complete your first marathon, from beginner to race day.",
        category: "sports",
        date: "2026-02-12",
        image: "https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?w=400&h=250&fit=crop"
    },
    {
        id: 17,
        title: "Best Exercises for Core Strength",
        description: "Build a rock-solid core with these effective exercises that target all your abdominal muscles.",
        category: "sports",
        date: "2026-02-06",
        image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=250&fit=crop"
    },
    {
        id: 18,
        title: "Beginner's Guide to Swimming",
        description: "Learn proper swimming techniques and build confidence in the water with this comprehensive guide.",
        category: "sports",
        date: "2026-01-30",
        image: "https://images.unsplash.com/photo-1519315901367-f34ff9154487?w=400&h=250&fit=crop"
    },
    {
        id: 19,
        title: "Yoga for Athletes: Improve Performance",
        description: "Discover how yoga can enhance your athletic performance, prevent injuries, and speed recovery.",
        category: "sports",
        date: "2026-01-24",
        image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=250&fit=crop"
    },
    {
        id: 20,
        title: "Nutrition Tips for Peak Athletic Performance",
        description: "Fuel your body right with these essential nutrition strategies for optimal sports performance.",
        category: "sports",
        date: "2026-01-16",
        image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=250&fit=crop"
    },
    
    // Study Posts (5 posts) - NEW
    {
        id: 21,
        title: "Effective Study Techniques for Exams",
        description: "Master these proven study methods to improve retention, ace your exams, and learn more efficiently.",
        category: "study",
        date: "2026-02-11",
        image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=250&fit=crop"
    },
    {
        id: 22,
        title: "Time Management for Students",
        description: "Balance academics, extracurriculars, and personal life with these practical time management strategies.",
        category: "study",
        date: "2026-02-04",
        image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=400&h=250&fit=crop"
    },
    {
        id: 23,
        title: "How to Take Better Study Notes",
        description: "Transform your note-taking skills with methods like Cornell, mind mapping, and the outline technique.",
        category: "study",
        date: "2026-01-27",
        image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400&h=250&fit=crop"
    },
    {
        id: 24,
        title: "Beat Procrastination and Stay Focused",
        description: "Overcome procrastination with actionable strategies and stay focused on your academic goals.",
        category: "study",
        date: "2026-01-19",
        image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=400&h=250&fit=crop"
    },
    {
        id: 25,
        title: "Online Learning: Tips for Success",
        description: "Maximize your online learning experience with these essential tips for remote education success.",
        category: "study",
        date: "2026-01-11",
        image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=400&h=250&fit=crop"
    }
];

// Configuration
const POSTS_PER_PAGE = 6;
let currentPage = 1;
let currentCategory = 'all';
let currentSearchTerm = '';

// Initialize the blog
function init() {
    setupEventListeners();
    displayPosts();
}

// Setup event listeners
function setupEventListeners() {
    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', handleFilterClick);
    });

    // Search input
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', handleSearch);
}

// Handle filter button click
function handleFilterClick(e) {
    const category = e.target.dataset.category;
    currentCategory = category;
    currentPage = 1;

    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    e.target.classList.add('active');

    displayPosts();
}

// Handle search input
function handleSearch(e) {
    currentSearchTerm = e.target.value.toLowerCase();
    currentPage = 1;
    displayPosts();
}

// Filter posts based on category and search term
function getFilteredPosts() {
    return blogPosts.filter(post => {
        const matchesCategory = currentCategory === 'all' || post.category === currentCategory;
        const matchesSearch = post.title.toLowerCase().includes(currentSearchTerm);
        return matchesCategory && matchesSearch;
    });
}

// Display posts
function displayPosts() {
    const filteredPosts = getFilteredPosts();
    const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
    
    // Calculate start and end indices
    const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
    const endIndex = startIndex + POSTS_PER_PAGE;
    const postsToShow = filteredPosts.slice(startIndex, endIndex);

    // Get container
    const container = document.getElementById('postsContainer');
    const noResults = document.getElementById('noResults');

    // Clear container
    container.innerHTML = '';

    // Check if there are posts to show
    if (postsToShow.length === 0) {
        noResults.style.display = 'block';
        document.getElementById('pagination').style.display = 'none';
        return;
    }

    noResults.style.display = 'none';
    document.getElementById('pagination').style.display = 'flex';

    // Create post cards
    postsToShow.forEach((post, index) => {
        const postCard = createPostCard(post, index);
        container.appendChild(postCard);
    });

    // Update pagination
    updatePagination(totalPages);

    // Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Create a post card element
function createPostCard(post, index) {
    const card = document.createElement('div');
    card.className = 'post-card';
    card.style.animationDelay = `${index * 0.1}s`;

    const formattedDate = formatDate(post.date);
    
    card.innerHTML = `
        <img src="${post.image}" alt="${post.title}" class="post-image" loading="lazy">
        <div class="post-content">
            <span class="post-category category-${post.category}">${post.category}</span>
            <h3 class="post-title">${post.title}</h3>
            <p class="post-description">${post.description}</p>
            <div class="post-date">
                📅 ${formattedDate}
            </div>
        </div>
    `;

    return card;
}

// Format date
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Update pagination
function updatePagination(totalPages) {
    const pagination = document.getElementById('pagination');
    pagination.innerHTML = '';

    // Previous button
    const prevBtn = document.createElement('button');
    prevBtn.className = 'page-btn';
    prevBtn.textContent = '← Prev';
    prevBtn.disabled = currentPage === 1;
    prevBtn.addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            displayPosts();
        }
    });
    pagination.appendChild(prevBtn);

    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        const pageBtn = document.createElement('button');
        pageBtn.className = 'page-btn';
        pageBtn.textContent = i;
        
        if (i === currentPage) {
            pageBtn.classList.add('active');
        }

        pageBtn.addEventListener('click', () => {
            currentPage = i;
            displayPosts();
        });

        pagination.appendChild(pageBtn);
    }

    // Next button
    const nextBtn = document.createElement('button');
    nextBtn.className = 'page-btn';
    nextBtn.textContent = 'Next →';
    nextBtn.disabled = currentPage === totalPages;
    nextBtn.addEventListener('click', () => {
        if (currentPage < totalPages) {
            currentPage++;
            displayPosts();
        }
    });
    pagination.appendChild(nextBtn);
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', init);