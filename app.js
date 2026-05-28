/**
 * ==========================================================================
 * Z Play Mega Premium Audio Engine - 100% Fully Responsive Stable Client
 * ==========================================================================
 */

const TRACK_DATABASE = [
    { id: 1, name: "One Dance", artist: "Drake", img: "https://picsum.photos/id/10/400/400", duration: "03:20", seconds: 200 },
    { id: 2, name: "Blinding Lights", artist: "The Weeknd", img: "https://picsum.photos/id/11/400/400", duration: "03:21", seconds: 201 },
    { id: 3, name: "Shape of You", artist: "Ed Sheeran", img: "https://picsum.photos/id/12/400/400", duration: "03:53", seconds: 233 },
    { id: 4, name: "Starboy", artist: "The Weeknd", img: "https://picsum.photos/id/13/400/400", duration: "03:50", seconds: 230 },
    { id: 5, name: "Stay", artist: "Kid LAROI & Bieber", img: "https://picsum.photos/id/14/400/400", duration: "02:21", seconds: 141 },
    { id: 6, name: "Bad Guy", artist: "Billie Eilish", img: "https://picsum.photos/id/15/400/400", duration: "03:14", seconds: 194 },
    { id: 7, name: "Levitating", artist: "Dua Lipa", img: "https://picsum.photos/id/16/400/400", duration: "03:23", seconds: 203 },
    { id: 8, name: "Industry Baby", artist: "Lil Nas X", img: "https://picsum.photos/id/17/400/400", duration: "03:32", seconds: 212 },
    { id: 9, name: "As It Was", artist: "Harry Styles", img: "https://picsum.photos/id/18/400/400", duration: "02:47", seconds: 167 },
    { id: 10, name: "Save Your Tears", artist: "The Weeknd", img: "https://picsum.photos/id/19/400/400", duration: "03:35", seconds: 215 },
    { id: 11, name: "Perfect", artist: "Ed Sheeran", img: "https://picsum.photos/id/20/400/400", duration: "04:23", seconds: 263 },
    { id: 12, name: "Believer", artist: "Imagine Dragons", img: "https://picsum.photos/id/21/400/400", duration: "03:24", seconds: 204 },
    { id: 13, name: "Closer", artist: "The Chainsmokers", img: "https://picsum.photos/id/22/400/400", duration: "04:04", seconds: 244 },
    { id: 14, name: "Dynamite", artist: "BTS", img: "https://picsum.photos/id/23/400/400", duration: "03:19", seconds: 199 },
    { id: 15, name: "Rockstar", artist: "Post Malone", img: "https://picsum.photos/id/24/400/400", duration: "03:38", seconds: 218 },
    { id: 16, name: "God's Plan", artist: "Drake", img: "https://picsum.photos/id/25/400/400", duration: "03:18", seconds: 198 },
    { id: 17, name: "Cruel Summer", artist: "Taylor Swift", img: "https://picsum.photos/id/26/400/400", duration: "02:58", seconds: 178 },
    { id: 18, name: "Flowers", artist: "Miley Cyrus", img: "https://picsum.photos/id/27/400/400", duration: "03:20", seconds: 200 },
    { id: 19, name: "Radioactive", artist: "Imagine Dragons", img: "https://picsum.photos/id/29/400/400", duration: "03:06", seconds: 186 },
    { id: 20, name: "Wake Me Up", artist: "Avicii", img: "https://picsum.photos/id/30/400/400", duration: "04:07", seconds: 247 },
    { id: 21, name: "Counting Stars", artist: "OneRepublic", img: "https://picsum.photos/id/31/400/400", duration: "04:17", seconds: 257 },
    { id: 22, name: "Lean On", artist: "Major Lazer", img: "https://picsum.photos/id/32/400/400", duration: "02:56", seconds: 176 },
    { id: 23, name: "Thinking Out Loud", artist: "Ed Sheeran", img: "https://picsum.photos/id/33/400/400", duration: "04:41", seconds: 281 },
    { id: 24, name: "Someone Like You", artist: "Adele", img: "https://picsum.photos/id/34/400/400", duration: "04:45", seconds: 285 },
    { id: 25, name: "Uptown Funk", artist: "Bruno Mars", img: "https://picsum.photos/id/35/400/400", duration: "04:29", seconds: 269 },
    { id: 26, name: "See You Again", artist: "Wiz Khalifa", img: "https://picsum.photos/id/36/400/400", duration: "03:49", seconds: 229 },
    { id: 27, name: "Sugar", artist: "Maroon 5", img: "https://picsum.photos/id/37/400/400", duration: "03:55", seconds: 235 },
    { id: 28, name: "Roar", artist: "Katy Perry", img: "https://picsum.photos/id/38/400/400", duration: "03:43", seconds: 223 },
    { id: 29, name: "Blank Space", artist: "Taylor Swift", img: "https://picsum.photos/id/39/400/400", duration: "03:51", seconds: 231 },
    { id: 30, name: "Despacito", artist: "Luis Fonsi", img: "https://picsum.photos/id/40/400/400", duration: "03:47", seconds: 227 },
    { id: 31, name: "Stressed Out", artist: "Twenty One Pilots", img: "https://picsum.photos/id/41/400/400", duration: "03:22", seconds: 202 },
    { id: 32, name: "Cheap Thrills", artist: "Sia", img: "https://picsum.photos/id/42/400/400", duration: "03:31", seconds: 211 },
    { id: 33, name: "7 Years", artist: "Lukas Graham", img: "https://picsum.photos/id/43/400/400", duration: "03:57", seconds: 237 },
    { id: 34, name: "Faded", artist: "Alan Walker", img: "https://picsum.photos/id/44/400/400", duration: "03:32", seconds: 212 },
    { id: 35, name: "Let Me Love You", artist: "DJ Snake", img: "https://picsum.photos/id/45/400/400", duration: "03:25", seconds: 205 },
    { id: 36, name: "Treat You Better", artist: "Shawn Mendes", img: "https://picsum.photos/id/46/400/400", duration: "03:07", seconds: 187 },
    { id: 37, name: "Don't Start Now", artist: "Dua Lipa", img: "https://picsum.photos/id/47/400/400", duration: "03:03", seconds: 183 },
    { id: 38, name: "Circles", artist: "Post Malone", img: "https://picsum.photos/id/48/400/400", duration: "03:35", seconds: 215 },
    { id: 39, name: "Memories", artist: "Maroon 5", img: "https://picsum.photos/id/49/400/400", duration: "03:09", seconds: 189 },
    { id: 40, name: "Watermelon Sugar", artist: "Harry Styles", img: "https://picsum.photos/id/50/400/400", duration: "02:54", seconds: 174 },
    { id: 41, name: "Dance Monkey", artist: "Tones and I", img: "https://picsum.photos/id/51/400/400", duration: "03:29", seconds: 209 },
    { id: 42, name: "Bad Habits", artist: "Ed Sheeran", img: "https://picsum.photos/id/52/400/400", duration: "03:51", seconds: 231 },
    { id: 43, name: "Good 4 U", artist: "Olivia Rodrigo", img: "https://picsum.photos/id/53/400/400", duration: "02:58", seconds: 178 },
    { id: 44, name: "Heat Waves", artist: "Glass Animals", img: "https://picsum.photos/id/54/400/400", duration: "03:58", seconds: 238 },
    { id: 45, name: "Cold Heart", artist: "Elton John & Dua Lipa", img: "https://picsum.photos/id/55/400/400", duration: "03:22", seconds: 202 },
    { id: 46, name: "Stay With Me", artist: "Sam Smith", img: "https://picsum.photos/id/56/400/400", duration: "02:52", seconds: 172 },
    { id: 47, name: "Take Me To Church", artist: "Hozier", img: "https://picsum.photos/id/57/400/400", duration: "04:01", seconds: 241 },
    { id: 48, name: "Happy", artist: "Pharrell Williams", img: "https://picsum.photos/id/58/400/400", duration: "03:53", seconds: 233 },
    { id: 49, name: "Royals", artist: "Lorde", img: "https://picsum.photos/id/59/400/400", duration: "03:10", seconds: 190 },
    { id: 50, name: "All of Me", artist: "John Legend", img: "https://picsum.photos/id/60/400/400", duration: "04:29", seconds: 269 },
    { id: 51, name: "Hello", artist: "Adele", img: "https://picsum.photos/id/61/400/400", duration: "04:55", seconds: 295 },
    { id: 52, name: "Starships", artist: "Nicki Minaj", img: "https://picsum.photos/id/62/400/400", duration: "03:30", seconds: 210 },
    { id: 53, name: "Timber", artist: "Pitbull ft. Ke$ha", img: "https://picsum.photos/id/63/400/400", duration: "03:24", seconds: 204 },
    { id: 54, name: "Pompeii", artist: "Bastille", img: "https://picsum.photos/id/64/400/400", duration: "03:34", seconds: 214 },
    { id: 55, name: "Rude", artist: "MAGIC!", img: "https://picsum.photos/id/65/400/400", duration: "03:44", seconds: 224 },
    { id: 56, name: "Am I Wrong", artist: "Nico & Vinz", img: "https://picsum.photos/id/66/400/400", duration: "04:07", seconds: 247 },
    { id: 57, name: "Maps", artist: "Maroon 5", img: "https://picsum.photos/id/67/400/400", duration: "03:10", seconds: 190 },
    { id: 58, name: "Animals", artist: "Maroon 5", img: "https://picsum.photos/id/68/400/400", duration: "03:51", seconds: 231 },
    { id: 59, name: "Centuries", artist: "Fall Out Boy", img: "https://picsum.photos/id/69/400/400", duration: "03:48", seconds: 228 },
    { id: 60, name: "Sugar", artist: "Robin Schulz", img: "https://picsum.photos/id/70/400/400", duration: "03:39", seconds: 219 },
    { id: 61, name: "Love Yourself", artist: "Justin Bieber", img: "https://picsum.photos/id/71/400/400", duration: "03:53", seconds: 233 },
    { id: 62, name: "Stitches", artist: "Shawn Mendes", img: "https://picsum.photos/id/72/400/400", duration: "03:26", seconds: 206 },
    { id: 63, name: "Me Too", artist: "Meghan Trainor", img: "https://picsum.photos/id/73/400/400", duration: "03:01", seconds: 181 },
    { id: 64, name: "Starboy Extreme", artist: "The Weeknd", img: "https://picsum.photos/id/74/400/400", duration: "04:12", seconds: 252 }
];

