// --- LOGIN PAGE LOGIC ---
const loginForm = document.getElementById('loginForm');

if (loginForm) {
  loginForm.addEventListener('submit', function (e) {
    e.preventDefault(); // Stop page from refreshing

    const emailInput = document.getElementById('email').value.trim();
    const passwordInput = document.getElementById('password').value.trim();
    const errorMsg = document.getElementById('errorMsg');

    // Simple demo validation (requires at least 4 characters)
    if (emailInput === '' || passwordInput.length < 4) {
      errorMsg.textContent = 'Please enter a valid email and a password (min 4 characters).';
      errorMsg.style.display = 'block';
      return;
    }

    // Save username to browser storage and redirect to main page
    const username = emailInput.split('@')[0];
    localStorage.setItem('musicHubUser', username);
    window.location.href = 'index.html';
  });
}

// --- MAIN MUSIC PAGE LOGIC ---
const userGreeting = document.getElementById('userGreeting');
const logoutBtn = document.getElementById('logoutBtn');
const audioPlayer = document.getElementById('audioPlayer');
const nowPlaying = document.getElementById('nowPlaying');

// Check if user is logged in
if (userGreeting) {
  const savedUser = localStorage.getItem('musicHubUser');
  if (savedUser) {
    userGreeting.textContent = `Welcome back, ${savedUser}!`;
    if (logoutBtn) logoutBtn.style.display = 'inline-block';
  } else {
    userGreeting.innerHTML = `<a href="login.html" style="color: #fff; text-decoration: underline;">Log in</a> to save playlists`;
  }
}

// Handle Logout
if (logoutBtn) {
  logoutBtn.addEventListener('click', function () {
    localStorage.removeItem('musicHubUser');
    window.location.reload();
  });
}

// Function to play selected track from playlist
function playTrack(title, fileUrl) {
  if (audioPlayer && nowPlaying) {
    nowPlaying.textContent = `Now Playing: ${title}`;
    audioPlayer.src = fileUrl;
    audioPlayer.play();
  }
}
