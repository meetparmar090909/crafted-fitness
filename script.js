// =========================================================
// CRAFTED FITNESS — Interactive Client-Side JavaScript
// =========================================================

const STORAGE_KEY = 'craftedFitnessData';

// Embedded fallback data in case fetching gym-data.json fails (e.g. CORS block under file://)
const FALLBACK_DATA = {
    "gymInfo": {
        "name": "Crafted Fitness Hub",
        "shortName": "CRAFTED HUB",
        "tagline": "Real iron. Real coaching. Real results — built one rep at a time in the heart of Karelibaug.",
        "metaDescription": "Crafted Fitness Hub is a modern gym in Karelibaug, Vadodara offering strength training, CrossFit, personal training, diet coaching and more.",
        "address": "Crafted Fitness Hub, Karelibaug, Vadodara, Gujarat 390018",
        "phoneDisplay": "+91 90000 00000",
        "whatsappNumber": "919000000000",
        "whatsappDefaultMessage": "Hi! I'd like to know more about membership at Crafted Fitness Hub.",
        "email": "hello@craftedfitness.in",
        "instagramUrl": "https://www.instagram.com/crafted_fitness_karelibaug",
        "instagramHandle": "@crafted_fitness_karelibaug",
        "mapEmbedQuery": "Karelibaug, Vadodara, Gujarat",
        "hours": [
            {
                "days": "Monday – Saturday",
                "time": "6:00 AM – 10:00 PM"
            },
            {
                "days": "Sunday",
                "time": "7:00 AM – 1:00 PM"
            }
        ]
    },
    "tickerItems": [
        "FREE WEIGHTS",
        "CROSSFIT",
        "PERSONAL TRAINING",
        "CARDIO ZONE",
        "GROUP CLASSES",
        "DIET COACHING",
        "STEAM & SAUNA",
        "STRENGTH FLOOR"
    ],
    "stats": [
        {
            "value": 500,
            "suffix": "+",
            "label": "Active Members"
        },
        {
            "value": 15,
            "suffix": "+",
            "label": "Machines On The Floor"
        },
        {
            "value": 8,
            "suffix": "+",
            "label": "Certified Trainers"
        },
        {
            "value": 5,
            "suffix": "+",
            "label": "Years Forging Strength"
        }
    ],
    "features": [
        {
            "icon": "fa-user-graduate",
            "title": "Certified Trainers",
            "description": "Every coach on our floor is certified and hands-on, not just watching the clock."
        },
        {
            "icon": "fa-dumbbell",
            "title": "Modern Equipment",
            "description": "Fresh machines and a full free-weight section, maintained and upgraded regularly."
        },
        {
            "icon": "fa-people-group",
            "title": "Group Classes",
            "description": "CrossFit, Zumba and HIIT sessions that make training feel like less of a chore."
        },
        {
            "icon": "fa-bowl-food",
            "title": "Diet Coaching",
            "description": "Personalised nutrition plans that actually match your goals and your lifestyle."
        },
        {
            "icon": "fa-spa",
            "title": "Steam & Recovery",
            "description": "Steam, sauna and stretch zones so recovery is part of the plan, not an afterthought."
        },
        {
            "icon": "fa-clock",
            "title": "Flexible Hours",
            "description": "Early mornings, late nights — the floor is open when your schedule actually allows it."
        }
    ],
    "programs": [
        {
            "icon": "fa-dumbbell",
            "title": "Strength Training",
            "description": "Progressive overload programming for raw, measurable strength gains."
        },
        {
            "icon": "fa-bolt",
            "title": "CrossFit & Functional",
            "description": "High-intensity functional circuits that build real-world conditioning."
        },
        {
            "icon": "fa-music",
            "title": "Zumba & Dance Fitness",
            "description": "High-energy dance sessions that burn calories without feeling like cardio."
        },
        {
            "icon": "fa-person-praying",
            "title": "Yoga & Flexibility",
            "description": "Mobility and breath work to keep the body balanced and injury-free."
        },
        {
            "icon": "fa-user",
            "title": "1-on-1 Personal Training",
            "description": "Dedicated coaching built entirely around your goals and your pace."
        },
        {
            "icon": "fa-chart-line",
            "title": "Transformation Program",
            "description": "A structured training plus diet track for serious fat-loss or recomposition goals."
        }
    ],
    "machines": [
        {
            "name": "Smith Machine",
            "category": "Strength",
            "image": "https://placehold.co/500x400/1f1d19/e8814a?text=Smith+Machine&font=oswald"
        },
        {
            "name": "Leg Press Machine",
            "category": "Lower Body",
            "image": "https://placehold.co/500x400/1f1d19/e8814a?text=Leg+Press&font=oswald"
        },
        {
            "name": "Lat Pulldown Station",
            "category": "Back",
            "image": "https://placehold.co/500x400/1f1d19/e8814a?text=Lat+Pulldown&font=oswald"
        },
        {
            "name": "Cable Crossover",
            "category": "Chest & Arms",
            "image": "https://placehold.co/500x400/1f1d19/e8814a?text=Cable+Crossover&font=oswald"
        },
        {
            "name": "Treadmill",
            "category": "Cardio",
            "image": "https://placehold.co/500x400/1f1d19/e8814a?text=Treadmill&font=oswald"
        },
        {
            "name": "Rowing Machine",
            "category": "Cardio",
            "image": "https://placehold.co/500x400/1f1d19/e8814a?text=Rowing+Machine&font=oswald"
        },
        {
            "name": "Chest Press Machine",
            "category": "Chest",
            "image": "https://placehold.co/500x400/1f1d19/e8814a?text=Chest+Press&font=oswald"
        },
        {
            "name": "Free Weight Rack",
            "category": "Strength",
            "image": "https://placehold.co/500x400/1f1d19/e8814a?text=Free+Weights&font=oswald"
        },
        {
            "name": "Squat Rack",
            "category": "Strength",
            "image": "https://placehold.co/500x400/1f1d19/e8814a?text=Squat+Rack&font=oswald"
        },
        {
            "name": "Stationary Bike",
            "category": "Cardio",
            "image": "https://placehold.co/500x400/1f1d19/e8814a?text=Stationary+Bike&font=oswald"
        }
    ],
    "gallery": [
        {
            "caption": "Main Training Floor",
            "image": "https://placehold.co/600x450/171613/edE8de?text=Main+Floor&font=oswald"
        },
        {
            "caption": "Cardio Zone",
            "image": "https://placehold.co/600x450/171613/edE8de?text=Cardio+Zone&font=oswald"
        },
        {
            "caption": "Free Weights Area",
            "image": "https://placehold.co/600x450/171613/edE8de?text=Free+Weights+Area&font=oswald"
        },
        {
            "caption": "Group Class Studio",
            "image": "https://placehold.co/600x450/171613/edE8de?text=Class+Studio&font=oswald"
        },
        {
            "caption": "Locker Room",
            "image": "https://placehold.co/600x450/171613/edE8de?text=Locker+Room&font=oswald"
        },
        {
            "caption": "Reception & Lounge",
            "image": "https://placehold.co/600x450/171613/edE8de?text=Reception&font=oswald"
        }
    ],
    "transformations": [
        {
            "name": "Jay D.",
            "duration": "12 Weeks",
            "result": "Down 8kg, visibly leaner through structured strength + diet coaching.",
            "beforeImage": "https://placehold.co/600x800/2a2724/8a8f94?text=BEFORE&font=oswald",
            "afterImage": "https://placehold.co/600x800/1f1d19/e8814a?text=AFTER&font=oswald"
        },
        {
            "name": "Priya M.",
            "duration": "6 Months",
            "result": "Lost 12kg and built consistent strength habits that stuck.",
            "beforeImage": "https://placehold.co/600x800/2a2724/8a8f94?text=BEFORE&font=oswald",
            "afterImage": "https://placehold.co/600x800/1f1d19/e8814a?text=AFTER&font=oswald"
        },
        {
            "name": "Aman V.",
            "duration": "1 Year",
            "result": "Went from beginner to leading our own CrossFit floor sessions.",
            "beforeImage": "https://placehold.co/600x800/2a2724/8a8f94?text=BEFORE&font=oswald",
            "afterImage": "https://placehold.co/600x800/1f1d19/e8814a?text=AFTER&font=oswald"
        }
    ],
    "pricing": {
        "periods": [
            "Monthly",
            "Quarterly",
            "Annual"
        ],
        "plans": [
            {
                "id": "raw",
                "name": "RAW",
                "highlighted": false,
                "price": {
                    "Monthly": 999,
                    "Quarterly": 2699,
                    "Annual": 8999
                },
                "features": [
                    "Full gym floor access",
                    "Locker facility",
                    "Free fitness assessment",
                    "Standard hours access"
                ]
            },
            {
                "id": "forged",
                "name": "FORGED",
                "highlighted": true,
                "badge": "MOST POPULAR",
                "price": {
                    "Monthly": 1799,
                    "Quarterly": 4899,
                    "Annual": 16499
                },
                "features": [
                    "Everything in RAW",
                    "Unlimited group classes",
                    "Personalised diet plan",
                    "Steam & sauna access",
                    "1 guest pass / month"
                ]
            },
            {
                "id": "tempered",
                "name": "TEMPERED",
                "highlighted": false,
                "price": {
                    "Monthly": 2999,
                    "Quarterly": 8199,
                    "Annual": 27999
                },
                "features": [
                    "Everything in FORGED",
                    "2 personal training sessions / week",
                    "Monthly progress tracking",
                    "Priority class booking",
                    "Free gym merchandise kit"
                ]
            }
        ]
    },
    "trainers": [
        {
            "name": "Kavin Patel",
            "role": "Head Strength Coach",
            "image": "https://placehold.co/400x400/1f1d19/e8814a?text=Kavin+P.&font=oswald",
            "instagram": "https://www.instagram.com/crafted_fitness_karelibaug"
        },
        {
            "name": "Riddhi Shah",
            "role": "Yoga & Flexibility Coach",
            "image": "https://placehold.co/400x400/1f1d19/e8814a?text=Riddhi+S.&font=oswald",
            "instagram": "https://www.instagram.com/crafted_fitness_karelibaug"
        },
        {
            "name": "Aman Verma",
            "role": "CrossFit & Conditioning Coach",
            "image": "https://placehold.co/400x400/1f1d19/e8814a?text=Aman+V.&font=oswald",
            "instagram": "https://www.instagram.com/crafted_fitness_karelibaug"
        }
    ],
    "testimonials": [
        {
            "name": "Priya M.",
            "rating": 5,
            "text": "Lost 12kg in six months. The diet plan actually fit my routine and the trainers kept me honest.",
            "image": "https://placehold.co/100x100/1f1d19/e8814a?text=PM&font=oswald"
        },
        {
            "name": "Jay D.",
            "rating": 5,
            "text": "Best floor in Karelibaug. Machines are always in good shape and the coaches actually correct your form.",
            "image": "https://placehold.co/100x100/1f1d19/e8814a?text=JD&font=oswald"
        },
        {
            "name": "Neha K.",
            "rating": 4,
            "text": "Timings work perfectly around my job. Group classes are the highlight of my week now.",
            "image": "https://placehold.co/100x100/1f1d19/e8814a?text=NK&font=oswald"
        }
    ]
};