let LIKED_SONGS_IDS = [];
let currentTrackIndex = 0; 

// Routing Logic
const navItems = document.querySelectorAll('.nav-item');
const pages = document.querySelectorAll('.app-page');

function navigateToPage(targetPageId) {
    navItems.forEach(nav => nav.classList.remove('active'));
    const matchingNavItem = document.querySelector(`.nav-item[data-target="${targetPageId}"]`);
    if (matchingNavItem) matchingNavItem.classList.add('active');
    
    pages.forEach(page => page.classList.remove('active-page'));
    const targetedPage = document.getElementById(targetPageId);
    if (targetedPage) targetedPage.classList.add('active-page');
    
    if (targetPageId === 'page-library') renderLibraryView();
    if (targetPageId === 'page-liked') renderLikedView();
    if (targetPageId === 'page-home') renderHomeView();

    closeMobileSidebar();
}
navItems.forEach(item => item.addEventListener('click', (e) => { e.preventDefault(); navigateToPage(item.getAttribute('data-target')); }));

function createTrackRowHTML(track) {
    const isCurrent = TRACK_DATABASE[currentTrackIndex].id === track.id;
    return `
        <div class="track-neon-row ${isCurrent ? 'active' : ''}" data-id="${track.id}">
            <div class="left-cells">
                <div class="live-dot"></div>
                <img src="${track.img}" class="track-avatar" alt="Cover">
                <div class="track-meta">
                    <span class="t-name">${track.name}</span>
                    <span class="t-artist">${track.artist}</span>
                </div>
            </div>
            <div class="right-cells">
                <span class="t-duration">${track.duration}</span>
                <i class="fa-solid fa-play" style="color: var(--neon-cyan); font-size:12px;"></i>
            </div>
        </div>
    `;
}

