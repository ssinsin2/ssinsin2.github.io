// =============================================
// HARU WORKS — Premium Watch Face Studio
// Core Interactive Scripts
// =============================================

// ---- Watchface Dataset ----
const watchfacesData = {
  "stay-in-tune": {
    name: "Stay in Tune",
    style: "Digital · Floral",
    category: "nature",
    description: "시간의 흐름에 따라 피어나는 부드러운 꽃잎 디자인. 매시간 새로운 분위기를 선사합니다. 걸음수 목표 달성에 따라 꽃 봉오리가 개화하는 스마트 컴플리케이션 기능이 탑재되어 있습니다.",
    price: "Coming Soon",
    rating: "★ Coming Soon",
    type: "digital",
    image: "images/flower_collection.jpg",
    downloadUrl: "https://galaxy.store/stayintune"
  },
  "pearl-butterfly": {
    name: "Pearl Butterfly",
    style: "Analog · Luxury",
    category: "luxury",
    description: "자개 무늬 나비와 로즈골드 메탈 프레임의 고급스러운 조화. 자이로 센서를 통해 빛 반사에 따라 오팔 펄 광택이 은은하게 변하는 럭셔리 워치페이스입니다.",
    price: "Coming Soon",
    rating: "★ Coming Soon",
    type: "analog",
    image: "images/pearl_butterfly.jpg",
    downloadUrl: "https://galaxy.store/pearlbutterfly"
  },
  "carbon-racer": {
    name: "Carbon Racer",
    style: "Hybrid · Sport",
    category: "sport",
    description: "카본 파이버 텍스처와 비비드한 네온 포인트 컬러의 스포티한 크로노그래프 다이얼. 심박수 및 활동 분석에 최적화된 게이지 레이아웃을 제공합니다.",
    price: "Coming Soon",
    rating: "★ Coming Soon",
    type: "analog",
    image: "images/carbon_racer.jpg",
    downloadUrl: "https://galaxy.store/carbonracer"
  },
  "bunny-night": {
    name: "HARU Bunny Night",
    style: "Digital · Cute",
    category: "cute",
    description: "밤하늘 아래 별빛이 쏟아지는 꿈속을 춤추는 하루 토끼 테마. 시계 화면을 탭할 때마다 토끼가 잠을 자거나, 춤을 추는 등 총 5가지의 다양하고 귀여운 모션을 제공합니다.",
    price: "Coming Soon",
    rating: "★ Coming Soon",
    type: "digital",
    image: "images/haru_bunny_dark.png",
    downloadUrl: "https://galaxy.store/harubunnynight"
  },
  "bunny-day": {
    name: "HARU Bunny Day",
    style: "Digital · Cute",
    category: "cute",
    description: "포근한 낮 하늘을 배경으로 뛰어노는 사랑스러운 하루 토끼 컬렉션. 은은한 오렌지 파스텔 무드와 아기자기한 서체로 매일 매일을 따뜻하고 포근하게 연출합니다.",
     price: "Coming Soon",
    rating: "★ Coming Soon",
    type: "digital",
    image: "images/haru_bunny_light.png",
    downloadUrl: "https://galaxy.store/harubunnyday"
  },
  "grand-complication": {
    name: "Grand Complication",
    style: "Analog · Luxury",
    category: "luxury",
    description: "오트 오를로제리 감성을 정교하게 축소한 아날로그 크로노그래프. 실제 월령 주기에 맞추어 정밀하게 회전하는 문페이즈 디스크와 트루비옹 서브 다이얼을 포함합니다.",
    price: "Coming Soon",
    rating: "★ Coming Soon",
    type: "analog",
    image: "images/luxury_skeleton.jpg",
    downloadUrl: "https://galaxy.store/grandcomplication"
  },
  "zen-garden": {
    name: "Zen Garden",
    style: "Digital · Nature",
    category: "nature",
    description: "차분한 모래 정원과 잔잔히 흩어지는 물결 그래픽으로 명상적인 고요함을 전달하는 미니멀리즘 페이스. 실시간 심박수 파동과 어우러져 시각적 쉼을 제공합니다.",
    price: "Coming Soon",
    rating: "★ Coming Soon",
    type: "digital",
    image: "images/zen_garden.jpg",
    downloadUrl: "https://galaxy.store/zengarden"
  },
  "cherry-blossom": {
    name: "Cherry Blossom",
    style: "Digital · Floral",
    category: "nature",
    description: "바람에 흩날리는 화사한 벚꽃 잎 레이어가 돋보이는 서정적 디지털 디자인. 매 10분마다 벚꽃 잎이 흐르는 애니메이션이 부드럽게 연출됩니다.",
    price: "Coming Soon",
    rating: "★ Coming Soon",
    type: "digital",
    image: "images/cherry_blossom.jpg",
    downloadUrl: "https://galaxy.store/cherryblossom"
  },
  "moonphase-roman": {
    name: "Moonphase Roman",
    style: "Analog · Classic",
    category: "classic",
    description: "클래식 로마자 인덱스와 우아한 골드 디테일이 빛나는 문페이즈 다이얼. 비즈니스 룩과 격식 있는 룩에 최적의 품격을 선사하는 정밀 프레임 워치페이스.",
    price: "Coming Soon",
    rating: "★ Coming Soon",
    type: "analog",
    image: "images/classic_roman.png",
    downloadUrl: "https://galaxy.store/moonphaseroman"
  },
  "pixel-adventure": {
    name: "Pixel Adventure",
    style: "Digital · Retro",
    category: "cute",
    description: "8비트 도트 게임 그래픽으로 묘사된 미니멀 레트로 디자인. 사용자의 실시간 걸음 수가 쌓일수록 용사가 몬스터를 물리치고 맵을 전진하는 재미 요소를 가득 담았습니다.",
    price: "Coming Soon",
    rating: "★ Coming Soon",
    type: "digital",
    image: "images/pixel_adventure.png",
    downloadUrl: "https://galaxy.store/pixeladventure"
  },
  "gold-chrono": {
    name: "Gold Chrono",
    style: "Analog · Sport",
    category: "sport",
    description: "24K 브러시드 골드 가공 테두리와 강력한 오일 크로노 카운터를 융합한 스포티 아날로그 다이얼. 심박수 게이지와 배터리 잔량을 입체적인 크로노 눈금으로 배치했습니다.",
    price: "Coming Soon",
    rating: "★ Coming Soon",
    type: "analog",
    image: "images/gold_chrono.png",
    downloadUrl: "https://galaxy.store/goldchrono"
  },
  "crystal-sport": {
    name: "Crystal Sport",
    style: "Digital · Sport",
    category: "sport",
    description: "입체적인 크리스탈 레이어 눈금과 강렬한 네온 그린 컬러 매치로 액티브한 운동 및 레이싱 환경에 강인한 포인트를 찍어주는 익스트림 인포 디지털 페이스.",
    price: "Coming Soon",
    rating: "★ Coming Soon",
    type: "digital",
    image: "images/crystal_sport.jpg",
    downloadUrl: "https://galaxy.store/crystalsport"
  },
  "cosmos-info": {
    name: "Cosmos Info",
    style: "Digital · Info",
    category: "sport",
    description: "신비로운 성운과 공전 궤도를 연상시키는 입체 서브 원형 패널. 다기능 컴플리케이션 배치를 통해 날씨 정보, 소모 칼로리, 배터리, 고도계를 복합 제공합니다.",
     price: "Coming Soon",
    rating: "★ Coming Soon",
    type: "digital",
    image: "images/cosmos_info.png",
    downloadUrl: "https://galaxy.store/cosmosinfo"
  },
  "film-reel": {
    name: "Film Reel",
    style: "Digital · Minimal",
    category: "classic",
    description: "영사기 속 빈티지 필름 릴이 시계 방향으로 회전하며 프레임 내부에 숫자를 띄워 시를 표시하는 미니멀리즘 디지털 아트페이스. 인더스트리얼 감성을 담아냈습니다.",
    price: "Coming Soon",
    rating: "★ Coming Soon",
    type: "digital",
    image: "images/film_reel.png",
    downloadUrl: "https://galaxy.store/filmreel"
  }
};

