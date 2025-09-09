// Initialize Typing Effect
document.addEventListener('DOMContentLoaded', () => {
  // Typing animation
  if (document.querySelector('.typing-effect')) {
    new Typed('.typing-effect', {
      strings: ['BlogWave', 'Modern Blog', 'Content Hub'],
      typeSpeed: 100,
      backSpeed: 60,
      loop: true
    });
  }
  
  // Scroll animations
  const fadeElements = document.querySelectorAll('.fade-in');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('appear');
      }
    });
  }, { threshold: 0.1 });
  
  fadeElements.forEach(el => {
    observer.observe(el);
  });
  
  // Load posts
  if (document.getElementById('posts-container')) {
    fetchPosts();
  }
  
  // Load single post
  if (document.getElementById('post-content')) {
    loadPost();
  }
});

// Fetch and display posts
async function fetchPosts() {
  try {
    const response = await fetch('/api/posts');
    const posts = await response.json();
    
    const container = document.getElementById('posts-container');
    container.innerHTML = '';
    
    posts.forEach(post => {
      const postDate = new Date(post.createdAt).toLocaleDateString();
      const excerpt = post.excerpt || post.content.substring(0, 150) + '...';
      
      const postElement = document.createElement('div');
      postElement.className = 'bg-white rounded-xl overflow-hidden shadow-lg fade-in';
      postElement.innerHTML = `
        ${post.featuredImage ? 
          `<img src="${post.featuredImage}" alt="${post.title}" class="w-full h-48 object-cover">` : 
          `<div class="bg-gray-200 border-2 border-dashed w-full h-48"></div>`}
        <div class="p-6">
          <h3 class="text-xl font-bold mb-2">${post.title}</h3>
          <p class="text-gray-600 mb-4">${excerpt}</p>
          <div class="flex justify-between items-center">
            <span class="text-gray-500 text-sm">${postDate}</span>
            <a href="/post/${post.slug}" class="text-indigo-600 hover:text-indigo-800 font-medium">Read More</a>
          </div>
        </div>
      `;
      
      container.appendChild(postElement);
    });
    
    // Re-initialize scroll animations
    document.querySelectorAll('.fade-in').forEach(el => {
      el.classList.remove('appear');
      setTimeout(() => {
        el.classList.add('appear');
      }, 100);
    });
    
  } catch (error) {
    console.error('Error fetching posts:', error);
  }
}