function renderHomeView() {
    const container = document.getElementById('home-tracks-container');
    if (!container) return;
    // ۶ ترک برتر برای بخش هوم ریلیز می‌شود تا چیدمان مدرن حفظ شود
    container.innerHTML = TRACK_DATABASE.slice(0, 6).map(track => createTrackRowHTML(track)).join('');
    setupTrackRowClickEvents();
}

function renderLibraryView() {
    document.getElementById('lib-total-count').innerText = TRACK_DATABASE.length;
    document.getElementById('lib-liked-count').innerText = LIKED_SONGS_IDS.length;
    const container = document.getElementById('library-tracks-container');
    if (container) {
        // تمام ۶۴ ترک به صورت کاملاً ریسپانسیو در کتابخانه رندر می‌شوند
        container.innerHTML = TRACK_DATABASE.map(track => createTrackRowHTML(track)).join('');
        setupTrackRowClickEvents();
    }
}

function renderLikedView() {
    const container = document.getElementById('liked-tracks-container');
    const emptyTxt = document.getElementById('liked-empty-state');
    if (!container) return;

    if (LIKED_SONGS_IDS.length === 0) {
        container.innerHTML = '';
        if (emptyTxt) emptyTxt.style.display = 'block';
    } else {
        if (emptyTxt) emptyTxt.style.display = 'none';
        const likedTracks = TRACK_DATABASE.filter(t => LIKED_SONGS_IDS.includes(t.id));
        container.innerHTML = likedTracks.map(track => createTrackRowHTML(track)).join('');
        setupTrackRowClickEvents();
    }
}