// Global state variables
let gymData = FALLBACK_DATA;
let activeTransformIndex = 0;
let activePricingType = 'plans';
let activePricingDuration = null;

// =========================================================
// DATA INITIALIZATION
// =========================================================
async function initializeApp() {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            gymData = normalizeGymData(JSON.parse(stored));
            console.log("App data loaded from admin browser storage.");
            renderAllData();
            initBaseUI();
            initBeforeAfterSlider();
            initScrollReveal();
            return;
        }
    } catch (e) {
        console.warn("Saved admin data could not be loaded. Falling back to gym-data.json.", e);
    }

    try {
        const response = await fetch('gym-data.json');
        if (response.ok) {
            gymData = normalizeGymData(await response.json());
            console.log("App data fetched dynamically successfully.");
        } else {
            console.warn("Dynamic fetch failed (status: " + response.status + "). Using embedded data.");
        }
    } catch (e) {
        console.warn("Dynamic fetch failed with error. Using embedded fallback data.", e);
    }

    renderAllData();
    initBaseUI();
    initBeforeAfterSlider();
    initScrollReveal();
}

function normalizeGymData(rawData) {
    const data = rawData || FALLBACK_DATA;

    if (!data.gymInfo) data.gymInfo = {};
    if (!data.gymInfo.mapEmbedQuery) {
        data.gymInfo.mapEmbedQuery = data.gymInfo.address || FALLBACK_DATA.gymInfo.mapEmbedQuery;
    }
    if (!data.gymInfo.googleMapsUrl) {
        data.gymInfo.googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(data.gymInfo.mapEmbedQuery)}`;
    }

    if (!data.reviews) {
        data.reviews = {
            googleRating: 4.8,
            googleReviewCount: 120,
            googleMapsUrl: data.gymInfo.googleMapsUrl
        };
    }

    if (data.pricing && data.pricing.periods && data.pricing.plans && !data.pricing.durations) {
        data.pricing.durations = data.pricing.periods;
        data.pricing.gymPlans = data.pricing.plans;
    }

    if (data.pricing && data.pricing.durations && data.pricing.gymPlans) {
        data.pricing.periods = data.pricing.durations;
        data.pricing.plans = data.pricing.gymPlans;
    }

    return data;
}

// =========================================================
// DOM RENDERING ROUTINES
// =========================================================
function renderAllData() {
    const info = gymData.gymInfo;

    // 1. Text Content & Links
    const heroTagline = document.getElementById('heroTagline');
    if (heroTagline) heroTagline.textContent = info.tagline;

    // Contact details list
    const contactList = document.getElementById('contactList');
    if (contactList) {
        contactList.innerHTML = `
            <li>
                <i class="fa-solid fa-location-dot"></i>
                <div>
                    <strong>Location</strong>
                    <span>${info.address}</span>
                </div>
            </li>
            <li>
                <i class="fa-solid fa-phone"></i>
                <div>
                    <strong>Phone</strong>
                    <a href="tel:${info.phoneDisplay.replace(/\s+/g, '')}">${info.phoneDisplay}</a>
                </div>
            </li>
            <li>
                <i class="fa-solid fa-envelope"></i>
                <div>
                    <strong>Email</strong>
                    <a href="mailto:${info.email}">${info.email}</a>
                </div>
            </li>
            <li>
                <i class="fa-solid fa-clock"></i>
                <div>
                    <strong>Opening Hours</strong>
                    ${info.hours.map(h => `<span>${h.days}: ${h.time}</span>`).join('<br>')}
                </div>
            </li>
        `;
    }

    // Google Map iframe
    const mapFrame = document.getElementById('mapFrame');
    if (mapFrame) {
        mapFrame.src = `https://maps.google.com/maps?q=${encodeURIComponent(info.mapEmbedQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
    }

    // Footer Hours
    const footerHours = document.getElementById('footerHours');
    if (footerHours) {
        footerHours.innerHTML = `
            <h4>Hours</h4>
            ${info.hours.map(h => `<p><strong>${h.days}</strong><br>${h.time}</p>`).join('')}
        `;
    }

    // Footer Year
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // Social & Contact Links Mapping
    const whatsappMsgUrl = `https://wa.me/${info.whatsappNumber}?text=${encodeURIComponent(info.whatsappDefaultMessage)}`;
    const instaLink = info.instagramUrl;

    const whatsappLinks = ['navWhatsapp', 'heroWhatsapp', 'contactWhatsapp', 'whatsappFloat', 'footerWhatsapp'];
    whatsappLinks.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.href = whatsappMsgUrl;
    });

    const instaLinks = ['machinesInstaLink', 'footerInsta'];
    instaLinks.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.href = instaLink;
    });

    // 2. Text Ticker (Stamping infinite loop track)
    const tickerTrack = document.getElementById('tickerTrack');
    if (tickerTrack) {
        const tickerHtml = gymData.tickerItems.map(item => `
            <div class="ticker-item">
                <span>${item}</span>
                <i class="fa-solid fa-circle"></i>
            </div>
        `).join('');
        // Duplicate items to ensure seamless infinite animation loop
        tickerTrack.innerHTML = tickerHtml + tickerHtml;
    }

    // 3. Stats Grid
    const statsGrid = document.getElementById('statsGrid');
    if (statsGrid) {
        statsGrid.innerHTML = gymData.stats.map(stat => `
            <div class="stat-item" data-reveal>
                <div class="stat-num" data-val="${stat.value}">0${stat.suffix}</div>
                <div class="stat-label">${stat.label}</div>
            </div>
        `).join('');
    }

    // 4. Features Grid
    const featuresGrid = document.getElementById('featuresGrid');
    if (featuresGrid) {
        featuresGrid.innerHTML = gymData.features.map(f => `
            <div class="feature-card" data-reveal>
                <i class="fa-solid ${f.icon}"></i>
                <h3>${f.title}</h3>
                <p>${f.description}</p>
            </div>
        `).join('');
    }

    // 5. Programs Grid
    const programsGrid = document.getElementById('programsGrid');
    if (programsGrid) {
        programsGrid.innerHTML = gymData.programs.map(p => `
            <div class="program-card" data-reveal>
                <i class="fa-solid ${p.icon}"></i>
                <h3>${p.title}</h3>
                <p>${p.description}</p>
            </div>
        `).join('');
    }

    // 6. Machines Grid
    const machinesGrid = document.getElementById('machinesGrid');
    if (machinesGrid) {
        machinesGrid.innerHTML = gymData.machines.map(m => `
            <div class="machine-card" data-reveal>
                <img src="${m.image}" alt="${m.name}" loading="lazy">
                <div class="machine-label">
                    <div class="m-cat">${m.category}</div>
                    <div class="m-name">${m.name}</div>
                </div>
            </div>
        `).join('');
    }

    // 7. Gallery Grid
    const galleryGrid = document.getElementById('galleryGrid');
    if (galleryGrid) {
        galleryGrid.innerHTML = gymData.gallery.map(g => `
            <div class="gallery-item" data-reveal>
                <img src="${g.image}" alt="${g.caption}" loading="lazy">
                <span>${g.caption}</span>
            </div>
        `).join('');
    }

    // 8. Before-After Transformations Tabs
    const transformTabs = document.getElementById('transformTabs');
    if (transformTabs && gymData.transformations.length > 0) {
        transformTabs.innerHTML = gymData.transformations.map((t, idx) => `
            <button class="t-tab ${idx === activeTransformIndex ? 'active' : ''}" data-index="${idx}">
                ${t.name}
            </button>
        `).join('');

        // Wire up tab events
        transformTabs.addEventListener('click', (e) => {
            const btn = e.target.closest('.t-tab');
            if (!btn) return;
            
            document.querySelectorAll('.t-tab').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            activeTransformIndex = parseInt(btn.getAttribute('data-index'), 10);
            updateTransformationDisplay(activeTransformIndex);
        });

        // Set initial transformation content
        updateTransformationDisplay(activeTransformIndex);
    }

    // 9. Pricing Switcher
    const pricingTypeTabs = document.getElementById('pricingTypeTabs');
    if (pricingTypeTabs && gymData.pricing) {
        const pricingTypes = [
            { key: 'gymPlans', label: 'Membership' },
            { key: 'ptPlans', label: 'Personal Training' }
        ].filter(type => Array.isArray(gymData.pricing[type.key]) && gymData.pricing[type.key].length > 0);

        if (pricingTypes.length > 1) {
            activePricingType = pricingTypes[0].key;
            pricingTypeTabs.hidden = false;
            pricingTypeTabs.innerHTML = pricingTypes.map(type => `
                <button class="pt-type-btn ${type.key === activePricingType ? 'active' : ''}" data-type="${type.key}">
                    ${type.label}
                </button>
            `).join('');

            pricingTypeTabs.addEventListener('click', (e) => {
                const btn = e.target.closest('.pt-type-btn');
                if (!btn) return;

                document.querySelectorAll('.pt-type-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                activePricingType = btn.getAttribute('data-type');
                renderPricingGrid(activePricingDuration);
            });
        } else {
            activePricingType = pricingTypes[0] ? pricingTypes[0].key : 'plans';
            pricingTypeTabs.hidden = true;
            pricingTypeTabs.innerHTML = '';
        }
    }

    const pricingToggle = document.getElementById('pricingToggle');
    if (pricingToggle && gymData.pricing) {
        const durations = gymData.pricing.durations || gymData.pricing.periods || [];
        activePricingDuration = durations[0];

        pricingToggle.innerHTML = durations.map((duration, idx) => `
            <button class="p-toggle-btn ${idx === 0 ? 'active' : ''}" data-period="${duration}">
                ${duration}
            </button>
        `).join('');

        pricingToggle.addEventListener('click', (e) => {
            const btn = e.target.closest('.p-toggle-btn');
            if (!btn) return;

            document.querySelectorAll('.p-toggle-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            activePricingDuration = btn.getAttribute('data-period');
            renderPricingGrid(activePricingDuration);
        });

        // Render initially with the first period
        renderPricingGrid(activePricingDuration);
    }

    // 10. Trainers Grid
    const trainersGrid = document.getElementById('trainersGrid');
    if (trainersGrid) {
        trainersGrid.innerHTML = gymData.trainers.map(t => `
            <div class="trainer-card" data-reveal>
                <div class="trainer-photo">
                    <img src="${t.image}" alt="${t.name}" loading="lazy">
                    <a href="${t.instagram}" target="_blank" rel="noopener" aria-label="${t.name} Instagram">
                        <i class="fa-brands fa-instagram"></i>
                    </a>
                </div>
                <h3>${t.name}</h3>
                <p>${t.role}</p>
            </div>
        `).join('');
    }

    // 11. Testimonials Grid
    renderReviewsBadge();

    const testimonialsGrid = document.getElementById('testimonialsGrid');
    if (testimonialsGrid) {
        testimonialsGrid.innerHTML = gymData.testimonials.map(test => {
            const stars = Array(test.rating).fill('<i class="fa-solid fa-star"></i>').join('') + 
                          Array(5 - test.rating).fill('<i class="fa-regular fa-star"></i>').join('');
            return `
                <div class="testimonial-card" data-reveal>
                    <div class="testimonial-stars">${stars}</div>
                    <p class="t-text">"${test.text}"</p>
                    <div class="testimonial-person">
                        <img src="${test.image}" alt="${test.name}" loading="lazy">
                        <span>${test.name}</span>
                    </div>
                </div>
            `;
        }).join('');
    }
}

// Render Pricing Table based on selected period
function renderPricingGrid(period) {
    const pricingGrid = document.getElementById('pricingGrid');
    if (!pricingGrid || !gymData.pricing) return;

    const plans = gymData.pricing[activePricingType] || gymData.pricing.plans || [];
    const planTypeLabel = activePricingType === 'ptPlans' ? 'Personal Training' : 'Membership';

    pricingGrid.innerHTML = plans.map(plan => {
        const price = plan.price[period];
        const priceDisplay = typeof price === 'number' ? price.toLocaleString('en-IN') : price;
        
        // Generate WhatsApp link specific to the clicked plan & period
        const purchaseMsg = `Hi! I am interested in the ${plan.name} ${planTypeLabel} plan (${period} pricing - ₹${price}). Can you please guide me on how to register?`;
        const actionUrl = `https://wa.me/${gymData.gymInfo.whatsappNumber}?text=${encodeURIComponent(purchaseMsg)}`;

        return `
            <div class="plan-card ${plan.highlighted ? 'highlighted' : ''}" data-reveal>
                ${plan.highlighted && plan.badge ? `<div class="plan-badge">${plan.badge}</div>` : ''}
                <div class="plan-name">${plan.name}</div>
                <div class="plan-price"><sup>₹</sup>${priceDisplay}</div>
                <div class="plan-period">/ ${period.toLowerCase()}</div>
                <ul class="plan-features">
                    ${plan.features.map(f => `<li><i class="fa-solid fa-check"></i> <span>${f}</span></li>`).join('')}
                </ul>
                <a href="${actionUrl}" target="_blank" rel="noopener" class="btn plan-cta ${plan.highlighted ? 'btn-ember' : 'btn-outline-lg'}">
                    Get Started
                </a>
            </div>
        `;
    }).join('');

    // Trigger IntersectionObserver update on new elements
    if (typeof initScrollReveal === 'function') {
        initScrollReveal();
    }
}

function renderReviewsBadge() {
    const badge = document.getElementById('googleRatingBadge');
    if (!badge || !gymData.reviews) return;

    const rating = Number(gymData.reviews.googleRating) || 0;
    const reviewCount = Number(gymData.reviews.googleReviewCount) || 0;
    const mapsUrl = gymData.reviews.googleMapsUrl || gymData.gymInfo.googleMapsUrl || '#';
    const fullStars = Math.round(rating);
    const stars = Array(5).fill('').map((_, idx) => `
        <i class="fa-${idx < fullStars ? 'solid' : 'regular'} fa-star"></i>
    `).join('');

    badge.innerHTML = `
        <span class="rating-stars">${stars}</span>
        <span class="rating-score">${rating.toFixed(1)}</span>
        <span class="rating-count">(${reviewCount}+ Google Reviews)</span>
        <a href="${mapsUrl}" target="_blank" rel="noopener" class="rating-link">
            View on Google <i class="fa-solid fa-arrow-up-right-from-square"></i>
        </a>
    `;
}

// Update Before-After Transformation Display
function updateTransformationDisplay(idx) {
    const t = gymData.transformations[idx];
    const beforeImg = document.getElementById('baBeforeImg');
    const afterImg = document.getElementById('baAfterImg');
    const caption = document.getElementById('transformCaption');
    const slider = document.getElementById('baSlider');

    if (!t || !beforeImg || !afterImg || !caption) return;

    // Smooth transition
    if (slider) {
        slider.style.opacity = '0.7';
        slider.style.transition = 'opacity 0.2s ease-in-out';
    }

    setTimeout(() => {
        beforeImg.src = t.beforeImage;
        afterImg.src = t.afterImage;
        caption.innerHTML = `<strong>${t.name}</strong> · ${t.duration} · ${t.result}`;
        
        resetSliderPosition();
        
        if (slider) {
            slider.style.opacity = '1';
        }
    }, 200);
}

// Reset before-after split to 50%
function resetSliderPosition() {
    const beforeWrap = document.getElementById('baBeforeWrap');
    const handle = document.getElementById('baHandle');
    const slider = document.getElementById('baSlider');
    if (beforeWrap && handle && slider) {
        slider.style.setProperty('--ba-pos', '50%');
        handle.setAttribute('aria-valuenow', '50');
    }
}

// =========================================================
// BASE INTERACTIVE UI & NAVIGATION
// =========================================================
function initBaseUI() {
    // 1. Navbar Scroll State
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
        // Run once on load in case page is already scrolled
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        }
    }

    // 2. Mobile Nav Drawer Toggle
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('open');
            navToggle.setAttribute('aria-expanded', isOpen);
        });

        // Close menu on navigation link clicks
        navLinks.addEventListener('click', (e) => {
            if (e.target.tagName === 'A') {
                navLinks.classList.remove('open');
                navToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // 3. Active Link Scroll Tracking
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');
    if (sections.length > 0 && navItems.length > 0) {
        window.addEventListener('scroll', () => {
            let currentSection = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                if (window.pageYOffset >= sectionTop - 120) {
                    currentSection = section.getAttribute('id');
                }
            });

            navItems.forEach(item => {
                item.classList.remove('active');
                if (item.getAttribute('href') === `#${currentSection}`) {
                    item.classList.add('active');
                }
            });
        });
    }
}

