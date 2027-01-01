/**
 * TRIỂN LÃM SÁCH ẢNH TƯƠNG TÁC — 56 TRANG
 * 75 Năm Ngày Truyền Thống Văn Phòng Cơ Quan Cảnh Sát Điều Tra
 *
 * Tính năng chính:
 * 1. Điều hướng 56 trang từ data/pages.js (Nút trước/sau, phím mũi tên, vuốt cảm ứng, Mục lục tìm kiếm)
 * 2. Deep-link URL query (?page=N) phục vụ quét mã QR in trên sách giấy
 * 3. Trình phát Audio MP3 HTML5 chuyên nghiệp (Play/Pause, Restart, Seek bar, 0.9x–1.5x, Auto-next)
 * 4. Tự động kích hoạt hiệu ứng sóng âm & vòng sáng vàng kim quanh ảnh Đại uý Nguyễn Phan Hiền Anh
 * 5. Dự phòng giọng đọc AI trình duyệt (Web Speech API) khi file MP3 chưa được tải lên
 * 6. Lightbox phóng to toàn màn hình & Nhạc nền bảo tàng (Playlist 3 ca khúc CAND + tự giảm âm khi thuyết minh)
 */

(function () {
    'use strict';

    const TOTAL_PAGES = Array.isArray(window.pagesData) ? window.pagesData.length : 59;
    const BOOK_PAGES = 56;
    const INFOGRAPHIC_PAGES = [57, 58, 59];
    const STORAGE_KEY_AUTO_NEXT = 'vp_cqcsdt_auto_next_v2';
    const STORAGE_KEY_RATE = 'vp_cqcsdt_playback_rate';
    const STORAGE_KEY_BGM = 'vp_cqcsdt_bgm_enabled_v1';
    const STORAGE_KEY_BGM_TRACK = 'vp_cqcsdt_bgm_track_v1';

    const BGM_TRACKS = [
        { src: './assets/bgm/bgm-01.mp3', shortLabel: 'Nhạc 1/3', title: 'Nhạc nền 1/3 (Hành khúc / Hòa tấu CAND)' },
        { src: './assets/bgm/bgm-02.mp3', shortLabel: 'Nhạc 2/3', title: 'Nhạc nền 2/3 (Ca khúc truyền thống CAND)' },
        { src: './assets/bgm/bgm-03.mp3', shortLabel: 'Nhạc 3/3', title: 'Nhạc nền 3/3 — Giữ cho cuộc sống bình yên' }
    ];
    const BGM_VOL_IDLE = 0.22;
    const BGM_VOL_DUCK = 0.06;

    // --- State ---
    let currentPageNumber = 1;
    let lastBookPage = 1;
    let playbackRate = parseFloat(localStorage.getItem(STORAGE_KEY_RATE) || '1.0') || 1.0;
    const storedAutoNext = localStorage.getItem(STORAGE_KEY_AUTO_NEXT);
    let autoNext = storedAutoNext === null ? true : storedAutoNext === 'true';

    let audioAvailable = false;
    let pendingAutoPlay = false;
    let wasAutoAdvancing = false;
    let autoSkipCount = 0;
    let autoplayUnlockBound = false;
    let autoNextTimer = null;
    let isSeeking = false;
    let isSpeakingMode = 'none'; // 'none' | 'mp3' | 'tts'
    let isTtsSpeaking = false;
    let isTtsPaused = false;
    let ttsAutoAdvanceGuard = false;
    let selectedVoice = null;
    let indexRendered = false;
    let touchStartX = null;
    let touchStartY = null;

    // Background Music Playlist (HTML5 <audio> with smart ducking & YouTube auto-pause)
    const storedBgm = localStorage.getItem(STORAGE_KEY_BGM);
    let bgmEnabled = storedBgm === null ? true : storedBgm === 'true';
    let bgmTrackIndex = parseInt(localStorage.getItem(STORAGE_KEY_BGM_TRACK) || '0', 10);
    if (Number.isNaN(bgmTrackIndex) || bgmTrackIndex < 0 || bgmTrackIndex >= BGM_TRACKS.length) {
        bgmTrackIndex = 0;
    }
    let bgmFadeTimer = null;
    let bgmErrorCount = 0;
    let bgmBlockedByAutoplay = false;

    // Real-time Lip-Sync Engine (Web Audio API AnalyserNode + TTS fallback cadence)
    let lipCtx = null;
    let lipAnalyser = null;
    let lipSource = null;
    let lipData = null;
    let lipReady = false;
    let lipFailed = false;
    let lipRafId = null;
    let lipFallbackTimer = null;
    let currentMouthState = 'closed'; // 'closed' | 'half' | 'open'
    let lastMouthChangeAt = 0;
    let noiseFloor = 8;

    // --- DOM References ---
    const el = {};
    const ids = [
        'narrationAudio', 'bgmAudio',
        'toggleBgmBtn', 'nextBgmBtn', 'bgmIconSlot', 'bgmLabel',
        'pageCounterBadge', 'progressLabel', 'progressPercent', 'progressBar', 'sectionNavBar',
        'pageBadgeText', 'pageTitle', 'pageSubtitle',
        'frameLabel', 'copyLinkBtn', 'copyLinkIconSlot', 'copyLinkText', 'zoomBtn',
        'pageImageViewport', 'pageImage', 'pageImageFallback', 'missingImagePath',
        'prevPageDesktop', 'nextPageDesktop',
        'prevPageMobile', 'nextPageMobile', 'mobileIndexBtn', 'mobileCounter',
        'prevPageBottom', 'nextPageBottom', 'openIndexBottom',
        'openIndexBtn', 'indexModal', 'closeIndexBtn', 'indexSearchInput', 'indexResultCount', 'indexGrid',
        'lightboxModal', 'closeLightboxBtn', 'lightboxPrevBtn', 'lightboxNextBtn',
        'lightboxImage', 'lightboxBadge', 'lightboxTitle', 'lightboxSubtitle',
        'avatarRing', 'presenterStage', 'lipClosedImg', 'lipHalfImg', 'lipOpenImg', 'presenterImg', 'presenterSvg', 'presenterUploadInput',
        'waveformBox', 'speakingStatus',
        'seekBar', 'currentTimeLabel', 'durationLabel', 'audioSourceTag',
        'audioControlsBox', 'youtubeBox', 'youtubeIframe', 'youtubeExternalLink',
        'playBtn', 'playIconSlot', 'playBtnText', 'restartBtn',
        'autoNextToggle',
        'audioFallbackNotice', 'expectedAudioPath', 'fallbackTtsBtn',
        'transcriptPageTag', 'transcriptContent', 'transcriptEmpty'
    ];

    function cacheElements() {
        ids.forEach((id) => {
            el[id] = document.getElementById(id);
        });
    }

    // --- Helpers ---
    function pad2(n) {
        return String(n).padStart(2, '0');
    }

    function formatTime(sec) {
        if (!Number.isFinite(sec) || sec < 0) return '00:00';
        const total = Math.floor(sec);
        const m = Math.floor(total / 60);
        const s = total % 60;
        return `${pad2(m)}:${pad2(s)}`;
    }

    function stripVietnameseAccents(str) {
        return (str || '')
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/đ/g, 'd')
            .trim();
    }

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    function setIcon(slotEl, iconName, className = 'w-4 h-4') {
        if (!slotEl) return;
        slotEl.innerHTML = `<i data-lucide="${iconName}" class="${className}"></i>`;
        if (window.lucide) {
            lucide.createIcons({ nodes: [slotEl] });
        }
    }

    function getPageData(pageNumber) {
        return window.pagesData.find((p) => p.pageNumber === pageNumber) || window.pagesData[0];
    }

    function getSectionKey(pageNumber) {
        if (pageNumber === 57) return 'info-1';
        if (pageNumber === 58) return 'info-2';
        if (pageNumber === 59) return 'info-3';
        return 'book';
    }

    function updateSectionTabs(pageNumber) {
        if (!el.sectionNavBar) return;
        const activeKey = getSectionKey(pageNumber);
        el.sectionNavBar.querySelectorAll('.section-tab').forEach((tab) => {
            const isActive = tab.dataset.section === activeKey;
            tab.classList.toggle('is-active', isActive);
            tab.setAttribute('aria-current', isActive ? 'page' : 'false');
            if (isActive && tab.scrollIntoView) {
                tab.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
            }
        });
    }

    function getInitialPageFromUrl() {
        const params = new URLSearchParams(window.location.search);
        const raw = parseInt(params.get('page'), 10);
        if (!Number.isNaN(raw) && raw >= 1 && raw <= TOTAL_PAGES) {
            return raw;
        }
        const section = (params.get('section') || '').toLowerCase();
        if (section === 'info-1' || section === 'infographic-1') return 57;
        if (section === 'info-2' || section === 'infographic-2') return 58;
        if (section === 'info-3' || section === 'infographic-3') return 59;
        return 1;
    }

    function syncUrlWithPage(pageNumber) {
        try {
            const url = new URL(window.location.href);
            url.searchParams.set('page', String(pageNumber));
            window.history.replaceState({ page: pageNumber }, '', url.toString());
        } catch (_) {
            // Safe fallback for restricted file:// origins
        }
    }

    // --- Real-Time Lip-Sync Helpers (Zero-flash opaque base + instant overlay swap) ---
    function setMouthState(state, force = false) {
        if (!force && state === currentMouthState) return;
        const now = performance.now();
        // Calm minimum hold time keeps lip motion dignified and broadcast-smooth
        if (!force && now - lastMouthChangeAt < 95) return;
        currentMouthState = state;
        lastMouthChangeAt = now;

        // lipClosedImg stays permanently visible at z-index 1 (never fades out!)
        if (el.lipHalfImg) el.lipHalfImg.classList.toggle('is-active', state === 'half');
        if (el.lipOpenImg) el.lipOpenImg.classList.toggle('is-active', state === 'open');
    }

    function ensureLipAnalyser() {
        if (lipReady) {
            if (lipCtx && lipCtx.state === 'suspended') {
                lipCtx.resume().catch(() => {});
            }
            return true;
        }
        if (lipFailed) return false;
        // On file:// origins, createMediaElementSource can taint & mute audio in Chromium
        if (window.location.protocol === 'file:') {
            lipFailed = true;
            return false;
        }
        try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) {
                lipFailed = true;
                return false;
            }
            lipCtx = new AudioCtx();
            lipAnalyser = lipCtx.createAnalyser();
            lipAnalyser.fftSize = 256;
            lipAnalyser.smoothingTimeConstant = 0.42;
            lipSource = lipCtx.createMediaElementSource(el.narrationAudio);
            lipSource.connect(lipAnalyser);
            lipAnalyser.connect(lipCtx.destination);
            lipData = new Uint8Array(lipAnalyser.frequencyBinCount);
            lipReady = true;
            if (lipCtx.state === 'suspended') {
                lipCtx.resume().catch(() => {});
            }
            return true;
        } catch (_) {
            lipFailed = true;
            return false;
        }
    }

    function startFallbackLipCadence() {
        stopFallbackLipCadence();
        const sequence = ['half', 'open', 'half', 'closed', 'half', 'open', 'open', 'half', 'half', 'closed'];
        let i = 0;
        const tick = () => {
            if (isSpeakingMode === 'none' || isTtsPaused) {
                setMouthState('closed', true);
                return;
            }
            const nextState = sequence[i % sequence.length];
            i++;
            setMouthState(nextState, true);
            const delay = nextState === 'closed' ? 140 : (nextState === 'open' ? 120 : 105);
            lipFallbackTimer = setTimeout(tick, delay);
        };
        tick();
    }

    function stopFallbackLipCadence() {
        if (lipFallbackTimer) {
            clearTimeout(lipFallbackTimer);
            lipFallbackTimer = null;
        }
    }

    function startLipSyncLoop() {
        stopLipSyncLoop();
        if (isSpeakingMode === 'mp3' && ensureLipAnalyser()) {
            const loop = () => {
                if (isSpeakingMode !== 'mp3' || el.narrationAudio.paused || el.narrationAudio.ended) {
                    setMouthState('closed', true);
                    return;
                }
                lipAnalyser.getByteFrequencyData(lipData);
                // Human speech formant focus (skip ultra-low rumble and top hiss)
                let sum = 0;
                const startBin = 2;
                const endBin = Math.min(36, lipData.length);
                for (let b = startBin; b < endBin; b++) {
                    sum += lipData[b];
                }
                const avg = sum / (endBin - startBin);

                // Smoothly track ambient noise floor downward so quiet pauses close lips
                if (avg < noiseFloor) {
                    noiseFloor = noiseFloor * 0.85 + avg * 0.15;
                } else {
                    noiseFloor = Math.min(18, noiseFloor * 0.995 + avg * 0.005);
                }

                const energy = Math.max(0, avg - noiseFloor);
                if (energy < 10) {
                    setMouthState('closed');
                } else if (energy < 38) {
                    setMouthState('half');
                } else {
                    setMouthState('open');
                }

                lipRafId = requestAnimationFrame(loop);
            };
            lipRafId = requestAnimationFrame(loop);
        } else {
            startFallbackLipCadence();
        }
    }

    function stopLipSyncLoop() {
        if (lipRafId) {
            cancelAnimationFrame(lipRafId);
            lipRafId = null;
        }
        stopFallbackLipCadence();
        setMouthState('closed', true);
    }

    // --- Speaking Visual State (Waveform + Steady Gold Halo + Zero-Jump Lip-Sync) ---
    function setSpeakingVisual(active, statusText) {
        if (active) {
            el.avatarRing.classList.add('speaking-ring');
            el.waveformBox.classList.add('speaking');
            setIcon(el.playIconSlot, 'pause', 'w-4 h-4 fill-police-dark');
            el.playBtnText.textContent = 'Tạm dừng';
            startLipSyncLoop();
        } else {
            el.avatarRing.classList.remove('speaking-ring');
            el.waveformBox.classList.remove('speaking');
            setIcon(el.playIconSlot, 'play', 'w-4 h-4 fill-police-dark');
            el.playBtnText.textContent = 'Phát thuyết minh';
            stopLipSyncLoop();
        }
        if (statusText) {
            el.speakingStatus.textContent = statusText;
        }
        updateBgmDucking(active);
    }

    function updateSeekBarVisual(percent) {
        const clamped = Math.max(0, Math.min(100, percent || 0));
        el.seekBar.style.setProperty('--seek-progress', `${clamped}%`);
        if (!isSeeking) {
            el.seekBar.value = clamped;
        }
    }

    // --- Stop Everything (Audio MP3 & Browser TTS) ---
    function stopAllNarration() {
        pendingAutoPlay = false;
        if (autoNextTimer) {
            clearTimeout(autoNextTimer);
            autoNextTimer = null;
        }

        // Stop MP3
        el.narrationAudio.pause();
        try {
            el.narrationAudio.currentTime = 0;
        } catch (_) {
            // ignore before metadata loaded
        }

        // Stop TTS
        ttsAutoAdvanceGuard = false;
        isTtsSpeaking = false;
        isTtsPaused = false;
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
        }

        isSpeakingMode = 'none';
        updateSeekBarVisual(0);
        el.currentTimeLabel.textContent = '00:00';
        setSpeakingVisual(false, 'Sẵn sàng thuyết minh');
    }

    // One-time unlock listener for browsers that block unmuted autoplay before first tap
    function bindAutoplayUnlockOnce() {
        if (autoplayUnlockBound) return;
        autoplayUnlockBound = true;
        const unlock = (e) => {
            // Skip if user clicked directly on play/nav/index/bgm controls (they handle themselves)
            const t = e.target;
            if (t && t.closest && t.closest('button, input, label, a')) {
                cleanup();
                return;
            }
            cleanup();
            if (isSpeakingMode === 'none' && audioAvailable && el.narrationAudio.paused) {
                playMp3OrFallback();
            }
            if (bgmEnabled && bgmBlockedByAutoplay && !isCurrentPageYoutube()) {
                startBgmPlayback();
            }
        };
        const cleanup = () => {
            document.removeEventListener('pointerdown', unlock, true);
            document.removeEventListener('keydown', unlock, true);
            autoplayUnlockBound = false;
        };
        document.addEventListener('pointerdown', unlock, true);
        document.addEventListener('keydown', unlock, true);
    }

    function attemptAutoPlay() {
        if (!pendingAutoPlay) return;
        const audio = el.narrationAudio;
        if (!audioAvailable && audio.readyState < 1) return;

        pendingAutoPlay = false;
        stopTtsOnly();
        ensureLipAnalyser();
        isSpeakingMode = 'mp3';
        audio.playbackRate = playbackRate;
        const playPromise = audio.play();
        if (playPromise !== undefined) {
            playPromise.catch((err) => {
                if (err && err.name === 'NotAllowedError') {
                    isSpeakingMode = 'none';
                    setSpeakingVisual(false, 'Chạm màn hình hoặc nhấn Phát');
                    bindAutoplayUnlockOnce();
                } else {
                    audioAvailable = false;
                    isSpeakingMode = 'none';
                    el.seekBar.disabled = true;
                    el.audioSourceTag.textContent = 'Chưa có MP3';
                    el.audioFallbackNotice.classList.remove('hidden');
                    setSpeakingVisual(false, 'Chưa có file audio MP3');
                }
            });
        }
    }

    // --- Load Page ---
    function loadPage(pageNumber, options = {}) {
        const { autoPlay = true, updateHistory = true, fromAutoNext = false } = options;
        const target = Math.max(1, Math.min(TOTAL_PAGES, Number(pageNumber) || 1));
        const page = getPageData(target);

        currentPageNumber = target;
        if (target <= BOOK_PAGES) {
            lastBookPage = target;
        }
        stopAllNarration();
        wasAutoAdvancing = Boolean(fromAutoNext);
        if (!fromAutoNext) {
            autoSkipCount = 0;
        }

        if (updateHistory) {
            syncUrlWithPage(target);
        }
        updateSectionTabs(target);

        // Section-aware Header badges & progress bar (Sách ảnh 1..56 vs 3 Infographics 57..59)
        const padded = pad2(target);
        const isInfographic = target > BOOK_PAGES;
        if (isInfographic) {
            const infoIdx = target - BOOK_PAGES;
            const infoTotal = INFOGRAPHIC_PAGES.length;
            const pct = Math.round((infoIdx / infoTotal) * 100);
            el.pageCounterBadge.textContent = `INFOGRAPHIC ${infoIdx} / ${infoTotal}`;
            el.mobileCounter.textContent = `IF ${infoIdx}/${infoTotal}`;
            el.transcriptPageTag.textContent = `Infographic ${infoIdx} / ${infoTotal}`;
            el.frameLabel.textContent = `Infographic ${infoIdx} / ${infoTotal}`;
            el.progressLabel.textContent = `Infographic ${infoIdx}/${infoTotal}: ${page.title}`;
            el.progressPercent.textContent = `${pct}%`;
            el.progressBar.style.width = `${pct}%`;
            document.title = `Infographic ${infoIdx}/${infoTotal} — ${page.title} | Triển lãm 75 năm VP CQCSĐT`;
        } else {
            const pct = Math.round((target / BOOK_PAGES) * 100);
            el.pageCounterBadge.textContent = `TRANG ${padded} / ${BOOK_PAGES}`;
            el.mobileCounter.textContent = `${padded}/${BOOK_PAGES}`;
            el.transcriptPageTag.textContent = `Trang ${padded} / ${BOOK_PAGES}`;
            el.frameLabel.textContent = `${page.badge || `Trang ${padded}`} · ${padded} / ${BOOK_PAGES}`;
            el.progressLabel.textContent = `Sách ảnh · Trang ${padded}/${BOOK_PAGES}: ${page.title}`;
            el.progressPercent.textContent = `${pct}%`;
            el.progressBar.style.width = `${pct}%`;
            document.title = `Trang ${padded}/${BOOK_PAGES} — ${page.title} | Sách ảnh 75 năm VP CQCSĐT`;
        }

        // Page Banner Text
        el.pageBadgeText.textContent = page.badge || `Trang trưng bày số ${padded}`;
        el.pageTitle.textContent = page.title;
        el.pageSubtitle.textContent = page.subtitle;

        // Nav Buttons Disabled State
        const atStart = target <= 1;
        const atEnd = target >= TOTAL_PAGES;
        [el.prevPageDesktop, el.prevPageMobile, el.prevPageBottom, el.lightboxPrevBtn].forEach((btn) => {
            if (btn) btn.disabled = atStart;
        });
        [el.nextPageDesktop, el.nextPageMobile, el.nextPageBottom, el.lightboxNextBtn].forEach((btn) => {
            if (btn) btn.disabled = atEnd;
        });

        // Book Page Image with smooth fade transition
        el.pageImage.classList.add('is-switching');
        el.pageImageFallback.classList.add('hidden');
        el.pageImage.classList.remove('hidden');
        el.missingImagePath.textContent = page.pageImage;

        const imgLoader = new Image();
        imgLoader.onload = () => {
            if (currentPageNumber !== target) return;
            el.pageImage.src = page.pageImage;
            el.pageImage.alt = `${page.title} (Trang ${padded}/${TOTAL_PAGES})`;
            el.pageImage.classList.remove('is-switching');
            // Sync lightbox if open
            if (!el.lightboxModal.classList.contains('hidden')) {
                syncLightboxContent(page);
            }
        };
        imgLoader.onerror = () => {
            if (currentPageNumber !== target) return;
            el.pageImage.classList.add('hidden');
            el.pageImage.classList.remove('is-switching');
            el.pageImageFallback.classList.remove('hidden');
        };
        imgLoader.src = page.pageImage;

        // Transcript Panel
        renderTranscript(page);

        // Lightbox Metadata Sync
        if (!el.lightboxModal.classList.contains('hidden')) {
            syncLightboxContent(page);
        }

        // Highlight current page inside Index Modal if already built
        if (indexRendered) {
            document.querySelectorAll('.index-page-card').forEach((card) => {
                const isCurrent = Number(card.dataset.page) === target;
                card.classList.toggle('is-current', isCurrent);
            });
        }

        // Reset & Handle YouTube Video Case-Study Pages vs Audio MP3 Pages
        const hasYoutube = Boolean(page.youtubeId);
        if (el.youtubeIframe) {
            if (hasYoutube) {
                const originParam = /^https?:\/\//i.test(window.location.origin || '')
                    ? `&origin=${encodeURIComponent(window.location.origin)}`
                    : '';
                el.youtubeIframe.src = `https://www.youtube.com/embed/${encodeURIComponent(page.youtubeId)}?rel=0&playsinline=1${originParam}`;
            } else {
                el.youtubeIframe.src = '';
            }
        }
        if (el.youtubeExternalLink) {
            el.youtubeExternalLink.href = page.youtubeUrl || (hasYoutube ? `https://youtu.be/${page.youtubeId}` : '#');
        }
        if (el.youtubeBox) el.youtubeBox.classList.toggle('hidden', !hasYoutube);
        if (el.audioControlsBox) el.audioControlsBox.classList.toggle('hidden', hasYoutube);

        // Reset & Load HTML5 MP3 Audio
        audioAvailable = false;
        el.audioFallbackNotice.classList.add('hidden');
        el.expectedAudioPath.textContent = page.audioSrc;
        el.durationLabel.textContent = '00:00';
        el.currentTimeLabel.textContent = '00:00';
        el.seekBar.disabled = true;
        updateSeekBarVisual(0);

        if (hasYoutube) {
            // Stop MP3 loading on video-only case-study pages
            el.narrationAudio.removeAttribute('src');
            el.narrationAudio.load();
            el.audioSourceTag.textContent = 'Video YouTube';
            setSpeakingVisual(false, 'Xem video tư liệu vụ án');
            syncBgmForPage();
            return;
        }

        syncBgmForPage();

        el.audioSourceTag.textContent = 'Đang kiểm tra audio...';
        el.narrationAudio.src = page.audioSrc;
        el.narrationAudio.playbackRate = playbackRate;
        pendingAutoPlay = Boolean(autoPlay);
        el.narrationAudio.load();

        // Try immediate play (succeeds cleanly when called inside a click/key gesture!)
        if (autoPlay) {
            ensureLipAnalyser();
            const directPromise = el.narrationAudio.play();
            if (directPromise !== undefined) {
                directPromise
                    .then(() => {
                        pendingAutoPlay = false;
                        isSpeakingMode = 'mp3';
                    })
                    .catch((err) => {
                        if (currentPageNumber !== target) return;
                        if (err && err.name === 'NotAllowedError') {
                            pendingAutoPlay = false;
                            isSpeakingMode = 'none';
                            setSpeakingVisual(false, 'Chạm màn hình hoặc nhấn Phát');
                            bindAutoplayUnlockOnce();
                        }
                        // For AbortError/NotSupportedError while loading, keep pendingAutoPlay
                        // so loadedmetadata/canplay will retry once MP3 finishes buffering
                    });
            }
        }
    }

    function renderTranscript(page) {
        const text = (page.transcript || '').trim();
        if (!text) {
            el.transcriptContent.classList.add('hidden');
            el.transcriptEmpty.classList.remove('hidden');
            el.transcriptContent.innerHTML = '';
            return;
        }
        el.transcriptEmpty.classList.add('hidden');
        el.transcriptContent.classList.remove('hidden');
        const paragraphs = text.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
        el.transcriptContent.innerHTML = paragraphs
            .map((p) => `<p>${escapeHtml(p).replace(/\n/g, '<br>')}</p>`)
            .join('');
        el.transcriptContent.scrollTop = 0;
    }

    // --- MP3 Audio Events ---
    function bindAudioEvents() {
        const audio = el.narrationAudio;

        audio.addEventListener('loadedmetadata', () => {
            audioAvailable = true;
            autoSkipCount = 0;
            el.audioFallbackNotice.classList.add('hidden');
            el.seekBar.disabled = false;
            el.durationLabel.textContent = formatTime(audio.duration);
            el.audioSourceTag.textContent = 'Audio MP3';
            audio.playbackRate = playbackRate;
            attemptAutoPlay();
        });

        audio.addEventListener('canplay', () => {
            audioAvailable = true;
            el.audioFallbackNotice.classList.add('hidden');
            el.seekBar.disabled = false;
            el.audioSourceTag.textContent = 'Audio MP3';
            attemptAutoPlay();
        });

        audio.addEventListener('play', () => {
            if (isSpeakingMode === 'tts') return;
            isSpeakingMode = 'mp3';
            el.audioSourceTag.textContent = 'Audio MP3';
            setSpeakingVisual(true, 'Đang phát thuyết minh...');
        });

        audio.addEventListener('pause', () => {
            if (isSpeakingMode !== 'mp3') return;
            if (!audio.ended) {
                setSpeakingVisual(false, 'Đã tạm dừng');
            }
        });

        audio.addEventListener('timeupdate', () => {
            if (isSpeakingMode !== 'mp3' && audio.paused) return;
            if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;
            const pct = (audio.currentTime / audio.duration) * 100;
            updateSeekBarVisual(pct);
            el.currentTimeLabel.textContent = formatTime(audio.currentTime);
        });

        audio.addEventListener('ended', () => {
            isSpeakingMode = 'none';
            updateSeekBarVisual(100);
            el.currentTimeLabel.textContent = formatTime(audio.duration);
            setSpeakingVisual(false, 'Đã hoàn thành thuyết minh');
            handleAutoNext();
        });

        // Guard: ignore spurious error events fired when src is cleared on YouTube pages
        audio.addEventListener('error', () => {
            if (!audio.getAttribute('src') || (getPageData(currentPageNumber) && getPageData(currentPageNumber).youtubeId)) {
                return;
            }
            audioAvailable = false;
            pendingAutoPlay = false;
            el.seekBar.disabled = true;
            el.durationLabel.textContent = '00:00';
            el.audioSourceTag.textContent = 'Chưa có MP3';
            el.audioFallbackNotice.classList.remove('hidden');
            if (isSpeakingMode === 'mp3') {
                isSpeakingMode = 'none';
                setSpeakingVisual(false, 'Chưa có file audio MP3');
            }
            // If we arrived via Auto-Next and this page has no MP3, smoothly skip to next page with audio
            if (wasAutoAdvancing && autoNext && currentPageNumber < TOTAL_PAGES && autoSkipCount < TOTAL_PAGES) {
                autoSkipCount++;
                const nextPage = findNextAutoPage(currentPageNumber);
                if (nextPage) {
                    el.speakingStatus.textContent = `Bỏ qua trang chưa có audio → ${pad2(nextPage)}...`;
                    loadPage(nextPage, { autoPlay: true, fromAutoNext: true });
                } else {
                    wasAutoAdvancing = false;
                }
            }
        });

        // Seek bar interaction
        el.seekBar.addEventListener('input', () => {
            if (!audioAvailable || !Number.isFinite(audio.duration)) return;
            isSeeking = true;
            const pct = parseFloat(el.seekBar.value) || 0;
            el.seekBar.style.setProperty('--seek-progress', `${pct}%`);
            el.currentTimeLabel.textContent = formatTime((pct / 100) * audio.duration);
        });

        el.seekBar.addEventListener('change', () => {
            if (!audioAvailable || !Number.isFinite(audio.duration)) {
                isSeeking = false;
                return;
            }
            const pct = parseFloat(el.seekBar.value) || 0;
            audio.currentTime = (pct / 100) * audio.duration;
            isSeeking = false;
        });
    }

    // --- Play / Pause / Restart Logic (MP3 + TTS Fallback) ---
    function playMp3OrFallback() {
        const audio = el.narrationAudio;
        if (audioAvailable || audio.readyState >= 1) {
            stopTtsOnly();
            ensureLipAnalyser();
            isSpeakingMode = 'mp3';
            audio.playbackRate = playbackRate;
            const playPromise = audio.play();
            if (playPromise !== undefined) {
                playPromise.catch((err) => {
                    if (err && err.name === 'NotAllowedError') {
                        setSpeakingVisual(false, 'Nhấn Phát để nghe thuyết minh');
                    } else {
                        // File likely missing -> show fallback notice
                        audioAvailable = false;
                        isSpeakingMode = 'none';
                        el.seekBar.disabled = true;
                        el.audioSourceTag.textContent = 'Chưa có MP3';
                        el.audioFallbackNotice.classList.remove('hidden');
                        setSpeakingVisual(false, 'Chưa có file audio MP3');
                    }
                });
            }
        } else {
            // Try loading / playing MP3 once; if rejected show fallback notice
            el.audioFallbackNotice.classList.remove('hidden');
            el.audioSourceTag.textContent = 'Chưa có MP3';
            setSpeakingVisual(false, 'Chưa có MP3 · Dùng giọng AI dự phòng');
        }
    }

    function togglePlayPause() {
        const curPage = getPageData(currentPageNumber);
        if (curPage && curPage.youtubeId) {
            return;
        }
        if (isSpeakingMode === 'tts') {
            if ('speechSynthesis' in window && window.speechSynthesis.speaking && !isTtsPaused) {
                window.speechSynthesis.pause();
                isTtsPaused = true;
                setSpeakingVisual(false, 'Đã tạm dừng giọng AI');
                return;
            }
            if ('speechSynthesis' in window && isTtsPaused) {
                window.speechSynthesis.resume();
                isTtsPaused = false;
                setSpeakingVisual(true, 'Đang đọc bằng giọng AI...');
                return;
            }
        }

        const audio = el.narrationAudio;
        if (!audio.paused && isSpeakingMode === 'mp3') {
            audio.pause();
            return;
        }

        // If MP3 exists (or hasn't errored yet), play it
        if (audioAvailable) {
            if (audio.ended) audio.currentTime = 0;
            playMp3OrFallback();
            return;
        }

        // Otherwise fallback to browser Web Speech API if transcript is available
        const page = getPageData(currentPageNumber);
        if ((page.transcript || '').trim()) {
            startBrowserTts();
        } else {
            el.audioFallbackNotice.classList.remove('hidden');
            setSpeakingVisual(false, 'Chưa có audio & kịch bản');
        }
    }

    function restartNarration() {
        if (isSpeakingMode === 'tts' || (!audioAvailable && (getPageData(currentPageNumber).transcript || '').trim())) {
            stopAllNarration();
            startBrowserTts();
            return;
        }
        el.narrationAudio.currentTime = 0;
        updateSeekBarVisual(0);
        el.currentTimeLabel.textContent = '00:00';
        playMp3OrFallback();
    }

    // --- Web Speech API Fallback ---
    function loadVoices() {
        if (!('speechSynthesis' in window)) return;
        const voices = window.speechSynthesis.getVoices();
        selectedVoice =
            voices.find((v) => v.lang.toLowerCase().includes('vi') && /female|linh|an|hoai|google/i.test(v.name)) ||
            voices.find((v) => v.lang.toLowerCase().includes('vi')) ||
            null;
    }

    function stopTtsOnly() {
        ttsAutoAdvanceGuard = false;
        isTtsSpeaking = false;
        isTtsPaused = false;
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
        }
    }

    function startBrowserTts() {
        const page = getPageData(currentPageNumber);
        const text = (page.transcript || '').trim();
        if (!text) {
            setSpeakingVisual(false, 'Trang này chưa có kịch bản để đọc');
            return;
        }
        if (!('speechSynthesis' in window)) {
            setSpeakingVisual(false, 'Trình duyệt không hỗ trợ giọng đọc AI');
            return;
        }

        el.narrationAudio.pause();
        window.speechSynthesis.cancel();
        loadVoices();

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'vi-VN';
        utterance.rate = playbackRate;
        if (selectedVoice) utterance.voice = selectedVoice;

        isSpeakingMode = 'tts';
        isTtsSpeaking = true;
        isTtsPaused = false;
        ttsAutoAdvanceGuard = true;
        el.audioSourceTag.textContent = 'Giọng AI dự phòng';

        utterance.onstart = () => {
            if (!ttsAutoAdvanceGuard) return;
            setSpeakingVisual(true, 'Đang đọc bằng giọng AI...');
        };

        utterance.onend = () => {
            if (!ttsAutoAdvanceGuard) return;
            isSpeakingMode = 'none';
            isTtsSpeaking = false;
            isTtsPaused = false;
            setSpeakingVisual(false, 'Đã hoàn thành thuyết minh AI');
            handleAutoNext();
        };

        utterance.onerror = () => {
            if (!ttsAutoAdvanceGuard) return;
            isSpeakingMode = 'none';
            isTtsSpeaking = false;
            isTtsPaused = false;
            setSpeakingVisual(false, 'Không thể phát giọng AI');
        };

        setSpeakingVisual(true, 'Đang đọc bằng giọng AI...');
        window.speechSynthesis.speak(utterance);
    }

    // --- Auto-Next Page (stops cleanly at end of Sách ảnh & plays each Infographic standalone) ---
    function findNextAutoPage(fromPage) {
        if (fromPage >= BOOK_PAGES) return null;
        const currentAudio = getPageData(fromPage).audioSrc;
        for (let n = fromPage + 1; n <= BOOK_PAGES; n++) {
            const candidate = getPageData(n);
            if (!candidate.youtubeId && candidate.audioSrc && candidate.audioSrc !== currentAudio) {
                return n;
            }
        }
        return null;
    }

    function handleAutoNext() {
        if (!autoNext) return;
        const nextPage = findNextAutoPage(currentPageNumber);
        if (!nextPage) {
            el.speakingStatus.textContent = currentPageNumber > BOOK_PAGES
                ? 'Đã hoàn thành thuyết minh Infographic!'
                : 'Đã hoàn thành toàn bộ 56 trang Sách ảnh!';
            return;
        }
        el.speakingStatus.textContent = `Tự chuyển sang trang ${pad2(nextPage)}...`;
        const scheduledPage = currentPageNumber;
        if (autoNextTimer) clearTimeout(autoNextTimer);
        autoNextTimer = setTimeout(() => {
            autoNextTimer = null;
            if (autoNext && currentPageNumber === scheduledPage && isSpeakingMode === 'none') {
                loadPage(nextPage, { autoPlay: true, fromAutoNext: true });
            }
        }, 1200);
    }

    // --- Playback Speed ---
    function setPlaybackRate(rate) {
        playbackRate = rate;
        localStorage.setItem(STORAGE_KEY_RATE, String(rate));
        el.narrationAudio.playbackRate = rate;

        document.querySelectorAll('.rate-btn').forEach((btn) => {
            const isActive = Math.abs(parseFloat(btn.dataset.rate) - rate) < 0.01;
            btn.className = isActive
                ? 'rate-btn px-2 py-1 rounded text-xs font-semibold transition bg-gold-base text-police-dark'
                : 'rate-btn px-2 py-1 rounded text-xs font-semibold transition text-parchment-dark/80 hover:text-gold-light';
        });

        // If TTS is actively reading, restart with new speed
        if (isSpeakingMode === 'tts' && isTtsSpeaking && !isTtsPaused) {
            startBrowserTts();
        }
    }

    // --- Navigation ---
    function goPrev() {
        if (currentPageNumber > 1) {
            loadPage(currentPageNumber - 1, { autoPlay: true });
        }
    }

    function goNext() {
        if (currentPageNumber < TOTAL_PAGES) {
            loadPage(currentPageNumber + 1, { autoPlay: true });
        }
    }

    // --- Separated Exhibition Index Modal (Sách ảnh 56 trang + 3 Infographics) ---
    function buildIndexCardHtml(p, isInfographic = false) {
        const padded = pad2(p.pageNumber);
        const hasText = Boolean((p.transcript || '').trim());
        const hasVideo = Boolean(p.youtubeId);
        const infoIdx = p.pageNumber - BOOK_PAGES;
        if (isInfographic) {
            return `
                <button type="button" data-page="${p.pageNumber}" class="index-page-card text-left rounded-xl p-2.5 flex flex-col gap-2 focus:outline-none focus:ring-2 focus:ring-gold-light">
                    <div class="relative w-full aspect-[1467/2200] rounded-lg overflow-hidden bg-police-dark border border-gold-base/40">
                        <img src="${p.pageImage}" alt="${escapeHtml(p.title)}" loading="lazy" class="w-full h-full object-contain bg-police-dark" onerror="this.style.display='none'">
                        <span class="absolute top-2 left-2 px-2 py-0.5 rounded bg-gold-base text-police-dark border border-police-dark text-[10px] font-bold shadow">
                            Infographic ${infoIdx}
                        </span>
                    </div>
                    <div class="px-0.5">
                        <p class="text-[10px] uppercase tracking-wider text-gold-base font-semibold">Infographic số ${infoIdx} / 3</p>
                        <p class="font-serif text-sm font-bold text-parchment-base leading-snug mt-0.5">${escapeHtml(p.title)}</p>
                    </div>
                </button>
            `;
        }
        return `
            <button type="button" data-page="${p.pageNumber}" class="index-page-card text-left rounded-xl p-2 flex flex-col gap-2 focus:outline-none focus:ring-2 focus:ring-gold-light">
                <div class="relative w-full aspect-[2000/1414] rounded-lg overflow-hidden bg-police-dark border border-gold-base/30">
                    <img src="${p.pageImage}" alt="${escapeHtml(p.title)}" loading="lazy" class="w-full h-full object-cover" onerror="this.style.display='none'">
                    <span class="absolute top-1.5 left-1.5 px-2 py-0.5 rounded bg-crimson-base/95 border border-gold-light/70 text-[10px] font-bold text-gold-light shadow">
                        ${padded}
                    </span>
                    ${hasVideo
                        ? '<span class="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded bg-red-600/95 border border-white/60 text-[9px] font-bold text-white shadow" title="Có video tư liệu YouTube">VIDEO</span>'
                        : (hasText ? '<span class="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-gold-light border border-police-dark shadow" title="Đã có kịch bản thuyết minh"></span>' : '')}
                </div>
                <div class="px-0.5">
                    <p class="text-[10px] uppercase tracking-wider text-gold-base font-semibold truncate">${escapeHtml(p.badge || `Trang ${padded}`)}</p>
                    <p class="font-serif text-xs sm:text-[13px] font-bold text-parchment-base leading-snug line-clamp-2 mt-0.5">${escapeHtml(p.title)}</p>
                </div>
            </button>
        `;
    }

    function buildIndexGrid() {
        if (indexRendered) return;
        const bookPages = window.pagesData.filter((p) => p.pageNumber <= BOOK_PAGES);
        const infoPages = window.pagesData.filter((p) => p.pageNumber > BOOK_PAGES);

        el.indexGrid.innerHTML = `
            <section id="indexSectionInfo" class="index-section-group">
                <h4 class="index-section-heading text-base sm:text-lg">
                    <span class="px-2 py-0.5 rounded bg-gold-base text-police-dark text-[10px] font-sans font-bold uppercase tracking-wider">3 mục</span>
                    <span>Infographic trưng bày</span>
                </h4>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                    ${infoPages.map((p) => buildIndexCardHtml(p, true)).join('')}
                </div>
            </section>
            <section id="indexSectionBook" class="index-section-group">
                <h4 class="index-section-heading text-base sm:text-lg">
                    <span class="px-2 py-0.5 rounded bg-crimson-base text-gold-light border border-gold-base/40 text-[10px] font-sans font-bold uppercase tracking-wider">56 trang</span>
                    <span>Sách ảnh lịch sử (75 năm Ngày truyền thống)</span>
                </h4>
                <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                    ${bookPages.map((p) => buildIndexCardHtml(p, false)).join('')}
                </div>
            </section>
        `;

        el.indexGrid.querySelectorAll('.index-page-card').forEach((btn) => {
            btn.addEventListener('click', () => {
                const pageNum = Number(btn.dataset.page);
                closeIndexModal();
                loadPage(pageNum, { autoPlay: true });
            });
        });

        indexRendered = true;
    }

    function openIndexModal() {
        buildIndexGrid();
        document.querySelectorAll('.index-page-card').forEach((card) => {
            card.classList.toggle('is-current', Number(card.dataset.page) === currentPageNumber);
        });
        el.indexModal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        el.indexSearchInput.value = '';
        filterIndexGrid('');

        setTimeout(() => {
            const currentCard = el.indexGrid.querySelector('.index-page-card.is-current');
            if (currentCard) {
                currentCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }, 80);
    }

    function closeIndexModal() {
        el.indexModal.classList.add('hidden');
        document.body.style.overflow = '';
    }

    function filterIndexGrid(query) {
        const q = stripVietnameseAccents(query);
        let visibleCount = 0;

        el.indexGrid.querySelectorAll('.index-page-card').forEach((card) => {
            const pageNum = Number(card.dataset.page);
            const p = getPageData(pageNum);
            const haystack = stripVietnameseAccents(`${pageNum} ${pad2(pageNum)} ${p.badge || ''} ${p.title} ${p.subtitle}`);
            const match = !q || haystack.includes(q);
            card.classList.toggle('hidden', !match);
            if (match) visibleCount++;
        });

        el.indexGrid.querySelectorAll('.index-section-group').forEach((sec) => {
            const visibleInSection = sec.querySelectorAll('.index-page-card:not(.hidden)').length;
            sec.classList.toggle('hidden', visibleInSection === 0);
        });

        el.indexResultCount.textContent = `Hiển thị ${visibleCount} / ${TOTAL_PAGES} mục (56 trang sách ảnh + 3 infographic)`;
    }

    // --- Lightbox ---
    function syncLightboxContent(page) {
        const padded = pad2(page.pageNumber);
        const isInfographic = page.pageNumber > BOOK_PAGES;
        el.lightboxImage.src = page.pageImage;
        el.lightboxImage.alt = isInfographic
            ? `${page.title} (Infographic ${page.pageNumber - BOOK_PAGES}/3)`
            : `${page.title} (Trang ${padded}/${BOOK_PAGES})`;
        el.lightboxBadge.textContent = isInfographic
            ? `Infographic ${page.pageNumber - BOOK_PAGES} / 3 · ${page.badge}`
            : `${page.badge || `Trang ${padded}`} · ${padded} / ${BOOK_PAGES}`;
        el.lightboxTitle.textContent = page.title;
        el.lightboxSubtitle.textContent = page.subtitle;
    }

    function openLightbox() {
        if (el.pageImage.classList.contains('hidden')) return;
        const page = getPageData(currentPageNumber);
        syncLightboxContent(page);
        el.lightboxModal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        el.lightboxModal.classList.add('hidden');
        document.body.style.overflow = '';
    }

    // --- Copy Deep-Link URL for QR Generation ---
    function copyCurrentQrLink() {
        const url = new URL(window.location.href);
        url.searchParams.set('page', String(currentPageNumber));
        const link = url.toString();

        const showCopied = () => {
            setIcon(el.copyLinkIconSlot, 'check', 'w-3.5 h-3.5 text-gold-light');
            el.copyLinkText.textContent = 'Đã chép';
            setTimeout(() => {
                setIcon(el.copyLinkIconSlot, 'qr-code', 'w-3.5 h-3.5');
                el.copyLinkText.textContent = 'Link QR';
            }, 1800);
        };

        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(link).then(showCopied).catch(() => {
                window.prompt('Sao chép liên kết trang này để tạo mã QR:', link);
            });
        } else {
            window.prompt('Sao chép liên kết trang này để tạo mã QR:', link);
        }
    }

    // --- Presenter Portrait Upload ---
    function handlePresenterUpload(event) {
        const file = event.target.files && event.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (e) => {
            el.presenterImg.src = e.target.result;
            el.presenterImg.classList.remove('hidden');
            el.presenterSvg.classList.add('hidden');
        };
        reader.readAsDataURL(file);
    }

    // --- Museum Background Music Playlist (HTML5 <audio> + smart ducking) ---
    function isCurrentPageYoutube() {
        const p = getPageData(currentPageNumber);
        return Boolean(p && p.youtubeId);
    }

    function fadeBgmVolume(targetVol) {
        const bgm = el.bgmAudio;
        if (!bgm) return;
        if (bgmFadeTimer) {
            clearInterval(bgmFadeTimer);
            bgmFadeTimer = null;
        }
        const target = Math.max(0, Math.min(1, targetVol));
        const start = bgm.volume;
        if (Math.abs(target - start) < 0.005) {
            bgm.volume = target;
            return;
        }
        const steps = 10;
        let step = 0;
        bgmFadeTimer = setInterval(() => {
            step++;
            const ratio = step / steps;
            bgm.volume = Math.max(0, Math.min(1, start + (target - start) * ratio));
            if (step >= steps) {
                clearInterval(bgmFadeTimer);
                bgmFadeTimer = null;
            }
        }, 35);
    }

    function updateBgmDucking(isNarrationActive) {
        if (!el.bgmAudio || !bgmEnabled || isCurrentPageYoutube()) return;
        fadeBgmVolume(isNarrationActive ? BGM_VOL_DUCK : BGM_VOL_IDLE);
    }

    function updateBgmUi(pausedForVideo = false) {
        if (!el.bgmIconSlot || !el.bgmLabel || !el.toggleBgmBtn) return;
        const track = BGM_TRACKS[bgmTrackIndex];
        if (!bgmEnabled) {
            setIcon(el.bgmIconSlot, 'volume-x', 'w-3.5 h-3.5');
            el.bgmLabel.textContent = 'Nhạc nền: Tắt';
            el.toggleBgmBtn.title = 'Bật nhạc nền bảo tàng';
            if (el.nextBgmBtn) el.nextBgmBtn.classList.add('hidden');
            if (el.nextBgmBtn) el.nextBgmBtn.classList.remove('flex');
        } else if (pausedForVideo) {
            setIcon(el.bgmIconSlot, 'volume-1', 'w-3.5 h-3.5');
            el.bgmLabel.textContent = 'Nhạc: Tạm ngắt';
            el.toggleBgmBtn.title = 'Tạm ngắt nhạc nền khi xem video tư liệu (nhấn để tắt hẳn)';
            if (el.nextBgmBtn) el.nextBgmBtn.classList.add('hidden');
            if (el.nextBgmBtn) el.nextBgmBtn.classList.remove('flex');
        } else {
            setIcon(el.bgmIconSlot, 'volume-2', 'w-3.5 h-3.5');
            el.bgmLabel.textContent = track.shortLabel;
            el.toggleBgmBtn.title = `${track.title} — Nhấn để tắt`;
            if (el.nextBgmBtn) {
                el.nextBgmBtn.classList.remove('hidden');
                el.nextBgmBtn.classList.add('flex');
                const nextTrack = BGM_TRACKS[(bgmTrackIndex + 1) % BGM_TRACKS.length];
                el.nextBgmBtn.title = `Chuyển sang: ${nextTrack.title}`;
            }
        }
    }

    function loadBgmTrack(index, autoPlay = false) {
        const bgm = el.bgmAudio;
        if (!bgm) return;
        bgmTrackIndex = ((index % BGM_TRACKS.length) + BGM_TRACKS.length) % BGM_TRACKS.length;
        localStorage.setItem(STORAGE_KEY_BGM_TRACK, String(bgmTrackIndex));
        const track = BGM_TRACKS[bgmTrackIndex];
        bgm.src = track.src;
        bgm.volume = isSpeakingMode !== 'none' ? BGM_VOL_DUCK : BGM_VOL_IDLE;
        updateBgmUi(isCurrentPageYoutube());
        if (autoPlay && bgmEnabled && !isCurrentPageYoutube()) {
            startBgmPlayback();
        }
    }

    function startBgmPlayback() {
        if (window.__SITE_LOCKED__) return;
        const bgm = el.bgmAudio;
        if (!bgm || !bgmEnabled || isCurrentPageYoutube()) return;
        const track = BGM_TRACKS[bgmTrackIndex];
        if (!bgm.getAttribute('src')) {
            bgm.src = track.src;
        }
        bgm.volume = isSpeakingMode !== 'none' ? BGM_VOL_DUCK : BGM_VOL_IDLE;
        const p = bgm.play();
        if (p !== undefined) {
            p.then(() => {
                bgmBlockedByAutoplay = false;
                bgmErrorCount = 0;
                updateBgmUi(false);
            }).catch((err) => {
                if (err && err.name === 'NotAllowedError') {
                    bgmBlockedByAutoplay = true;
                    updateBgmUi(false);
                    bindAutoplayUnlockOnce();
                }
            });
        }
    }

    function syncBgmForPage() {
        const bgm = el.bgmAudio;
        if (!bgm) return;
        if (!bgmEnabled) {
            bgm.pause();
            updateBgmUi(false);
            return;
        }
        if (isCurrentPageYoutube()) {
            bgm.pause();
            updateBgmUi(true);
            return;
        }
        updateBgmUi(false);
        startBgmPlayback();
    }

    function toggleAmbientMusic() {
        bgmEnabled = !bgmEnabled;
        localStorage.setItem(STORAGE_KEY_BGM, String(bgmEnabled));
        if (bgmEnabled) {
            if (isCurrentPageYoutube()) {
                updateBgmUi(true);
            } else {
                startBgmPlayback();
            }
        } else {
            bgmBlockedByAutoplay = false;
            if (el.bgmAudio) el.bgmAudio.pause();
            updateBgmUi(false);
        }
    }

    function nextBgmTrack() {
        bgmErrorCount = 0;
        loadBgmTrack(bgmTrackIndex + 1, bgmEnabled && !isCurrentPageYoutube());
    }

    function bindBgmEvents() {
        const bgm = el.bgmAudio;
        if (!bgm) return;
        bgm.addEventListener('ended', () => {
            if (!bgmEnabled || isCurrentPageYoutube()) return;
            loadBgmTrack(bgmTrackIndex + 1, true);
        });
        bgm.addEventListener('error', () => {
            if (!bgmEnabled || bgmErrorCount >= BGM_TRACKS.length) return;
            bgmErrorCount++;
            loadBgmTrack(bgmTrackIndex + 1, !isCurrentPageYoutube());
        });
    }

    // --- Event Listeners ---
    function bindEvents() {
        // Section Switcher Tabs (Sách ảnh + 3 Infographics)
        if (el.sectionNavBar) {
            el.sectionNavBar.querySelectorAll('.section-tab').forEach((tab) => {
                tab.addEventListener('click', () => {
                    const section = tab.dataset.section;
                    const targetPage = section === 'book'
                        ? lastBookPage
                        : Number(tab.dataset.targetPage);
                    if (targetPage && targetPage !== currentPageNumber) {
                        loadPage(targetPage, { autoPlay: true });
                    }
                });
            });
        }

        // Navigation buttons
        [el.prevPageDesktop, el.prevPageMobile, el.prevPageBottom, el.lightboxPrevBtn].forEach((btn) => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                goPrev();
            });
        });
        [el.nextPageDesktop, el.nextPageMobile, el.nextPageBottom, el.lightboxNextBtn].forEach((btn) => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                goNext();
            });
        });

        // Index Modal
        [el.openIndexBtn, el.mobileIndexBtn, el.openIndexBottom].forEach((btn) => {
            btn.addEventListener('click', openIndexModal);
        });
        el.closeIndexBtn.addEventListener('click', closeIndexModal);
        el.indexModal.addEventListener('click', (e) => {
            if (e.target === el.indexModal) closeIndexModal();
        });
        el.indexSearchInput.addEventListener('input', (e) => filterIndexGrid(e.target.value));

        // Lightbox
        el.pageImageViewport.addEventListener('click', openLightbox);
        el.zoomBtn.addEventListener('click', openLightbox);
        el.closeLightboxBtn.addEventListener('click', closeLightbox);
        el.lightboxModal.addEventListener('click', (e) => {
            if (e.target === el.lightboxModal) closeLightbox();
        });

        // Copy QR link
        el.copyLinkBtn.addEventListener('click', copyCurrentQrLink);

        // Audio controls
        el.playBtn.addEventListener('click', togglePlayPause);
        el.restartBtn.addEventListener('click', restartNarration);
        el.fallbackTtsBtn.addEventListener('click', startBrowserTts);

        document.querySelectorAll('.rate-btn').forEach((btn) => {
            btn.addEventListener('click', () => setPlaybackRate(parseFloat(btn.dataset.rate)));
        });

        el.autoNextToggle.checked = autoNext;
        el.autoNextToggle.addEventListener('change', (e) => {
            autoNext = Boolean(e.target.checked);
            localStorage.setItem(STORAGE_KEY_AUTO_NEXT, String(autoNext));
        });

        // Presenter upload
        el.presenterUploadInput.addEventListener('change', handlePresenterUpload);

        // BGM toggle & next track
        el.toggleBgmBtn.addEventListener('click', toggleAmbientMusic);
        if (el.nextBgmBtn) {
            el.nextBgmBtn.addEventListener('click', nextBgmTrack);
        }

        // Keyboard shortcuts
        window.addEventListener('keydown', (e) => {
            const tag = (e.target && e.target.tagName) || '';
            const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || e.target.isContentEditable;

            if (e.key === 'Escape') {
                if (!el.lightboxModal.classList.contains('hidden')) closeLightbox();
                else if (!el.indexModal.classList.contains('hidden')) closeIndexModal();
                return;
            }

            if (isTyping) return;

            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                goPrev();
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                goNext();
            } else if (e.key === ' ' && el.indexModal.classList.contains('hidden') && el.lightboxModal.classList.contains('hidden')) {
                e.preventDefault();
                togglePlayPause();
            }
        });

        // Mobile touch swipe left/right on page image
        el.pageImageViewport.addEventListener('touchstart', (e) => {
            if (e.touches.length !== 1) return;
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
        }, { passive: true });

        el.pageImageViewport.addEventListener('touchend', (e) => {
            if (touchStartX === null || touchStartY === null) return;
            const endX = e.changedTouches[0].clientX;
            const endY = e.changedTouches[0].clientY;
            const dx = endX - touchStartX;
            const dy = endY - touchStartY;
            touchStartX = null;
            touchStartY = null;

            if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) {
                if (dx < 0) goNext();
                else goPrev();
            }
        }, { passive: true });

        // Voices list update
        if ('speechSynthesis' in window && window.speechSynthesis.onvoiceschanged !== undefined) {
            window.speechSynthesis.onvoiceschanged = loadVoices;
        }
    }

    // --- Initialize App ---
    document.addEventListener('DOMContentLoaded', () => {
        cacheElements();
        if (window.lucide) {
            lucide.createIcons();
        }
        loadVoices();
        bindAudioEvents();
        bindBgmEvents();
        bindEvents();
        setPlaybackRate(playbackRate);
        loadBgmTrack(bgmTrackIndex, false);

        const initialPage = getInitialPageFromUrl();
        loadPage(initialPage, { autoPlay: true, updateHistory: true });
    });
})();
