// Admin Login
document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('login-form');
  const errorMessage = document.getElementById('error-message');
  
  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const username = document.getElementById('username').value;
      const password = document.getElementById('password').value;
      
      try {
        const response = await fetch('/api/admin/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ username, password })
        });
        
        const data = await response.json();
        
        if (response.ok) {
          window.location.href = '/admin/dashboard';
        } else {
          errorMessage.textContent = data.error || 'Invalid credentials';
          errorMessage.classList.remove('hidden');
        }
      } catch (error) {
        errorMessage.textContent = 'Server error. Please try again later.';
        errorMessage.classList.remove('hidden');
      }
    });
  }
  
  // Logout
  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', async (e) => {
      e.preventDefault();
      
      try {
        await fetch('/api/admin/logout', { method: 'POST' });
        window.location.href = '/admin/login';
      } catch (error) {
        console.error('Logout failed:', error);
      }
    });
  }
  
  // Check authentication status
  if (window.location.pathname.includes('/admin') && 
      !window.location.pathname.includes('/login')) {
    checkAuth();
  }
  
  // Load dashboard data
  if (window.location.pathname === '/admin/dashboard') {
    loadDashboardData();
  }
});

// Check authentication
async function checkAuth() {
  try {
    const response = await fetch('/api/admin/check-auth', {
      credentials: 'include'
    });
    
    if (!response.ok) {
      window.location.href = '/admin/login';
    }
  } catch (error) {
    console.error('Auth check failed:', error);
    window.location.href = '/admin/login';
  }
}

// Load dashboard data
async function loadDashboardData() {
  try {
    // Fetch posts
    const response = await fetch('/api/posts');
    const posts = await response.json();
    
    document.getElementById('total-posts').textContent = posts.length;
    
    // Show recent posts
    const recentPostsContainer = document.getElementById('recent-posts');
    recentPostsContainer.innerHTML = '';
    
    const recentPosts = posts.slice(0, 5);
    
    recentPosts.forEach(post => {
      const postDate = new Date(post.createdAt).toLocaleDateString();
      
      const postElement = document.createElement('div');
      postElement.className = 'border-b border-gray-200 py-4 last:border-0';
      postElement.innerHTML = `
        <div class="flex justify-between items-center">
          <h4 class="font-medium">${post.title}</h4>
          <span class="text-gray-500 text-sm">${postDate}</span>
        </div>
      `;
      
      recentPostsContainer.appendChild(postElement);
    });
    
  } catch (error) {
    console.error('Failed to load dashboard data:', error);
  }
}