// =========================================================
// BEFORE-AFTER SLIDER COMPARISON DRAG LOGIC
// =========================================================
function initBeforeAfterSlider() {
    const slider = document.getElementById('baSlider');
    const handle = document.getElementById('baHandle');
    const beforeWrap = document.getElementById('baBeforeWrap');

    if (!slider || !handle || !beforeWrap) return;

    let isDragging = false;
    let sliderRect = null;
    let pendingClientX = 0;
    let rafId = 0;

    function setSliderPosition(percentage) {
        slider.style.setProperty('--ba-pos', `${percentage}%`);
        handle.setAttribute('aria-valuenow', Math.round(percentage));
    }

    function move(clientX) {
        if (!sliderRect) sliderRect = slider.getBoundingClientRect();
        let x = clientX - sliderRect.left;
        let percentage = (x / sliderRect.width) * 100;
        percentage = Math.max(0, Math.min(100, percentage));

        setSliderPosition(percentage);
    }

    function scheduleMove(clientX) {
        pendingClientX = clientX;
        if (rafId) return;

        rafId = requestAnimationFrame(() => {
            rafId = 0;
            move(pendingClientX);
        });
    }

    // Pointer events (unifies touch and mouse, supports setPointerCapture)
    slider.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        isDragging = true;
        sliderRect = slider.getBoundingClientRect();
        slider.setPointerCapture(e.pointerId);
        scheduleMove(e.clientX);
    });

    slider.addEventListener('pointermove', (e) => {
        if (!isDragging) return;
        e.preventDefault();
        scheduleMove(e.clientX);
    });

    slider.addEventListener('pointerup', (e) => {
        isDragging = false;
        sliderRect = null;
        slider.releasePointerCapture(e.pointerId);
    });

    slider.addEventListener('pointercancel', (e) => {
        isDragging = false;
        sliderRect = null;
        slider.releasePointerCapture(e.pointerId);
    });

    handle.addEventListener('keydown', (e) => {
        const current = parseFloat(handle.getAttribute('aria-valuenow')) || 50;
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;

        e.preventDefault();
        const next = e.key === 'ArrowLeft'
            ? Math.max(0, current - 5)
            : Math.min(100, current + 5);
        setSliderPosition(next);
    });
}