// Search Logic Engine
const globalSearchInput = document.getElementById('global-search');
const clearSearchBtn = document.getElementById('clear-search-btn');

if (globalSearchInput) {
    globalSearchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        const container = document.getElementById('search-tracks-container');
        const statusTxt = document.getElementById('search-status-text');

        if (query.length > 0) {
            if (clearSearchBtn) clearSearchBtn.style.display = 'block';
            navigateToPage('page-search');
            
            const filtered = TRACK_DATABASE.filter(t => t.name.toLowerCase().includes(query) || t.artist.toLowerCase().includes(query));
            
            if (filtered.length === 0) {
                if (statusTxt) statusTxt.innerText = `No results found for "${e.target.value}"`;
                if (container) container.innerHTML = `<p style="color: var(--text-dim); text-align: center; margin-top: 40px; font-size:14px;"><i class="fa-solid fa-triangle-exclamation" style="color: var(--neon-purple); margin-right: 8px;"></i> No nodes found.</p>`;
            } else {
                if (statusTxt) statusTxt.innerText = `Found ${filtered.length} nodes`;
                if (container) {
                    container.innerHTML = filtered.map(track => createTrackRowHTML(track)).join('');
                    setupTrackRowClickEvents();
                }
            }
        } else {
            resetSearchState();
        }
    });
}

if (clearSearchBtn) clearSearchBtn.addEventListener('click', resetSearchState);

function resetSearchState() {
    if (globalSearchInput) globalSearchInput.value = '';
    if (clearSearchBtn) clearSearchBtn.style.display = 'none';
    const statusTxt = document.getElementById('search-status-text');
    const container = document.getElementById('search-tracks-container');
    if (statusTxt) statusTxt.innerText = 'Type in the header search bar to discover tracks...';
    if (container) container.innerHTML = '';
    navigateToPage('page-home');
}

function setupTrackRowClickEvents() {
    document.querySelectorAll('.track-neon-row').forEach(row => {
        row.replaceWith(row.cloneNode(true));
    });
    document.querySelectorAll('.track-neon-row').forEach(row => {
        row.addEventListener('click', () => {
            const id = parseInt(row.getAttribute('data-id'));
            const targetIdx = TRACK_DATABASE.findIndex(t => t.id === id);
            if (targetIdx !== -1) {
                currentTrackIndex = targetIdx;
                executeTrackActivation();
            }
        });
    });
}

function executeTrackActivation() {
    const track = TRACK_DATABASE[currentTrackIndex];
    
    document.getElementById('current-title').innerText = track.name;
    document.getElementById('current-artist').innerText = track.artist;
    document.getElementById('current-art').src = track.img;

    document.getElementById('fs-title').innerText = track.name;
    document.getElementById('fs-artist').innerText = track.artist;
    document.getElementById('fs-art').src = track.img;
    
    document.getElementById('sidebar-dynamic-art').src = track.img;
    const fsBlurBg = document.getElementById('fs-dynamic-blur-bg');
    if (fsBlurBg) fsBlurBg.style.backgroundImage = `url('${track.img}')`;

    setHeartState(LIKED_SONGS_IDS.includes(track.id));

    document.querySelectorAll('.track-neon-row').forEach(r => {
        if(parseInt(r.getAttribute('data-id')) === track.id) r.classList.add('active');
        else r.classList.remove('active');
    });

    currentSeconds = 0;
    totalSeconds = track.seconds;
    document.getElementById('time-total').innerText = track.duration;
    document.getElementById('fs-time-total').innerText = track.duration;

    isAudioRunning = false;
    toggleAudioEngine();
}

// Like Sync
const heartBtn = document.getElementById('player-heart');
const fsHeartBtn = document.getElementById('fs-heart');

