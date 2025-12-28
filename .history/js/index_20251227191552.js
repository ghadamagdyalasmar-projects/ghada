// ============================================
// COSMOS SPACE DASHBOARD - JavaScript
// Implementing all requirements from the documentation
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 COSMOS Dashboard Initialized');
    
    // ========== API CONFIGURATIONS ==========
    const API_CONFIG = {
        NASA_APOD: {
            baseUrl: 'https://api.nasa.gov/planetary/apod',
            apiKey: 'DEMO_KEY', // Replace with your NASA API key
            defaultDate: new Date().toISOString().split('T')[0]
        },
        SPACEDEVS_LAUNCHES: {
            baseUrl: 'https://lldev.thespacedevs.com/2.2.0/launch',
            upcomingUrl: 'https://lldev.thespacedevs.com/2.2.0/launch/upcoming/'
        },
        SOLAR_SYSTEM: {
            baseUrl: 'https://api.le-systeme-solaire.net/rest/bodies/'
        }
    };
    
    // ========== STATE MANAGEMENT ==========
    let state = {
        currentSection: 'today-in-space',
        favoriteLaunches: JSON.parse(localStorage.getItem('favoriteLaunches')) || [],
        favoritePlanets: JSON.parse(localStorage.getItem('favoritePlanets')) || []
    };
    
    // ========== DOM ELEMENTS ==========
    const elements = {
        sidebar: document.getElementById('sidebar'),
        sidebarToggle: document.getElementById('sidebar-toggle'),
        navLinks: document.querySelectorAll('.nav-link'),
        sections: document.querySelectorAll('.app-section'),
        
        // Today in Space elements
        apodImage: document.getElementById('apod-image'),
        apodTitle: document.getElementById('apod-title'),
        apodExplanation: document.getElementById('apod-explanation'),
        apodDate: document.getElementById('apod-date'),
        apodDateDetail: document.getElementById('apod-date-detail'),
        apodDateInfo: document.getElementById('apod-date-info'),
        apodMediaType: document.getElementById('apod-media-type'),
        apodCopyright: document.getElementById('apod-copyright'),
        apodLoading: document.getElementById('apod-loading'),
        apodDateInput: document.getElementById('apod-date-input'),
        loadDateBtn: document.getElementById('load-date-btn'),
        todayApodBtn: document.getElementById('today-apod-btn'),
        
        // Launches elements
        launchesGrid: document.getElementById('launches-grid'),
        featuredLaunch: document.getElementById('featured-launch'),
        launchesCount: document.getElementById('launches-count'),
        launchesCountMobile: document.getElementById('launches-count-mobile'),
        
        // Planets elements
        planetsGrid: document.getElementById('planets-grid'),
        planetCards: document.querySelectorAll('.planet-card'),
        planetDetailName: document.getElementById('planet-detail-name'),
        planetDetailDescription: document.getElementById('planet-detail-details'),
        planetDetailImage: document.getElementById('planet-detail-image'),
        planetDistance: document.getElementById('planet-distance'),
        planetRadius: document.getElementById('planet-radius'),
        planetMass: document.getElementById('planet-mass'),
        planetDensity: document.getElementById('planet-density'),
        planetOrbitalPeriod: document.getElementById('planet-orbital-period'),
        planetRotation: document.getElementById('planet-rotation'),
        planetMoons: document.getElementById('planet-moons'),
        planetGravity: document.getElementById('planet-gravity'),
        planetDiscoverer: document.getElementById('planet-discoverer'),
        planetDiscoveryDate: document.getElementById('planet-discovery-date'),
        planetBodyType: document.getElementById('planet-body-type'),
        planetVolume: document.getElementById('planet-volume'),
        planetPerihelion: document.getElementById('planet-perihelion'),
        planetAphelion: document.getElementById('planet-aphelion'),
        planetEccentricity: document.getElementById('planet-eccentricity'),
        planetInclination: document.getElementById('planet-inclination'),
        planetAxialTilt: document.getElementById('planet-axial-tilt'),
        planetTemp: document.getElementById('planet-temp'),
        planetEscape: document.getElementById('planet-escape'),
        planetFacts: document.getElementById('planet-facts'),
        planetComparisonTbody: document.getElementById('planet-comparison-tbody')
    };
    
    // ========== UTILITY FUNCTIONS ==========
    const utils = {
        formatDate: (dateString) => {
            const date = new Date(dateString);
            return date.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
        },
        
        formatDateTime: (dateString) => {
            const date = new Date(dateString);
            return {
                date: date.toLocaleDateString('en-US', { 
                    weekday: 'long',
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                }),
                time: date.toLocaleTimeString('en-US', { 
                    hour: '2-digit', 
                    minute: '2-digit',
                    timeZoneName: 'short'
                })
            };
        },
        
        showNotification: (message, type = 'info') => {
            const colors = {
                info: 'bg-blue-500',
                success: 'bg-green-500',
                warning: 'bg-yellow-500',
                error: 'bg-red-500'
            };
            
            const notification = document.createElement('div');
            notification.className = `fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg text-white ${colors[type]} transition-all duration-300 transform translate-x-full`;
            notification.innerHTML = `
                <div class="flex items-center">
                    <i class="fas ${type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'} mr-3"></i>
                    <span>${message}</span>
                </div>
            `;
            
            document.body.appendChild(notification);
            
            // Animate in
            setTimeout(() => {
                notification.classList.remove('translate-x-full');
            }, 10);
            
            // Remove after 4 seconds
            setTimeout(() => {
                notification.classList.add('translate-x-full');
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.parentNode.removeChild(notification);
                    }
                }, 300);
            }, 4000);
        },
        
        debounce: (func, delay) => {
            let timeout;
            return function(...args) {
                clearTimeout(timeout);
                timeout = setTimeout(() => func.apply(this, args), delay);
            };
        }
    };
    
    // ========== SIDEBAR & NAVIGATION ==========
    function initNavigation() {
        // Mobile sidebar toggle
        if (elements.sidebarToggle && elements.sidebar) {
            elements.sidebarToggle.addEventListener('click', () => {
                elements.sidebar.classList.toggle('sidebar-open');
                document.body.style.overflow = elements.sidebar.classList.contains('sidebar-open') ? 'hidden' : '';
            });
        }
        
        // Navigation between sections
        elements.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                
                // Update active nav link
                elements.navLinks.forEach(l => {
                    l.classList.remove('bg-blue-500/10', 'text-blue-400');
                    l.classList.add('text-slate-300', 'hover:bg-slate-800');
                });
                link.classList.add('bg-blue-500/10', 'text-blue-400');
                link.classList.remove('text-slate-300', 'hover:bg-slate-800');
                
                // Show selected section
                const sectionId = link.getAttribute('data-section');
                elements.sections.forEach(section => {
                    section.classList.add('hidden');
                });
                
                const targetSection = document.getElementById(sectionId);
                if (targetSection) {
                    targetSection.classList.remove('hidden');
                    state.currentSection = sectionId;
                    
                    // Load section data
                    switch(sectionId) {
                        case 'today-in-space':
                            loadAPOD();
                            break;
                        case 'launches':
                            loadLaunches();
                            break;
                        case 'planets':
                            loadPlanets();
                            break;
                    }
                }
                
                // Close sidebar on mobile
                if (window.innerWidth < 1024) {
                    elements.sidebar.classList.remove('sidebar-open');
                    document.body.style.overflow = '';
                }
            });
        });
        
        // Close sidebar when clicking outside on mobile
        document.addEventListener('click', (e) => {
            if (window.innerWidth < 1024 && 
                elements.sidebar.classList.contains('sidebar-open') &&
                !elements.sidebar.contains(e.target) &&
                !elements.sidebarToggle.contains(e.target)) {
                elements.sidebar.classList.remove('sidebar-open');
                document.body.style.overflow = '';
            }
        });
    }
    
    // ========== TODAY IN SPACE - NASA APOD API ==========
    async function loadAPOD(date = null) {
        try {
            // Show loading
            if (elements.apodLoading) elements.apodLoading.classList.remove('hidden');
            if (elements.apodImage) elements.apodImage.classList.add('hidden');
            
            // Build API URL
            let url = `${API_CONFIG.NASA_APOD.baseUrl}?api_key=${API_CONFIG.NASA_APOD.apiKey}&thumbs=true`;
            if (date) {
                url += `&date=${date}`;
            }
            
            const response = await fetch(url);
            if (!response.ok) throw new Error(`NASA API error: ${response.status}`);
            
            const data = await response.json();
            
            // Update UI with APOD data
            updateAPODUI(data);
            
        } catch (error) {
            console.error('Error loading APOD:', error);
            utils.showNotification('Failed to load Astronomy Picture of the Day', 'error');
            
            // Fallback to static data
            if (elements.apodLoading) elements.apodLoading.classList.add('hidden');
            if (elements.apodImage) {
                elements.apodImage.src = 'https://apod.nasa.gov/apod/image/2512/AS17-149-22859-2v2SmlWmk1024.jpg';
                elements.apodImage.alt = 'Apollo 17\'s Moonship - Fallback Image';
                elements.apodImage.classList.remove('hidden');
            }
        }
    }
    
    function updateAPODUI(data) {
        // Update title and explanation
        if (elements.apodTitle) elements.apodTitle.textContent = data.title;
        if (elements.apodExplanation) elements.apodExplanation.textContent = data.explanation;
        
        // Format and display date
        const formattedDate = utils.formatDate(data.date);
        if (elements.apodDate) elements.apodDate.textContent = `Astronomy Picture of the Day - ${formattedDate}`;
        if (elements.apodDateDetail) elements.apodDateDetail.innerHTML = `<i class="far fa-calendar mr-2"></i>${formattedDate}`;
        if (elements.apodDateInfo) elements.apodDateInfo.textContent = formattedDate;
        
        // Media type
        if (elements.apodMediaType) {
            elements.apodMediaType.textContent = data.media_type === 'video' ? 'Video' : 'Image';
        }
        
        // Handle image or video
        if (data.media_type === 'image') {
            if (elements.apodImage) {
                elements.apodImage.src = data.url;
                elements.apodImage.alt = data.title;
                elements.apodImage.onload = () => {
                    elements.apodImage.classList.remove('hidden');
                    if (elements.apodLoading) elements.apodLoading.classList.add('hidden');
                };
            }
        } else if (data.media_type === 'video') {
            if (elements.apodImage) {
                elements.apodImage.src = data.thumbnail_url || 'https://apod.nasa.gov/apod/image/2512/placeholder.jpg';
                elements.apodImage.alt = `Video thumbnail: ${data.title}`;
                elements.apodImage.classList.remove('hidden');
                if (elements.apodLoading) elements.apodLoading.classList.add('hidden');
            }
        }
        
        // Copyright
        if (elements.apodCopyright) {
            if (data.copyright) {
                elements.apodCopyright.textContent = `© ${data.copyright}`;
                elements.apodCopyright.classList.remove('hidden');
            } else {
                elements.apodCopyright.classList.add('hidden');
            }
        }
    }
    
    function initAPODControls() {
        if (elements.apodDateInput && elements.loadDateBtn) {
            // Set max date to today
            elements.apodDateInput.max = API_CONFIG.NASA_APOD.defaultDate;
            elements.apodDateInput.value = API_CONFIG.NASA_APOD.defaultDate;
            
            // Load date button
            elements.loadDateBtn.addEventListener('click', () => {
                const selectedDate = elements.apodDateInput.value;
                if (selectedDate) {
                    loadAPOD(selectedDate);
                }
            });
            
            // Today button
            if (elements.todayApodBtn) {
                elements.todayApodBtn.addEventListener('click', () => {
                    elements.apodDateInput.value = API_CONFIG.NASA_APOD.defaultDate;
                    loadAPOD();
                });
            }
        }
    }
    
    // ========== LAUNCHES - SPACEDEVS API ==========
    async function loadLaunches() {
        try {
            // Show loading state
            if (elements.launchesGrid) {
                elements.launchesGrid.innerHTML = `
                    <div class="col-span-full flex flex-col items-center justify-center h-64">
                        <i class="fas fa-spinner fa-spin text-4xl text-blue-400 mb-4"></i>
                        <p class="text-slate-400">Loading upcoming launches...</p>
                    </div>
                `;
            }
            
            // Fetch upcoming launches from SpaceDevs API
            const response = await fetch(`${API_CONFIG.SPACEDEVS_LAUNCHES.upcomingUrl}?limit=10&ordering=net`);
            if (!response.ok) throw new Error(`SpaceDevs API error: ${response.status}`);
            
            const data = await response.json();
            
            // Update launches count
            if (elements.launchesCount && elements.launchesCountMobile) {
                const count = data.count > 99 ? '99+' : data.count;
                elements.launchesCount.textContent = `${count} Launches`;
                elements.launchesCountMobile.textContent = count;
            }
            
            // Update featured launch and grid
            updateLaunchesUI(data.results);
            
        } catch (error) {
            console.error('Error loading launches:', error);
            utils.showNotification('Failed to load launch data', 'error');
            
            // Fallback UI
            if (elements.launchesCount && elements.launchesCountMobile) {
                elements.launchesCount.textContent = '10 Launches';
                elements.launchesCountMobile.textContent = '10';
            }
        }
    }
    
    function updateLaunchesUI(launches) {
        if (!launches || launches.length === 0) {
            if (elements.launchesGrid) {
                elements.launchesGrid.innerHTML = `
                    <div class="col-span-full text-center py-12">
                        <i class="fas fa-rocket text-5xl text-slate-700 mb-4"></i>
                        <p class="text-slate-400">No upcoming launches found</p>
                    </div>
                `;
            }
            return;
        }
        
        // Update featured launch (first launch)
        if (launches[0]) {
            updateFeaturedLaunch(launches[0]);
        }
        
        // Update launches grid (skip first one as it's featured)
        if (elements.launchesGrid) {
            elements.launchesGrid.innerHTML = '';
            launches.slice(1, 7).forEach(launch => {
                elements.launchesGrid.appendChild(createLaunchCard(launch));
            });
        }
    }
    
    function updateFeaturedLaunch(launch) {
        if (!elements.featuredLaunch) return;
        
        // Update featured launch content
        const featuredContent = elements.featuredLaunch.querySelector('.featured-content');
        if (featuredContent) {
            const dateTime = utils.formatDateTime(launch.net);
            
            featuredContent.innerHTML = `
                <div class="flex items-center gap-3 mb-4">
                    <span class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2">
                        <i class="fas fa-star"></i>
                        Featured Launch
                    </span>
                    <span class="px-4 py-1.5 bg-yellow-500/20 text-yellow-400 rounded-full text-sm font-semibold">
                        ${launch.status?.abbrev || 'TBC'}
                    </span>
                </div>
                
                <h3 class="text-3xl font-bold mb-3 leading-tight">${launch.name}</h3>
                
                <div class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400">
                    <div class="flex items-center gap-2">
                        <i class="fas fa-building"></i>
                        <span>${launch.launch_service_provider?.name || 'Unknown Agency'}</span>
                    </div>
                    <div class="flex items-center gap-2">
                        <i class="fas fa-rocket"></i>
                        <span>${launch.rocket?.configuration?.full_name || 'Unknown Rocket'}</span>
                    </div>
                </div>
                
                <div class="grid xl:grid-cols-2 gap-4 mb-6">
                    <div class="bg-slate-900/50 rounded-xl p-4">
                        <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                            <i class="fas fa-calendar"></i>
                            Launch Date
                        </p>
                        <p class="font-semibold">${dateTime.date}</p>
                    </div>
                    <div class="bg-slate-900/50 rounded-xl p-4">
                        <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                            <i class="fas fa-clock"></i>
                            Launch Time
                        </p>
                        <p class="font-semibold">${dateTime.time}</p>
                    </div>
                    <div class="bg-slate-900/50 rounded-xl p-4">
                        <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                            <i class="fas fa-map-marker-alt"></i>
                            Location
                        </p>
                        <p class="font-semibold text-sm">${launch.pad?.location?.name || 'Unknown Location'}</p>
                    </div>
                    <div class="bg-slate-900/50 rounded-xl p-4">
                        <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                            <i class="fas fa-globe"></i>
                            Country
                        </p>
                        <p class="font-semibold">${launch.pad?.location?.country_code || 'Unknown'}</p>
                    </div>
                </div>
                
                <p class="text-slate-300 leading-relaxed mb-6">
                    ${launch.mission?.description || 'No description available.'}
                </p>
            `;
        }
    }
    
    function createLaunchCard(launch) {
        const card = document.createElement('div');
        card.className = 'bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer';
        
        const dateTime = utils.formatDateTime(launch.net);
        const status = launch.status?.abbrev || 'TBD';
        const statusColor = status === 'Go' ? 'green' : status === 'TBC' ? 'yellow' : 'blue';
        
        card.innerHTML = `
            <div class="relative h-48 bg-slate-900/50 flex items-center justify-center">
                <i class="fas fa-rocket text-5xl text-slate-700"></i>
                <div class="absolute top-3 right-3">
                    <span class="px-3 py-1 bg-${statusColor}-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold">
                        ${status}
                    </span>
                </div>
            </div>
            
            <div class="p-5">
                <div class="mb-3">
                    <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
                        ${launch.name}
                    </h4>
                    <p class="text-sm text-slate-400 flex items-center gap-2">
                        <i class="fas fa-building text-xs"></i>
                        ${launch.launch_service_provider?.name || 'Unknown Agency'}
                    </p>
                </div>
                
                <div class="space-y-2 mb-4">
                    <div class="flex items-center gap-2 text-sm">
                        <i class="fas fa-calendar text-slate-500 w-4"></i>
                        <span class="text-slate-300">${dateTime.date.split(',')[1]?.trim() || 'TBD'}</span>
                    </div>
                    <div class="flex items-center gap-2 text-sm">
                        <i class="fas fa-clock text-slate-500 w-4"></i>
                        <span class="text-slate-300">${dateTime.time}</span>
                    </div>
                    <div class="flex items-center gap-2 text-sm">
                        <i class="fas fa-rocket text-slate-500 w-4"></i>
                        <span class="text-slate-300">${launch.rocket?.configuration?.name || 'Unknown'}</span>
                    </div>
                    <div class="flex items-center gap-2 text-sm">
                        <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                        <span class="text-slate-300 line-clamp-1">${launch.pad?.location?.name || 'Location TBD'}</span>
                    </div>
                </div>
                
                <div class="flex items-center gap-2 pt-4 border-t border-slate-700">
                    <button class="view-details-btn flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold">
                        Details
                    </button>
                    <button class="favorite-btn px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
                        <i class="${state.favoriteLaunches.includes(launch.id) ? 'fas text-red-400' : 'far'} fa-heart"></i>
                    </button>
                </div>
            </div>
        `;
        
        // Add event listeners
        const detailsBtn = card.querySelector('.view-details-btn');
        const favoriteBtn = card.querySelector('.favorite-btn');
        const heartIcon = favoriteBtn?.querySelector('.fa-heart');
        
        if (detailsBtn) {
            detailsBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                showLaunchDetails(launch);
            });
        }
        
        if (favoriteBtn && heartIcon) {
            favoriteBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                toggleFavoriteLaunch(launch.id, heartIcon);
            });
        }
        
        card.addEventListener('click', () => {
            showLaunchDetails(launch);
        });
        
        return card;
    }
    
    function toggleFavoriteLaunch(launchId, heartIcon) {
        const index = state.favoriteLaunches.indexOf(launchId);
        
        if (index === -1) {
            state.favoriteLaunches.push(launchId);
            heartIcon.classList.remove('far');
            heartIcon.classList.add('fas', 'text-red-400');
            utils.showNotification('Launch added to favorites', 'success');
        } else {
            state.favoriteLaunches.splice(index, 1);
            heartIcon.classList.remove('fas', 'text-red-400');
            heartIcon.classList.add('far');
            utils.showNotification('Launch removed from favorites', 'info');
        }
        
        localStorage.setItem('favoriteLaunches', JSON.stringify(state.favoriteLaunches));
    }
    
    function showLaunchDetails(launch) {
        // In a real app, this would open a modal
        const details = `
Name: ${launch.name}
Date: ${utils.formatDateTime(launch.net).date}
Time: ${utils.formatDateTime(launch.net).time}
Rocket: ${launch.rocket?.configuration?.full_name || 'Unknown'}
Location: ${launch.pad?.location?.name || 'Unknown'}
Status: ${launch.status?.name || 'Unknown'}
${launch.mission?.description ? `\nMission: ${launch.mission.description}` : ''}
        `.trim();
        
        alert(`🚀 Launch Details\n\n${details}`);
    }
    
    // ========== PLANETS - SOLAR SYSTEM API ==========
    async function loadPlanets() {
        try {
            // Fetch all celestial bodies
            const response = await fetch(API_CONFIG.SOLAR_SYSTEM.baseUrl);
            if (!response.ok) throw new Error(`Solar System API error: ${response.status}`);
            
            const data = await response.json();
            
            // Filter for planets only
            const planets = data.bodies.filter(body => 
                body.isPlanet && 
                ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune']
                .includes(body.englishName.toLowerCase())
            );
            
            // Sort by distance from sun
            planets.sort((a, b) => a.semimajorAxis - b.semimajorAxis);
            
            // Initialize planet interactions
            initPlanetInteractions(planets);
            
            // Set Earth as default
            const earth = planets.find(p => p.englishName.toLowerCase() === 'earth');
            if (earth) {
                updatePlanetDetails(earth);
            }
            
            // Update comparison table
            updatePlanetComparisonTable(planets);
            
        } catch (error) {
            console.error('Error loading planets:', error);
            utils.showNotification('Failed to load planets data', 'error');
            
            // Fallback to static data
            if (elements.planetCards) {
                elements.planetCards.forEach(card => {
                    card.addEventListener('click', () => {
                        const planetId = card.getAttribute('data-planet-id');
                        showPlanetFallbackDetails(planetId);
                    });
                });
            }
            
            showPlanetFallbackDetails('mars');
        }
    }
    
    function initPlanetInteractions(planets) {
        if (!elements.planetCards) return;
        
        elements.planetCards.forEach(card => {
            card.addEventListener('click', () => {
                const planetId = card.getAttribute('data-planet-id');
                const planet = planets.find(p => 
                    p.englishName.toLowerCase() === planetId.toLowerCase()
                );
                
                if (planet) {
                    updatePlanetDetails(planet);
                }
            });
        });
    }
    
    function updatePlanetDetails(planet) {
        // Update all planet detail elements
        const updateElement = (id, value, isImage = false) => {
            const element = document.getElementById(id);
            if (element) {
                if (isImage) {
                    element.src = value;
                    element.alt = `${planet.englishName} planet`;
                } else {
                    element.textContent = value;
                }
            }
        };
        
        // Basic info
        updateElement('planet-detail-name', planet.englishName);
        updateElement('planet-detail-description', 
            planet.bodyType === 'Planet' ? 
            `Planet ${planet.englishName}. ${planet.discoveredBy ? `Discovered by ${planet.discoveredBy} in ${planet.discoveryDate}.` : 'Known since antiquity.'}` :
            planet.englishName
        );
        updateElement('planet-detail-image', `./images/${planet.englishName.toLowerCase()}.png`, true);
        
        // Physical characteristics
        updateElement('planet-distance', planet.semimajorAxis ? 
            `${(planet.semimajorAxis / 149597870.7).toFixed(2)} AU (${(planet.semimajorAxis / 1000000).toFixed(1)}M km)` : 
            'N/A'
        );
        updateElement('planet-radius', planet.equaRadius ? 
            `${planet.equaRadius.toFixed(0)} km` : 'N/A'
        );
        updateElement('planet-mass', planet.mass ? 
            `${planet.mass.massValue.toFixed(2)} × 10^${planet.mass.massExponent} kg` : 'N/A'
        );
        updateElement('planet-density', planet.density ? 
            `${planet.density.toFixed(2)} g/cm³` : 'N/A'
        );
        updateElement('planet-gravity', planet.gravity ? 
            `${planet.gravity.toFixed(2)} m/s²` : 'N/A'
        );
        
        // Orbital characteristics
        updateElement('planet-orbital-period', planet.sideralOrbit ? 
            `${planet.sideralOrbit.toFixed(2)} days` : 'N/A'
        );
        updateElement('planet-rotation', planet.sideralRotation ? 
            `${planet.sideralRotation.toFixed(2)} hours` : 'N/A'
        );
        updateElement('planet-moons', planet.moons ? planet.moons.length : '0');
        
        // Discovery info
        updateElement('planet-discoverer', planet.discoveredBy || 'Known since antiquity');
        updateElement('planet-discovery-date', planet.discoveryDate || 'Ancient times');
        updateElement('planet-body-type', planet.bodyType || 'Planet');
        updateElement('planet-volume', planet.vol ? 
            `${(planet.vol / 1e9).toFixed(2)} × 10^9 km³` : 'N/A'
        );
        
        // Advanced orbital data
        updateElement('planet-perihelion', planet.perihelion ? 
            `${(planet.perihelion / 1000000).toFixed(1)}M km` : 'N/A'
        );
        updateElement('planet-aphelion', planet.aphelion ? 
            `${(planet.aphelion / 1000000).toFixed(1)}M km` : 'N/A'
        );
        updateElement('planet-eccentricity', planet.eccentricity ? 
            planet.eccentricity.toFixed(5) : 'N/A'
        );
        updateElement('planet-inclination', planet.inclination ? 
            `${planet.inclination.toFixed(2)}°` : 'N/A'
        );
        updateElement('planet-axial-tilt', planet.axialTilt ? 
            `${planet.axialTilt.toFixed(2)}°` : 'N/A'
        );
        updateElement('planet-temp', planet.avgTemp ? 
            `${(planet.avgTemp - 273.15).toFixed(1)}°C (${planet.avgTemp}K)` : 'N/A'
        );
        updateElement('planet-escape', planet.escape ? 
            `${(planet.escape / 1000).toFixed(2)} km/s` : 'N/A'
        );
        
        // Update facts list
        if (elements.planetFacts) {
            const facts = [
                `Mass: ${planet.mass ? `${planet.mass.massValue.toFixed(2)} × 10^${planet.mass.massExponent} kg` : 'N/A'}`,
                `Surface gravity: ${planet.gravity ? `${planet.gravity.toFixed(2)} m/s²` : 'N/A'}`,
                `Density: ${planet.density ? `${planet.density.toFixed(2)} g/cm³` : 'N/A'}`,
                `Axial tilt: ${planet.axialTilt ? `${planet.axialTilt.toFixed(2)}°` : 'N/A'}`,
                `Orbital period: ${planet.sideralOrbit ? `${planet.sideralOrbit.toFixed(2)} days` : 'N/A'}`,
                `Number of moons: ${planet.moons ? planet.moons.length : '0'}`
            ];
            
            elements.planetFacts.innerHTML = facts.map(fact => `
                <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300">${fact}</span>
                </li>
            `).join('');
        }
    }
    
    function updatePlanetComparisonTable(planets) {
        if (!elements.planetComparisonTbody) return;
        
        const planetTypes = {
            'mercury': 'Terrestrial',
            'venus': 'Terrestrial',
            'earth': 'Terrestrial',
            'mars': 'Terrestrial',
            'jupiter': 'Gas Giant',
            'saturn': 'Gas Giant',
            'uranus': 'Ice Giant',
            'neptune': 'Ice Giant'
        };
        
        const typeColors = {
            'Terrestrial': 'bg-orange-500/50 text-orange-200',
            'Gas Giant': 'bg-purple-500/50 text-purple-200',
            'Ice Giant': 'bg-blue-500/50 text-blue-200'
        };
        
        const sortedPlanets = planets.sort((a, b) => a.semimajorAxis - b.semajorAxis);
        
        elements.planetComparisonTbody.innerHTML = sortedPlanets.map(planet => {
            const planetType = planetTypes[planet.englishName.toLowerCase()] || 'Unknown';
            const typeColor = typeColors[planetType] || 'bg-slate-500/50 text-slate-200';
            
            return `
                <tr class="hover:bg-slate-800/30 transition-colors">
                    <td class="px-4 md:px-6 py-3 md:py-4 sticky left-0 bg-slate-800 z-10">
                        <div class="flex items-center space-x-2 md:space-x-3">
                            <div class="w-6 h-6 md:w-8 md:h-8 rounded-full flex-shrink-0" style="background-color: ${getPlanetColor(planet.englishName)}"></div>
                            <span class="font-semibold text-sm md:text-base whitespace-nowrap">${planet.englishName}</span>
                        </div>
                    </td>
                    <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">
                        ${planet.semimajorAxis ? (planet.semimajorAxis / 149597870.7).toFixed(2) : 'N/A'}
                    </td>
                    <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">
                        ${planet.equaRadius ? planet.equaRadius.toFixed(0) : 'N/A'}
                    </td>
                    <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">
                        ${planet.mass ? (planet.mass.massValue * Math.pow(10, planet.mass.massExponent - 24)).toFixed(3) : 'N/A'}
                    </td>
                    <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">
                        ${planet.sideralOrbit ? (planet.sideralOrbit / 365.25).toFixed(1) + ' years' : 'N/A'}
                    </td>
                    <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">
                        ${planet.moons ? planet.moons.length : '0'}
                    </td>
                    <td class="px-4 md:px-6 py-3 md:py-4 whitespace-nowrap">
                        <span class="px-2 py-1 rounded text-xs ${typeColor}">
                            ${planetType}
                        </span>
                    </td>
                </tr>
            `;
        }).join('');
    }
    
    function getPlanetColor(planetName) {
        const colors = {
            'mercury': '#eab308',
            'venus': '#f97316',
            'earth': '#3b82f6',
            'mars': '#ef4444',
            'jupiter': '#fb923c',
            'saturn': '#facc15',
            'uranus': '#06b6d4',
            'neptune': '#2563eb'
        };
        return colors[planetName.toLowerCase()] || '#94a3b8';
    }
    
    function showPlanetFallbackDetails(planetId) {
        // Fallback data for when API fails
        const fallbackData = {
            'mercury': {
                name: 'Mercury',
                description: 'The smallest and innermost planet in the Solar System.',
                distance: '0.39 AU',
                radius: '2,440 km',
                mass: '3.30 × 10²³ kg',
                gravity: '3.7 m/s²',
                moons: '0'
            },
            'venus': {
                name: 'Venus',
                description: 'Second planet from the Sun, named after the Roman goddess of love and beauty.',
                distance: '0.72 AU',
                radius: '6,052 km',
                mass: '4.87 × 10²⁴ kg',
                gravity: '8.87 m/s²',
                moons: '0'
            },
            'earth': {
                name: 'Earth',
                description: 'Third planet from the Sun and the only known planet to harbor life.',
                distance: '1.00 AU',
                radius: '6,371 km',
                mass: '5.97 × 10²⁴ kg',
                gravity: '9.8 m/s²',
                moons: '1'
            },
            'mars': {
                name: 'Mars',
                description: 'The fourth planet from the Sun and the second-smallest planet.',
                distance: '1.52 AU',
                radius: '3,390 km',
                mass: '6.42 × 10²³ kg',
                gravity: '3.71 m/s²',
                moons: '2'
            },
            'jupiter': {
                name: 'Jupiter',
                description: 'The fifth planet from the Sun and the largest in the Solar System.',
                distance: '5.20 AU',
                radius: '69,911 km',
                mass: '1.90 × 10²⁷ kg',
                gravity: '24.79 m/s²',
                moons: '79'
            },
            'saturn': {
                name: 'Saturn',
                description: 'The sixth planet from the Sun and the second-largest.',
                distance: '9.58 AU',
                radius: '58,232 km',
                mass: '5.68 × 10²⁶ kg',
                gravity: '10.44 m/s²',
                moons: '82'
            },
            'uranus': {
                name: 'Uranus',
                description: 'The seventh planet from the Sun and has the third-largest planetary radius.',
                distance: '19.22 AU',
                radius: '25,362 km',
                mass: '8.68 × 10²⁵ kg',
                gravity: '8.69 m/s²',
                moons: '27'
            },
            'neptune': {
                name: 'Neptune',
                description: 'The eighth and farthest-known Solar planet from the Sun.',
                distance: '30.05 AU',
                radius: '24,622 km',
                mass: '1.02 × 10²⁶ kg',
                gravity: '11.15 m/s²',
                moons: '14'
            }
        };
        
        const planet = fallbackData[planetId] || fallbackData.earth;
        
        // Update basic elements
        if (elements.planetDetailName) elements.planetDetailName.textContent = planet.name;
        if (elements.planetDetailDescription) elements.planetDetailDescription.textContent = planet.description;
        if (elements.planetDetailImage) elements.planetDetailImage.src = `./images/${planetId}.png`;
        if (elements.planetDistance) elements.planetDistance.textContent = planet.distance;
        if (elements.planetRadius) elements.planetRadius.textContent = planet.radius;
        if (elements.planetMass) elements.planetMass.textContent = planet.mass;
        if (elements.planetGravity) elements.planetGravity.textContent = planet.gravity;
        if (elements.planetMoons) elements.planetMoons.textContent = planet.moons;
    }
    
    // ========== FAVORITES SYSTEM ==========
    function initFavorites() {
        // Heart icon click handler
        document.addEventListener('click', function(e) {
            if (e.target.classList.contains('fa-heart')) {
                const heart = e.target;
                heart.classList.toggle('far');
                heart.classList.toggle('fas');
                heart.classList.toggle('text-red-400');
                
                // Show notification
                if (heart.classList.contains('fas')) {
                    utils.showNotification('Added to favorites', 'success');
                } else {
                    utils.showNotification('Removed from favorites', 'info');
                }
            }
        });
    }
    
    // ========== INITIALIZATION ==========
    function init() {
        console.log('🌌 Initializing COSMOS Dashboard...');
        
        // Initialize navigation
        initNavigation();
        
        // Initialize APOD controls
        initAPODControls();
        
        // Initialize favorites system
        initFavorites();
        
        // Load initial data for current section
        switch(state.currentSection) {
            case 'today-in-space':
                loadAPOD();
                break;
            case 'launches':
                loadLaunches();
                break;
            case 'planets':
                loadPlanets();
                break;
        }
        
        // Window resize handler
        window.addEventListener('resize', utils.debounce(() => {
            if (window.innerWidth >= 1024 && elements.sidebar) {
                elements.sidebar.classList.remove('sidebar-open');
                document.body.style.overflow = '';
            }
        }, 250));
        
        // Show welcome message
        setTimeout(() => {
            utils.showNotification('Welcome to COSMOS Space Dashboard! 🚀', 'success');
        }, 1000);
        
        console.log('✅ COSMOS Dashboard initialized successfully');
    }
    
    // Start the application
    init();
});