// =========================================================
// STATS INCREMENT COUNTER ANIMATION
// =========================================================
function animateStatsCounter() {
    const statNums = document.querySelectorAll('.stat-num');
    statNums.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-val'), 10);
        if (isNaN(target)) return;

        const duration = 1600; // 1.6s
        const startTime = performance.now();
        const suffix = stat.innerText.replace(/[0-9]/g, ''); // Extract '+' or suffix

        function updateVal(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out quad
            const easeVal = progress * (2 - progress);
            const currentVal = Math.floor(easeVal * target);
            stat.innerText = currentVal + suffix;

            if (progress < 1) {
                requestAnimationFrame(updateVal);
            } else {
                stat.innerText = target + suffix;
            }
        }
        requestAnimationFrame(updateVal);
    });
}

// =========================================================
// SCROLL REVEAL & ANIMS OBSERVER
// =========================================================
function initScrollReveal() {
    const revealElements = document.querySelectorAll('[data-reveal]');
    if (revealElements.length === 0) return;

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // Stats specifically triggers counter when stats section is visible
    const statsSection = document.getElementById('stats');
    if (statsSection) {
        let statsAnimated = false;
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !statsAnimated) {
                    animateStatsCounter();
                    statsAnimated = true;
                    statsObserver.unobserve(statsSection);
                }
            });
        }, { threshold: 0.15 });
        statsObserver.observe(statsSection);
    }
}

// Start app
document.addEventListener('DOMContentLoaded', initializeApp);