function setHeartState(liked) {
    if(liked) {
        if(heartBtn) { heartBtn.classList.add('liked'); heartBtn.innerHTML = '<i class="fa-solid fa-heart"></i>'; }
        if(fsHeartBtn) { fsHeartBtn.classList.add('liked'); fsHeartBtn.innerHTML = '<i class="fa-solid fa-heart"></i>'; }
    } else {
        if(heartBtn) { heartBtn.classList.remove('liked'); heartBtn.innerHTML = '<i class="fa-regular fa-heart"></i>'; }
        if(fsHeartBtn) { fsHeartBtn.classList.remove('liked'); fsHeartBtn.innerHTML = '<i class="fa-regular fa-heart"></i>'; }
    }
}

function toggleLikeLogic() {
    const track = TRACK_DATABASE[currentTrackIndex];
    if (LIKED_SONGS_IDS.includes(track.id)) {
        LIKED_SONGS_IDS = LIKED_SONGS_IDS.filter(id => id !== track.id);
        setHeartState(false);
    } else {
        LIKED_SONGS_IDS.push(track.id);
        setHeartState(true);
    }
    renderLikedView();
    renderLibraryView();
}
if(heartBtn) heartBtn.addEventListener('click', toggleLikeLogic);
if(fsHeartBtn) fsHeartBtn.addEventListener('click', toggleLikeLogic);

// Core Play Engine Animation
const playBtn = document.getElementById('master-play-trigger');
const fsPlayBtn = document.getElementById('fs-master-play-trigger');
const miniOrbit = document.querySelector('.center-orbital-play');
const fsModal = document.getElementById('fullscreen-player-modal');
let isAudioRunning = false;

if (playBtn) playBtn.addEventListener('click', toggleAudioEngine);
if (fsPlayBtn) fsPlayBtn.addEventListener('click', toggleAudioEngine);

function toggleAudioEngine() {
    isAudioRunning = !isAudioRunning;
    if (isAudioRunning) {
        if(playBtn) playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
        if(fsPlayBtn) fsPlayBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
        if(miniOrbit) miniOrbit.classList.add('playing-pulse');
        if(fsModal) fsModal.classList.add('playing-pulse');
        startTimelineSimulation();
    } else {
        if(playBtn) playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
        if(fsPlayBtn) fsPlayBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
        if(miniOrbit) miniOrbit.classList.remove('playing-pulse');
        if(fsModal) fsModal.classList.remove('playing-pulse');
        stopTimelineSimulation();
    }
}

let currentSeconds = 0;
let totalSeconds = 200;
let timelineInterval = null;

const progressFill = document.getElementById('timeline-progress');
const progressHandle = document.getElementById('timeline-handle');
const timeCurrentTxt = document.getElementById('time-current');
const timelineBar = document.getElementById('timeline-slider');

const fsProgressFill = document.getElementById('fs-timeline-progress');
const fsProgressHandle = document.getElementById('fs-timeline-handle');
const fsTimeCurrentTxt = document.getElementById('fs-time-current');
const fsTimelineBar = document.getElementById('fs-timeline-slider');

function formatTime(seconds) {
    return `${Math.floor(seconds / 60).toString().padStart(2, '0')}:${(seconds % 60).toString().padStart(2, '0')}`;
}

function updateTimelineUI() {
    const percentage = (currentSeconds / totalSeconds) * 100;
    if (progressFill) progressFill.style.width = `${percentage}%`;
    if (progressHandle) progressHandle.style.left = `${percentage}%`;
    if (timeCurrentTxt) timeCurrentTxt.innerText = formatTime(currentSeconds);
    
    if (fsProgressFill) fsProgressFill.style.width = `${percentage}%`;
    if (fsProgressHandle) fsProgressHandle.style.left = `${percentage}%`;
    if (fsTimeCurrentTxt) fsTimeCurrentTxt.innerText = formatTime(currentSeconds);
}

function startTimelineSimulation() {
    if (timelineInterval) clearInterval(timelineInterval);
    timelineInterval = setInterval(() => {
        if (currentSeconds < totalSeconds) {
            currentSeconds++;
            updateTimelineUI();
        } else {
            handleNextTrack();
        }
    }, 1000);
}
function stopTimelineSimulation() { clearInterval(timelineInterval); }

function setupTimelineClick(barElement) {
    barElement.addEventListener('click', (e) => {
        const rect = barElement.getBoundingClientRect();
        currentSeconds = Math.floor((Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))) * totalSeconds);
        updateTimelineUI();
    });
}
if (timelineBar) setupTimelineClick(timelineBar);
if (fsTimelineBar) setupTimelineClick(fsTimelineBar);

