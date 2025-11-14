document.addEventListener('DOMContentLoaded', () => {
  /* -------------------------
     Newsletter (index.html)
     ------------------------- */
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', e => {
      e.preventDefault();
      const email = document.getElementById('newsletterEmail').value.trim();
      const msg = document.getElementById('newsletterMessage');
      if (email) {
        msg.textContent = 'Thanks for subscribing — ' + email;
        newsletterForm.reset();
      } else {
        msg.textContent = 'Please enter a valid email.';
      }
    });
  }

  /* -------------------------
     Blog: Search & Filter
     ------------------------- */
  const searchBox = document.getElementById('searchBox');
  const categoryFilter = document.getElementById('categoryFilter');
  const posts = document.querySelectorAll('.post');

  function filterPosts() {
    if (!posts.length) return;
    const kw = (searchBox && searchBox.value.toLowerCase()) || '';
    const cat = (categoryFilter && categoryFilter.value) || 'all';
    posts.forEach(p => {
      const text = (p.textContent || '').toLowerCase();
      const dataCat = p.dataset.category || '';
      const matchesKeyword = text.includes(kw);
      const matchesCat = cat === 'all' || dataCat === cat;
      p.style.display = (matchesKeyword && matchesCat) ? 'block' : 'none';
    });
  }

  if (searchBox) searchBox.addEventListener('input', filterPosts);
  if (categoryFilter) categoryFilter.addEventListener('change', filterPosts);
  filterPosts();

  /* -------------------------
     Blog: Comments
     ------------------------- */
  const postCommentBtn = document.getElementById('postComment');
  if (postCommentBtn) {
    const commentBox = document.getElementById('commentBox');
    const comments = document.getElementById('comments');
    postCommentBtn.addEventListener('click', () => {
      const text = commentBox.value.trim();
      if (!text) return;
      const el = document.createElement('p');
      el.className = 'user-comment';
      el.textContent = text;
      comments.appendChild(el);
      commentBox.value = '';
    });
  }

  /* -------------------------
     Travel Stories
     ------------------------- */
  const storyForm = document.getElementById('storyForm');
  const storyList = document.getElementById('storyList');
  if (storyForm && storyList) {
    storyForm.addEventListener('submit', e => {
      e.preventDefault();
      const title = document.getElementById('storyTitle').value.trim();
      const content = document.getElementById('storyContent').value.trim();
      if (!title || !content) return;
      const article = document.createElement('article');
      article.className = 'post';
      article.innerHTML = `<h4>${title}</h4><p>${content}</p>`;
      storyList.appendChild(article);
      storyForm.reset();
    });
  }

  /* -------------------------
     Content Management (add/delete posts)
     ------------------------- */
  const contentForm = document.getElementById('contentForm');
  const postList = document.getElementById('postList');

  if (contentForm && postList) {
    contentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('postTitle').value.trim();
      const content = document.getElementById('postContent').value.trim();
      const category = document.getElementById('postCategory') ? document.getElementById('postCategory').value : 'General';
      if (!title || !content) return;
      const article = document.createElement('article');
      article.className = 'post-item';
      article.innerHTML = `
        <h4>${title}</h4>
        <p><em>Category: ${category}</em></p>
        <p>${content}</p>
        <button class="delete-btn">Delete</button>
      `;
      postList.appendChild(article);
      contentForm.reset();
    });

    postList.addEventListener('click', (e) => {
      if (e.target.classList.contains('delete-btn')) {
        e.target.closest('.post-item').remove();
      }
    });
  }

  /* -------------------------
     Notifications
     ------------------------- */
  const notificationForm = document.getElementById('notificationForm');
  const notificationList = document.getElementById('notificationList');
  if (notificationForm && notificationList) {
    notificationForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = document.getElementById('newNotification').value.trim();
      if (!val) return;
      const li = document.createElement('li');
      li.textContent = val;
      notificationList.appendChild(li);
      notificationForm.reset();
    });
  }

  /* -------------------------
     Users table basic actions (client only)
     ------------------------- */
  const userTableBody = document.getElementById('userTableBody');
  if (userTableBody) {
    userTableBody.addEventListener('click', (e) => {
      const row = e.target.closest('tr');
      if (!row) return;
      if (e.target.classList.contains('delete')) {
        row.remove();
      } else if (e.target.classList.contains('edit')) {
        const name = row.children[0].textContent;
        const role = row.children[1].textContent;
        const email = row.children[2].textContent;
        alert(`Edit user (client-only demo):\nName: ${name}\nRole: ${role}\nEmail: ${email}\n\nImplement real edit flow with a backend or local UI.`);
      }
    });
  }

});