// ---- Strap Color Swatches Catalog ----
const strapColors = {
  sport: [
    { name: "Charcoal Dark", value: "#2d3436" },
    { name: "Sage Green", value: "#2f3640" },
    { name: "Sunset Orange", value: "#e67e22" },
    { name: "Lavender Glow", value: "#9b59b6" }
  ],
  leather: [
    { name: "Tan Oak", value: "#8c5523" },
    { name: "Midnight Black", value: "#1e272e" },
    { name: "Navy Blue", value: "#2c3e50" },
    { name: "Stone Gray", value: "#7f8c8d" }
  ],
  metal: [
    { name: "Sterling Silver", value: "#dfe6e9" },
    { name: "Graphite Steel", value: "#555" },
    { name: "Rose Gold Link", value: "#e8a7a1" }
  ]
};

document.addEventListener('DOMContentLoaded', () => {

  // =============================================
  // 1. Navigation & General UI
  // =============================================
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 60);
    });
  }

  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a:not(.nav-cta)').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === 'index.html' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  window.toggleMenu = () => {
    document.getElementById('navLinks')?.classList.toggle('active');
  };
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      document.getElementById('navLinks')?.classList.remove('active');
    });
  });

  // Smooth Scroll
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
      }
    });
  });

  // Scroll Reveal
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('active');
          observer.unobserve(e.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => observer.observe(el));
  }

  // =============================================
  // 2. Real-Time Sweeping Clock Hands (Analog UI)
  // =============================================
  const updateClockHands = (hourEl, minEl, secEl, isAOD) => {
    if (!hourEl || !minEl) return;
    const now = new Date();
    const ms = now.getMilliseconds();
    const sec = now.getSeconds();
    const min = now.getMinutes();
    const hr = now.getHours();

    // Smooth sweeping second hand
    const secDeg = ((sec * 1000 + ms) / 60000) * 360;
    const minDeg = ((min * 60 + sec) / 3600) * 360;
    const hrDeg = (((hr % 12) * 3600 + min * 60 + sec) / 43200) * 360;

    if (secEl) {
      if (isAOD) {
        secEl.style.display = 'none';
      } else {
        secEl.style.display = 'block';
        secEl.style.transform = `rotate(${secDeg}deg)`;
      }
    }
    hourEl.style.transform = `rotate(${hrDeg}deg)`;
    minEl.style.transform = `rotate(${minDeg}deg)`;
  };

  // Start Showcase Ticker
  const scHour = document.getElementById('showcaseHourHand');
  const scMin = document.getElementById('showcaseMinuteHand');
  const scSec = document.getElementById('showcaseSecondHand');
  const aodToggle = document.getElementById('aodToggle');

  setInterval(() => {
    const isAod = aodToggle ? aodToggle.checked : false;
    updateClockHands(scHour, scMin, scSec, isAod);
  }, 50); // High frequency for smooth sweeping

  // Start Modal Ticker
  const mdHour = document.getElementById('modalHourHand');
  const mdMin = document.getElementById('modalMinuteHand');
  const mdSec = document.getElementById('modalSecondHand');
  const mdAodToggle = document.getElementById('modalAodToggle');

  setInterval(() => {
    const isAod = mdAodToggle ? mdAodToggle.checked : false;
    updateClockHands(mdHour, mdMin, mdSec, isAod);
  }, 50);

  // =============================================
  // 3. Showcase Configurator (Hero Section)
  // =============================================
  const showcaseFaceImg = document.getElementById('showcaseFaceImg');
  const showcaseHands = document.getElementById('showcaseHands');
  const showcaseFaceName = document.getElementById('showcaseFaceName');
  const showcaseFaceStyle = document.getElementById('showcaseFaceStyle');
  const showcaseFaceRating = document.getElementById('showcaseFaceRating');
  const showcaseDownloadLink = document.getElementById('showcaseDownloadLink');

  const showcaseStrapTop = document.getElementById('showcaseStrapTop');
  const showcaseStrapBottom = document.getElementById('showcaseStrapBottom');
  const showcaseWatchBody = document.getElementById('showcaseWatchBody');
  const showcaseWatchScreen = document.getElementById('showcaseWatchScreen');

  const strapTypeSelect = document.getElementById('strapTypeSelect');
  const strapColorSwatches = document.getElementById('strapColorSwatches');

  // Change Watchface
  const selectWatchface = (id) => {
    const data = watchfacesData[id];
    if (!data || !showcaseFaceImg) return;

    // Smooth transition fade-out
    showcaseFaceImg.classList.add('fade-out');

    setTimeout(() => {
      showcaseFaceImg.src = data.image;
      showcaseFaceImg.alt = data.name;

      if (showcaseFaceName) showcaseFaceName.textContent = data.name;
      if (showcaseFaceStyle) showcaseFaceStyle.textContent = data.style;
      if (showcaseFaceRating) showcaseFaceRating.textContent = data.rating;
      if (showcaseDownloadLink) showcaseDownloadLink.href = data.downloadUrl;

      // Analog vs Digital hands display
      if (showcaseHands) {
        showcaseHands.style.display = data.type === 'analog' ? 'block' : 'none';
      }

      showcaseFaceImg.classList.remove('fade-out');
    }, 250);
  };

  // Populate Strap Colors Swatches
  const populateStrapColors = (type, strapTopEl, strapBottomEl, swatchesContainer) => {
    if (!swatchesContainer) return;
    swatchesContainer.innerHTML = '';
    const colors = strapColors[type] || [];

    colors.forEach((c, idx) => {
      const btn = document.createElement('button');
      btn.className = `strap-color-btn ${idx === 0 ? 'active' : ''}`;
      btn.style.backgroundColor = c.value;
      btn.title = c.name;

      if (idx === 0 && strapTopEl && strapBottomEl) {
        strapTopEl.style.backgroundColor = c.value;
        strapBottomEl.style.backgroundColor = c.value;
      }

      btn.addEventListener('click', () => {
        swatchesContainer.querySelectorAll('.strap-color-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        if (strapTopEl && strapBottomEl) {
          strapTopEl.style.backgroundColor = c.value;
          strapBottomEl.style.backgroundColor = c.value;
        }
      });

      swatchesContainer.appendChild(btn);
    });
  };

  // 3a. Watchface Button Click listeners
  document.querySelectorAll('#faceMiniGrid .face-select-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#faceMiniGrid .face-select-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const faceId = btn.dataset.face;
      selectWatchface(faceId);
    });
  });

  // 3b. Case Color Swatches
  document.querySelectorAll('#caseColorSwatches .swatch-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#caseColorSwatches .swatch-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const caseColor = btn.dataset.case;

      if (showcaseWatchBody) {
        showcaseWatchBody.className = `watch-body case-${caseColor}`;
      }
    });
  });

  // 3c. Strap Type Dropdown
  if (strapTypeSelect) {
    strapTypeSelect.addEventListener('change', (e) => {
      const type = e.target.value;
      if (showcaseStrapTop && showcaseStrapBottom) {
        showcaseStrapTop.className = `watch-strap watch-strap--top strap-${type}`;
        showcaseStrapBottom.className = `watch-strap watch-strap--bottom strap-${type}`;
      }
      populateStrapColors(type, showcaseStrapTop, showcaseStrapBottom, strapColorSwatches);
    });

    // Initial load
    populateStrapColors('sport', showcaseStrapTop, showcaseStrapBottom, strapColorSwatches);
  }

  // 3d. Always-on-Display (AOD) Toggle
  if (aodToggle && showcaseWatchScreen) {
    aodToggle.addEventListener('change', (e) => {
      showcaseWatchScreen.classList.toggle('aod-active', e.target.checked);
    });
  }

  // =============================================
  // 4. Interactive Details Modal (Card Click)
  // =============================================
  const detailsModal = document.getElementById('detailsModal');
  const modalFaceImg = document.getElementById('modalFaceImg');
  const modalHands = document.getElementById('modalHands');
  const modalTag = document.getElementById('modalTag');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalMetaCat = document.getElementById('modalMetaCat');
  const modalMetaRating = document.getElementById('modalMetaRating');
  const modalMetaPrice = document.getElementById('modalMetaPrice');
  const modalDownloadLink = document.getElementById('modalDownloadLink');

  const modalStrapTop = document.getElementById('modalStrapTop');
  const modalStrapBottom = document.getElementById('modalStrapBottom');
  const modalWatchBody = document.getElementById('modalWatchBody');
  const modalWatchScreen = document.getElementById('modalWatchScreen');

  window.openModal = (faceKey) => {
    const data = watchfacesData[faceKey];
    if (!data || !detailsModal) return;

    // Populate Modal Content
    if (modalFaceImg) {
      modalFaceImg.src = data.image;
      modalFaceImg.alt = data.name;
    }
    if (modalTag) modalTag.textContent = data.style;
    if (modalTitle) modalTitle.textContent = data.name;
    if (modalDesc) modalDesc.textContent = data.description;
    if (modalMetaCat) modalMetaCat.textContent = data.category.charAt(0).toUpperCase() + data.category.slice(1);
    if (modalMetaRating) modalMetaRating.textContent = data.rating;
    if (modalMetaPrice) modalMetaPrice.textContent = data.price;
    if (modalDownloadLink) modalDownloadLink.href = data.downloadUrl;

    if (modalHands) {
      modalHands.style.display = data.type === 'analog' ? 'block' : 'none';
    }

    // Reset customization inside modal
    if (modalWatchBody) modalWatchBody.className = "watch-body case-black";
    if (modalStrapTop) modalStrapTop.className = "watch-strap watch-strap--top strap-sport";
    if (modalStrapBottom) modalStrapBottom.className = "watch-strap watch-strap--bottom strap-sport";
    if (modalWatchScreen) modalWatchScreen.classList.remove('aod-active');
    if (mdAodToggle) mdAodToggle.checked = false;

    // Show Modal
    detailsModal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Lock background scroll
  };

  window.closeModal = () => {
    if (detailsModal) {
      detailsModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  };

  // Close modal when clicking outside card
  if (detailsModal) {
    detailsModal.addEventListener('click', (e) => {
      if (e.target === detailsModal) closeModal();
    });
  }

  // Bind clicks to all watchface cards across the site
  const bindCardClicks = () => {
    // 1. Featured cards
    document.querySelectorAll('.featured-card').forEach(card => {
      card.addEventListener('click', () => {
        const titleText = card.querySelector('.featured-card-title')?.textContent || '';
        const key = findKeyByTitle(titleText);
        if (key) openModal(key);
      });
    });

    // 2. Showcase scroll items
    document.querySelectorAll('.showcase-item').forEach(item => {
      item.addEventListener('click', () => {
        const titleText = item.querySelector('.showcase-item-title')?.textContent || '';
        const key = findKeyByTitle(titleText);
        if (key) openModal(key);
      });
    });

    // 3. Gallery cards (if on gallery.html)
    document.querySelectorAll('.gallery-card').forEach(card => {
      card.addEventListener('click', () => {
        const titleText = card.querySelector('.gallery-card-name')?.textContent || '';
        const key = findKeyByTitle(titleText);
        if (key) openModal(key);
      });
    });

    // 4. Store cards (if on store.html)
    document.querySelectorAll('.store-card').forEach(card => {
      card.addEventListener('click', (e) => {
        if (e.target.classList.contains('store-card-btn')) return;
        const titleText = card.querySelector('.store-card-name')?.textContent || '';
        const key = findKeyByTitle(titleText);
        if (key) openModal(key);
      });
    });
  };

  // Helper to find dataset key from visible title string
  const findKeyByTitle = (title) => {
    const cleanTitle = title.trim().toLowerCase();
    if (!cleanTitle) return null;
    
    // Exact mapping or search keys
    for (const key in watchfacesData) {
      if (watchfacesData[key].name.toLowerCase() === cleanTitle) return key;
    }
    
    // Fuzzy search mapping
    if (cleanTitle.includes('butterfly')) return 'pearl-butterfly';
    if (cleanTitle.includes('bunny')) {
      return cleanTitle.includes('night') || cleanTitle.includes('dark') ? 'bunny-night' : 'bunny-day';
    }
    if (cleanTitle.includes('racer') || cleanTitle.includes('carbon')) return 'carbon-racer';
    if (cleanTitle.includes('tune') || cleanTitle.includes('stay')) return 'stay-in-tune';
    if (cleanTitle.includes('skeleton') || cleanTitle.includes('complication')) return 'grand-complication';
    if (cleanTitle.includes('garden') || cleanTitle.includes('zen')) return 'zen-garden';
    if (cleanTitle.includes('blossom') || cleanTitle.includes('cherry')) return 'cherry-blossom';
    if (cleanTitle.includes('roman') || cleanTitle.includes('moonphase')) return 'moonphase-roman';
    if (cleanTitle.includes('adventure') || cleanTitle.includes('pixel')) return 'pixel-adventure';
    if (cleanTitle.includes('chrono') || cleanTitle.includes('gold')) return 'gold-chrono';
    if (cleanTitle.includes('sport') || cleanTitle.includes('crystal')) return 'crystal-sport';
    if (cleanTitle.includes('cosmos') || cleanTitle.includes('info')) return 'cosmos-info';
    if (cleanTitle.includes('film') || cleanTitle.includes('reel')) return 'film-reel';
    
    return null;
  };

  bindCardClicks();

  // Modal AOD Toggle Listener
  if (mdAodToggle && modalWatchScreen) {
    mdAodToggle.addEventListener('change', (e) => {
      modalWatchScreen.classList.toggle('aod-active', e.target.checked);
    });
  }

  // =============================================
  // 5. Gallery Filters (Page: gallery.html)
  // =============================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryCards = document.querySelectorAll('.gallery-card[data-category]');
  if (filterBtns.length && galleryCards.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        galleryCards.forEach(card => {
          if (filter === 'all' || card.dataset.category === filter) {
            card.classList.remove('hidden');
            card.style.animation = 'fadeUp .5s var(--ease) forwards';
          } else {
            card.classList.add('hidden');
          }
        });
      });
    });
  }

  // =============================================
  // 6. Gallery Card Tilt (3D Effect on Mousemove)
  // =============================================
  document.querySelectorAll('.gallery-card, .featured-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(800px) rotateX(${y * -6}deg) rotateY(${x * 6}deg) translateY(-8px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // =============================================
  // 7. Animated Counters (Home Stats)
  // =============================================
  const stats = document.querySelectorAll('.hero-stat-number, .stat-number');
  let counted = false;
  const animateCounters = () => {
    if (counted) return;
    counted = true;
    stats.forEach(s => {
      const text = s.textContent;
      const hasPlus = text.includes('+');
      const hasK = text.includes('K');
      const hasDot = text.includes('.');
      let target = hasK ? parseFloat(text) * 1000 : parseFloat(text.replace('+', ''));
      const start = performance.now();
      const duration = 1500;
      const update = (now) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const cur = target * eased;
        if (hasK) s.textContent = (cur / 1000).toFixed(0) + 'K+';
        else if (hasDot) s.textContent = cur.toFixed(1);
        else s.textContent = Math.floor(cur) + (hasPlus ? '+' : '');
        if (p < 1) requestAnimationFrame(update);
      };
      requestAnimationFrame(update);
    });
  };
  const heroSection = document.querySelector('.hero, .stats-row');
  if (heroSection && stats.length) {
    const cObs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { setTimeout(animateCounters, 400); cObs.unobserve(e.target); } });
    }, { threshold: 0.3 });
    cObs.observe(heroSection);
  }

  // =============================================
  // 8. Contact Form
  // =============================================
  window.handleSubmit = (e) => {
    e.preventDefault();
    const btn = document.getElementById('formSubmitBtn');
    if (!btn) return;
    const orig = btn.innerHTML;
    btn.innerHTML = '<span>전송 완료! ✨</span>';
    btn.style.background = 'linear-gradient(135deg,#00b894,#00cec9)';
    setTimeout(() => { btn.innerHTML = orig; btn.style.background = ''; e.target.reset(); }, 3000);
  };

  // =============================================
  // 9. Cursor Glow (Desktop)
  // =============================================
  if (window.innerWidth > 768) {
    const glow = document.createElement('div');
    glow.style.cssText = `
      position:fixed;width:300px;height:300px;border-radius:50%;
      background:radial-gradient(circle,rgba(108,92,231,.05) 0%,transparent 70%);
      pointer-events:none;z-index:0;transform:translate(-50%,-50%);
      transition:left .3s ease,top .3s ease;
    `;
    document.body.appendChild(glow);
    document.addEventListener('mousemove', e => { glow.style.left = e.clientX + 'px'; glow.style.top = e.clientY + 'px'; });
  }
});

// Fade-up animation helper
const style = document.createElement('style');
style.textContent = `@keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}`;
document.head.appendChild(style);