function handleNextTrack() { currentTrackIndex = (currentTrackIndex + 1) % TRACK_DATABASE.length; executeTrackActivation(); }
function handlePrevTrack() { currentTrackIndex = (currentTrackIndex - 1 + TRACK_DATABASE.length) % TRACK_DATABASE.length; executeTrackActivation(); }
document.getElementById('mini-next-btn').addEventListener('click', handleNextTrack);
document.getElementById('fs-next-btn').addEventListener('click', handleNextTrack);
document.getElementById('mini-prev-btn').addEventListener('click', handlePrevTrack);
document.getElementById('fs-prev-btn').addEventListener('click', handlePrevTrack);

// Popover triggers & click management
const profileTrigger = document.getElementById('profile-trigger');
const profilePopover = document.getElementById('profile-popover');
const settingsTrigger = document.getElementById('settings-trigger');
const settingsPopover = document.getElementById('settings-popover');
const themeToggleBtn = document.getElementById('theme-toggle-btn');

if (profileTrigger) profileTrigger.addEventListener('click', (e) => { e.stopPropagation(); const o = profilePopover.style.display === 'block'; profilePopover.style.display = o ? 'none' : 'block'; settingsPopover.style.display = 'none'; });
if (settingsTrigger) settingsTrigger.addEventListener('click', (e) => { e.stopPropagation(); const o = settingsPopover.style.display === 'block'; settingsPopover.style.display = o ? 'none' : 'block'; profilePopover.style.display = 'none'; });
document.addEventListener('click', () => { if(profilePopover) profilePopover.style.display = 'none'; if(settingsPopover) settingsPopover.style.display = 'none'; });

if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', newTheme);
        themeToggleBtn.innerHTML = newTheme === 'light' ? '<i class="fa-solid fa-moon"></i>' : '<i class="fa-solid fa-sun"></i>';
    });
}

// Fullscreen Trigger Config
const fullscreenTriggerBtn = document.getElementById('fullscreen-trigger-btn');
const fsCloseTrigger = document.getElementById('fs-close-trigger');
if (fullscreenTriggerBtn) fullscreenTriggerBtn.addEventListener('click', () => fsModal.classList.add('active-fullscreen'));
if (fsCloseTrigger) fsCloseTrigger.addEventListener('click', () => fsModal.classList.remove('active-fullscreen'));

// Volume Logic
const volBar = document.getElementById('volume-slider-bar');
const volFill = document.getElementById('volume-fill-progress');
const volHandle = document.getElementById('volume-handle');
const fsVolBar = document.getElementById('fs-volume-slider-bar');
const fsVolFill = document.getElementById('fs-volume-fill-progress');
const fsVolHandle = document.getElementById('fs-volume-handle');
let globalVolume = 80;

function updateVolumeUI() {
    if (volFill) volFill.style.width = `${globalVolume}%`;
    if (volHandle) volHandle.style.left = `${globalVolume}%`;
    if (fsVolFill) fsVolFill.style.width = `${globalVolume}%`;
    if (fsVolHandle) fsVolHandle.style.left = `${globalVolume}%`;
}
function setupVolumeClick(volumeBarElement) {
    volumeBarElement.addEventListener('click', (e) => {
        const rect = volumeBarElement.getBoundingClientRect();
        globalVolume = Math.round(Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)) * 100);
        updateVolumeUI();
    });
}
if (volBar) setupVolumeClick(volBar);
if (fsVolBar) setupVolumeClick(fsVolBar);

// Responsive Drawer Logic
const hamburgerTrigger = document.getElementById('hamburger-trigger');
const sidebarClose = document.getElementById('sidebar-close');
const menuOverlay = document.getElementById('menu-overlay');
const appSidebar = document.getElementById('app-sidebar');

if (hamburgerTrigger) {
    hamburgerTrigger.addEventListener('click', () => {
        if (appSidebar) appSidebar.classList.add('drawer-open');
        if (menuOverlay) menuOverlay.style.display = 'block';
    });
}

if (sidebarClose) sidebarClose.addEventListener('click', closeMobileSidebar);
if (menuOverlay) menuOverlay.addEventListener('click', closeMobileSidebar);

function closeMobileSidebar() {
    if (appSidebar) appSidebar.classList.remove('drawer-open');
    if (menuOverlay) menuOverlay.style.display = 'none';
}

// Initialize application variables
renderHomeView();
updateVolumeUI();
updateTimelineUI();