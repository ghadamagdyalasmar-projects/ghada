// ============================================
// COSMOS SPACE DASHBOARD - JavaScript
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // ========== Global Variables ==========
    const API_KEYS = {
        NASA_APOD: 'DEMO_KEY', // يمكن استبداله بمفتاح حقيقي من https://api.nasa.gov/
        SPACEDEVS_LAUNCHES: null // لا يحتاج لمفتاح للـ API المجاني
    };
    
    // ========== DOM Elements ==========
    const sidebar = document.getElementById('sidebar');
    const sidebarToggle = document.getElementById('sidebar-toggle');
    const navLinks = document.querySelectorAll('.nav-link');
    const appSections = document.querySelectorAll('.app-section');
    
    // ========== Sidebar & Navigation ==========
    function initNavigation() {
        // Toggle sidebar on mobile
        sidebarToggle.addEventListener('click', function() {
            sidebar.classList.toggle('sidebar-open');
        });
        
        // Close sidebar when clicking on overlay (if exists)
        const overlay = document.querySelector('.sidebar-overlay');
        if (overlay) {
            overlay.addEventListener('click', function() {
                sidebar.classList.remove('sidebar-open');
            });
        }
        
        // Navigation between sections
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Remove active class from all links
                navLinks.forEach(l => {
                    l.classList.remove('bg-blue-500/10', 'text-blue-400');
                    l.classList.add('text-slate-300', 'hover:bg-slate-800');
                });
                
                // Add active class to clicked link
                this.classList.remove('text-slate-300', 'hover:bg-slate-800');
                this.classList.add('bg-blue-500/10', 'text-blue-400');
                
                // Hide all sections
                appSections.forEach(section => {
                    section.classList.add('hidden');
                });
                
                // Show target section
                const targetSection = this.getAttribute('data-section');
                const targetElement = document.getElementById(targetSection);
                if (targetElement) {
                    targetElement.classList.remove('hidden');
                    
                    // Load data based on section
                    switch(targetSection) {
                        case 'today-in-space':
                            loadTodaysAPOD();
                            break;
                        case 'launches':
                            loadUpcomingLaunches();
                            break;
                        case 'planets':
                            loadPlanetsData();
                            break;
                    }
                }
                
                // Close sidebar on mobile after selection
                if (window.innerWidth < 1024) {
                    sidebar.classList.remove('sidebar-open');
                }
            });
        });
    }
    
    // ========== TODAY IN SPACE SECTION ==========
    // NASA APOD API
    async function loadTodaysAPOD(date = null) {
        const loadingEl = document.getElementById('apod-loading');
        const imageEl = document.getElementById('apod-image');
        const titleEl = document.getElementById('apod-title');
        const explanationEl = document.getElementById('apod-explanation');
        const dateEl = document.getElementById('apod-date');
        const dateDetailEl = document.getElementById('apod-date-detail');
        const dateInfoEl = document.getElementById('apod-date-info');
        const mediaTypeEl = document.getElementById('apod-media-type');
        const copyrightEl = document.getElementById('apod-copyright');
        
        // Show loading
        if (loadingEl) loadingEl.classList.remove('hidden');
        if (imageEl) imageEl.classList.add('hidden');
        
        try {
            let apiUrl = `https://api.nasa.gov/planetary/apod?api_key=${API_KEYS.NASA_APOD}&thumbs=true`;
            
            if (date) {
                apiUrl += `&date=${date}`;
            }
            
            const response = await fetch(apiUrl);
            const data = await response.json();
            
            // Update DOM with APOD data
            if (titleEl) titleEl.textContent = data.title;
            if (explanationEl) explanationEl.textContent = data.explanation;
            
            // Format and display date
            const apodDate = new Date(data.date);
            const formattedDate = apodDate.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
            
            if (dateEl) dateEl.textContent = `Astronomy Picture of the Day - ${formattedDate}`;
            if (dateDetailEl) dateDetailEl.innerHTML = `<i class="far fa-calendar mr-2"></i>${formattedDate}`;
            if (dateInfoEl) dateInfoEl.textContent = formattedDate;
            
            // Media type and image
            if (mediaTypeEl) mediaTypeEl.textContent = data.media_type === 'video' ? 'Video' : 'Image';
            
            // Handle image/video
            if (data.media_type === 'image') {
                if (imageEl) {
                    imageEl.src = data.url;
                    imageEl.alt = data.title;
                    imageEl.onload = () => {
                        imageEl.classList.remove('hidden');
                        if (loadingEl) loadingEl.classList.add('hidden');
                    };
                    imageEl.onerror = () => {
                        imageEl.src = './images/placeholder.webp';
                        imageEl.classList.remove('hidden');
                        if (loadingEl) loadingEl.classList.add('hidden');
                    };
                }
            } else if (data.media_type === 'video') {
                // Handle video - replace image with iframe or show thumbnail
                if (imageEl) {
                    imageEl.src = data.thumbnail_url || './images/placeholder.webp';
                    imageEl.alt = `Video thumbnail: ${data.title}`;
                    imageEl.classList.remove('hidden');
                    if (loadingEl) loadingEl.classList.add('hidden');
                }
            }
            
            // Copyright information
            if (copyrightEl) {
                if (data.copyright) {
                    copyrightEl.textContent = `© ${data.copyright}`;
                    copyrightEl.classList.remove('hidden');
                } else {
                    copyrightEl.classList.add('hidden');
                }
            }
            
        } catch (error) {
            console.error('Error fetching APOD:', error);
            
            // Fallback to placeholder data
            if (titleEl) titleEl.textContent = 'The Rosette Nebula';
            if (explanationEl) explanationEl.textContent = 'The Rosette Nebula is a large spherical H II region located near one end of a giant molecular cloud in the Monoceros region of the Milky Way Galaxy.';
            if (imageEl) {
                imageEl.src = './images/placeholder.webp';
                imageEl.alt = 'Placeholder image';
                imageEl.classList.remove('hidden');
            }
            if (loadingEl) loadingEl.classList.add('hidden');
            
            // Show error notification
            showNotification('Failed to load today\'s image. Using placeholder data.', 'error');
        }
    }
    
    // Date picker functionality
    function initDatePicker() {
        const dateInput = document.getElementById('apod-date-input');
        const loadDateBtn = document.getElementById('load-date-btn');
        const todayBtn = document.getElementById('today-apod-btn');
        
        if (!dateInput || !loadDateBtn || !todayBtn) return;
        
        // Set max date to today
        const today = new Date().toISOString().split('T')[0];
        dateInput.max = today;
        dateInput.value = today;
        
        // Load date button
        loadDateBtn.addEventListener('click', function() {
            const selectedDate = dateInput.value;
            if (selectedDate) {
                loadTodaysAPOD(selectedDate);
            }
        });
        
        // Today button
        todayBtn.addEventListener('click', function() {
            dateInput.value = today;
            loadTodaysAPOD();
        });
        
        // Also load when date changes via input
        dateInput.addEventListener('change', function() {
            if (this.value) {
                loadTodaysAPOD(this.value);
            }
        });
    }
    
    // ========== LAUNCHES SECTION ==========
    // SpaceDevs API for upcoming launches
    async function loadUpcomingLaunches() {
        const launchesGrid = document.getElementById('launches-grid');
        const featuredLaunch = document.getElementById('featured-launch');
        const launchesCount = document.getElementById('launches-count');
        const launchesCountMobile = document.getElementById('launches-count-mobile');
        
        if (!launchesGrid) return;
        
        try {
            // Show loading state
            launchesGrid.innerHTML = `
                <div class="col-span-full flex justify-center items-center h-48">
                    <i class="fas fa-spinner fa-spin text-4xl text-blue-400"></i>
                    <span class="ml-3 text-slate-400">Loading launches...</span>
                </div>
            `;
            
            // Fetch upcoming launches from SpaceDevs API
            const response = await fetch('https://lldev.thespacedevs.com/2.2.0/launch/upcoming/?limit=10&ordering=net');
            const data = await response.json();
            
            // Update launches count
            if (data.count && launchesCount && launchesCountMobile) {
                const count = data.count > 99 ? '99+' : data.count;
                launchesCount.textContent = `${count} Launches`;
                launchesCountMobile.textContent = count;
            }
            
            // Clear loading
            launchesGrid.innerHTML = '';
            
            // Process and display launches
            if (data.results && data.results.length > 0) {
                // Set first launch as featured
                if (data.results[0] && featuredLaunch) {
                    updateFeaturedLaunch(data.results[0]);
                }
                
                // Create cards for other launches
                data.results.slice(1, 7).forEach(launch => {
                    const launchCard = createLaunchCard(launch);
                    launchesGrid.appendChild(launchCard);
                });
            } else {
                // No launches found
                launchesGrid.innerHTML = `
                    <div class="col-span-full text-center py-12">
                        <i class="fas fa-rocket text-5xl text-slate-700 mb-4"></i>
                        <p class="text-slate-400">No upcoming launches found</p>
                    </div>
                `;
            }
            
        } catch (error) {
            console.error('Error fetching launches:', error);
            
            // Fallback to static data
            launchesGrid.innerHTML = '';
            
            // Show error message
            showNotification('Failed to load live launch data. Showing static data.', 'warning');
            
            // Update count fallback
            if (launchesCount && launchesCountMobile) {
                launchesCount.textContent = '6 Launches';
                launchesCountMobile.textContent = '6';
            }
        }
    }
    
    function updateFeaturedLaunch(launch) {
        // Update featured launch section with actual data
        const featuredElement = document.querySelector('#featured-launch h3');
        const dateElement = document.querySelector('#featured-launch .bg-slate-900\\/50:nth-child(1) p.font-semibold');
        const timeElement = document.querySelector('#featured-launch .bg-slate-900\\/50:nth-child(2) p.font-semibold');
        const locationElement = document.querySelector('#featured-launch .bg-slate-900\\/50:nth-child(3) p.font-semibold');
        const countryElement = document.querySelector('#featured-launch .bg-slate-900\\/50:nth-child(4) p.font-semibold');
        
        if (featuredElement) {
            featuredElement.textContent = launch.name || 'Unknown Launch';
        }
        
        if (launch.net) {
            const launchDate = new Date(launch.net);
            const formattedDate = launchDate.toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
            const formattedTime = launchDate.toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
                timeZoneName: 'short'
            });
            
            if (dateElement) dateElement.textContent = formattedDate;
            if (timeElement) timeElement.textContent = formattedTime;
        }
        
        if (locationElement && launch.pad && launch.pad.location) {
            locationElement.textContent = `${launch.pad.location.name}, ${launch.pad.location.country}`;
        }
        
        if (countryElement && launch.pad && launch.pad.location) {
            countryElement.textContent = launch.pad.location.country;
        }
    }
    
    function createLaunchCard(launch) {
        const card = document.createElement('div');
        card.className = 'bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer';
        
        // Determine status badge
        let statusBadge = '';
        if (launch.status && launch.status.abbrev) {
            const status = launch.status.abbrev.toLowerCase();
            if (status === 'go') {
                statusBadge = '<span class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold">Go</span>';
            } else if (status === 'tbc') {
                statusBadge = '<span class="px-3 py-1 bg-yellow-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold">TBC</span>';
            } else {
                statusBadge = '<span class="px-3 py-1 bg-blue-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold">TBD</span>';
            }
        }
        
        // Format date and time
        let dateText = 'TBD';
        let timeText = 'TBD';
        if (launch.net) {
            const launchDate = new Date(launch.net);
            dateText = launchDate.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
            });
            timeText = launchDate.toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
                timeZoneName: 'short'
            });
        }
        
        // Get rocket name
        const rocketName = launch.rocket && launch.rocket.configuration ? 
            launch.rocket.configuration.full_name : 
            'Unknown Rocket';
        
        // Get location
        const location = launch.pad && launch.pad.location ? 
            `${launch.pad.location.name}, ${launch.pad.location.country}` : 
            'Location TBD';
        
        // Get agency
        const agency = launch.launch_service_provider ? 
            launch.launch_service_provider.name : 
            'Unknown Agency';
        
        card.innerHTML = `
            <div class="relative h-48 bg-slate-900/50 flex items-center justify-center">
                <i class="fas fa-rocket text-5xl text-slate-700"></i>
                <div class="absolute top-3 right-3">
                    ${statusBadge}
                </div>
            </div>
            <div class="p-5">
                <div class="mb-3">
                    <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
                        ${launch.name || 'Unknown Launch'}
                    </h4>
                    <p class="text-sm text-slate-400 flex items-center gap-2">
                        <i class="fas fa-building text-xs"></i>
                        ${agency}
                    </p>
                </div>
                <div class="space-y-2 mb-4">
                    <div class="flex items-center gap-2 text-sm">
                        <i class="fas fa-calendar text-slate-500 w-4"></i>
                        <span class="text-slate-300">${dateText}</span>
                    </div>
                    <div class="flex items-center gap-2 text-sm">
                        <i class="fas fa-clock text-slate-500 w-4"></i>
                        <span class="text-slate-300">${timeText}</span>
                    </div>
                    <div class="flex items-center gap-2 text-sm">
                        <i class="fas fa-rocket text-slate-500 w-4"></i>
                        <span class="text-slate-300">${rocketName}</span>
                    </div>
                    <div class="flex items-center gap-2 text-sm">
                        <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                        <span class="text-slate-300 line-clamp-1">${location}</span>
                    </div>
                </div>
                <div class="flex items-center gap-2 pt-4 border-t border-slate-700">
                    <button class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold">
                        Details
                    </button>
                    <button class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
                        <i class="far fa-heart"></i>
                    </button>
                </div>
            </div>
        `;
        
        // Add click event to details button
        const detailsBtn = card.querySelector('button:first-child');
        if (detailsBtn) {
            detailsBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                showLaunchDetails(launch);
            });
        }
        
        // Add click event to favorite button
        const favoriteBtn = card.querySelector('button:last-child');
        if (favoriteBtn) {
            favoriteBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                this.querySelector('i').classList.toggle('far');
                this.querySelector('i').classList.toggle('fas');
                this.querySelector('i').classList.toggle('text-red-400');
            });
        }
        
        return card;
    }
    
    function showLaunchDetails(launch) {
        // Create a modal or update a details section
        alert(`Launch Details:\n\nName: ${launch.name}\nDate: ${new Date(launch.net).toLocaleString()}\nRocket: ${launch.rocket?.configuration?.full_name || 'Unknown'}\n\nFull details would open in a modal.`);
    }
    
    // ========== PLANETS SECTION ==========
    // Solar System OpenData API
    async function loadPlanetsData() {
        const planetsGrid = document.getElementById('planets-grid');
        const planetCards = document.querySelectorAll('.planet-card');
        
        if (!planetsGrid) return;
        
        try {
            // Fetch planets data
            const response = await fetch('https://api.le-systeme-solaire.net/rest/bodies/');
            const data = await response.json();
            
            // Filter only planets (excluding sun, moons, etc.)
            const planets = data.bodies.filter(body => 
                body.isPlanet && 
                ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune']
                .includes(body.englishName.toLowerCase())
            );
            
            // Sort planets by distance from sun
            planets.sort((a, b) => a.semimajorAxis - b.semimajorAxis);
            
            // Add click events to planet cards
            planetCards.forEach(card => {
                card.addEventListener('click', function() {
                    const planetId = this.getAttribute('data-planet-id');
                    const planet = planets.find(p => 
                        p.englishName.toLowerCase() === planetId.toLowerCase()
                    );
                    
                    if (planet) {
                        updatePlanetDetails(planet);
                    }
                });
            });
            
            // Set Earth as default selected planet
            const earth = planets.find(p => p.englishName.toLowerCase() === 'earth');
            if (earth) {
                updatePlanetDetails(earth);
            }
            
        } catch (error) {
            console.error('Error fetching planets data:', error);
            
            // Fallback to static data
            showNotification('Failed to load planets data. Using static information.', 'warning');
            
            // Add click events to planet cards with fallback
            planetCards.forEach(card => {
                card.addEventListener('click', function() {
                    const planetId = this.getAttribute('data-planet-id');
                    showPlanetFallbackDetails(planetId);
                });
            });
            
            // Set Mars as default (from your HTML)
            showPlanetFallbackDetails('mars');
        }
    }
    
    function updatePlanetDetails(planet) {
        // Update all planet detail elements
        const elements = {
            'planet-detail-name': planet.englishName,
            'planet-detail-description': `Planet ${planet.englishName}. ${planet.isPlanet ? 'A planet in our solar system.' : 'Celestial body.'}`,
            'planet-detail-image': `./images/${planet.englishName.toLowerCase()}.png`,
            'planet-distance': `${planet.semimajorAxis ? (planet.semimajorAxis / 149597870.7).toFixed(2) + ' AU' : 'N/A'}`,
            'planet-radius': `${planet.equaRadius ? planet.equaRadius.toFixed(0) + ' km' : 'N/A'}`,
            'planet-mass': `${planet.mass ? formatScientificNotation(planet.mass.massValue, planet.mass.massExponent) + ' kg' : 'N/A'}`,
            'planet-density': `${planet.density ? planet.density.toFixed(2) + ' g/cm³' : 'N/A'}`,
            'planet-orbital-period': `${planet.sideralOrbit ? planet.sideralOrbit.toFixed(2) + ' days' : 'N/A'}`,
            'planet-rotation': `${planet.sideralRotation ? planet.sideralRotation.toFixed(2) + ' hours' : 'N/A'}`,
            'planet-moons': planet.moons ? planet.moons.length : '0',
            'planet-gravity': `${planet.gravity ? planet.gravity.toFixed(2) + ' m/s²' : 'N/A'}`,
            'planet-discoverer': planet.discoveredBy || 'Known since antiquity',
            'planet-discovery-date': planet.discoveryDate || 'Ancient times',
            'planet-body-type': planet.bodyType || 'Planet',
            'planet-volume': planet.vol ? formatVolume(planet.vol) : 'N/A',
            'planet-perihelion': `${planet.perihelion ? (planet.perihelion / 1000000).toFixed(1) + 'M km' : 'N/A'}`,
            'planet-aphelion': `${planet.aphelion ? (planet.aphelion / 1000000).toFixed(1) + 'M km' : 'N/A'}`,
            'planet-eccentricity': planet.eccentricity ? planet.eccentricity.toFixed(5) : 'N/A',
            'planet-inclination': planet.inclination ? planet.inclination.toFixed(2) + '°' : 'N/A',
            'planet-axial-tilt': planet.axialTilt ? planet.axialTilt.toFixed(2) + '°' : 'N/A',
            'planet-temp': planet.avgTemp ? planet.avgTemp + 'K' : 'N/A',
            'planet-escape': planet.escape ? (planet.escape / 1000).toFixed(2) + ' km/s' : 'N/A'
        };
        
        // Update each element
        Object.entries(elements).forEach(([id, value]) => {
            const element = document.getElementById(id);
            if (element) {
                if (id === 'planet-detail-image') {
                    element.src = value;
                    element.alt = `${planet.englishName} planet`;
                } else {
                    element.textContent = value;
                }
            }
        });
        
        // Update facts list
        const factsList = document.getElementById('planet-facts');
        if (factsList) {
            const facts = [
                `Mass: ${planet.mass ? formatScientificNotation(planet.mass.massValue, planet.mass.massExponent) + ' kg' : 'N/A'}`,
                `Surface gravity: ${planet.gravity ? planet.gravity.toFixed(2) + ' m/s²' : 'N/A'}`,
                `Density: ${planet.density ? planet.density.toFixed(2) + ' g/cm³' : 'N/A'}`,
                `Axial tilt: ${planet.axialTilt ? planet.axialTilt.toFixed(2) + '°' : 'N/A'}`
            ];
            
            factsList.innerHTML = facts.map(fact => `
                <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300">${fact}</span>
                </li>
            `).join('');
        }
    }
    
    function showPlanetFallbackDetails(planetId) {
        // Fallback planet data when API fails
        const planetData = {
            'mercury': {
                name: 'Mercury',
                description: 'Mercury is the smallest and innermost planet in the Solar System.',
                distance: '0.39 AU',
                radius: '2,440 km',
                mass: '3.30 × 10^23 kg'
            },
            'venus': {
                name: 'Venus',
                description: 'Venus is the second planet from the Sun and is Earth\'s closest planetary neighbor.',
                distance: '0.72 AU',
                radius: '6,052 km',
                mass: '4.87 × 10^24 kg'
            },
            'earth': {
                name: 'Earth',
                description: 'Earth is the third planet from the Sun and the only astronomical object known to harbor life.',
                distance: '1.00 AU',
                radius: '6,371 km',
                mass: '5.97 × 10^24 kg'
            },
            'mars': {
                name: 'Mars',
                description: 'Mars is the fourth planet from the Sun and the second-smallest planet in the Solar System.',
                distance: '1.52 AU',
                radius: '3,390 km',
                mass: '6.42 × 10^23 kg'
            },
            'jupiter': {
                name: 'Jupiter',
                description: 'Jupiter is the fifth planet from the Sun and the largest in the Solar System.',
                distance: '5.20 AU',
                radius: '69,911 km',
                mass: '1.90 × 10^27 kg'
            },
            'saturn': {
                name: 'Saturn',
                description: 'Saturn is the sixth planet from the Sun and the second-largest in the Solar System.',
                distance: '9.58 AU',
                radius: '58,232 km',
                mass: '5.68 × 10^26 kg'
            },
            'uranus': {
                name: 'Uranus',
                description: 'Uranus is the seventh planet from the Sun and has the third-largest planetary radius.',
                distance: '19.22 AU',
                radius: '25,362 km',
                mass: '8.68 × 10^25 kg'
            },
            'neptune': {
                name: 'Neptune',
                description: 'Neptune is the eighth and farthest-known Solar planet from the Sun.',
                distance: '30.05 AU',
                radius: '24,622 km',
                mass: '1.02 × 10^26 kg'
            }
        };
        
        const planet = planetData[planetId] || planetData['earth'];
        
        // Update basic details
        document.getElementById('planet-detail-name').textContent = planet.name;
        document.getElementById('planet-detail-description').textContent = planet.description;
        document.getElementById('planet-detail-image').src = `./images/${planetId}.png`;
        document.getElementById('planet-distance').textContent = planet.distance;
        document.getElementById('planet-radius').textContent = planet.radius;
        document.getElementById('planet-mass').textContent = planet.mass;
    }
    
    // Helper function to format scientific notation
    function formatScientificNotation(value, exponent) {
        return `${value} × 10^${exponent}`;
    }
    
    // Helper function to format volume
    function formatVolume(volume) {
        if (volume < 1e9) {
            return `${volume.toFixed(2)} km³`;
        } else {
            return `${(volume / 1e9).toFixed(2)} × 10^9 km³`;
        }
    }
    
    // ========== UTILITY FUNCTIONS ==========
    function showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `fixed top-4 right-4 z-50 px-4 py-3 rounded-lg shadow-lg transition-transform transform translate-x-full ${
            type === 'error' ? 'bg-red-500/90 text-white' :
            type === 'warning' ? 'bg-yellow-500/90 text-white' :
            'bg-blue-500/90 text-white'
        }`;
        
        notification.innerHTML = `
            <div class="flex items-center">
                <i class="fas ${
                    type === 'error' ? 'fa-exclamation-circle' :
                    type === 'warning' ? 'fa-exclamation-triangle' :
                    'fa-info-circle'
                } mr-2"></i>
                <span>${message}</span>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.classList.remove('translate-x-full');
            notification.classList.add('translate-x-0');
        }, 10);
        
        // Remove after 5 seconds
        setTimeout(() => {
            notification.classList.remove('translate-x-0');
            notification.classList.add('translate-x-full');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 5000);
    }
    
    // ========== INITIALIZATION ==========
    function init() {
        // Initialize navigation
        initNavigation();
        
        // Initialize date picker for APOD
        initDatePicker();
        
        // Load today's APOD on page load
        loadTodaysAPOD();
        
        // Add favorite functionality to heart buttons
        document.addEventListener('click', function(e) {
            if (e.target.closest('.fa-heart') || e.target.classList.contains('fa-heart')) {
                const heartIcon = e.target.classList.contains('fa-heart') ? 
                    e.target : e.target.closest('.fa-heart');
                if (heartIcon) {
                    heartIcon.classList.toggle('far');
                    heartIcon.classList.toggle('fas');
                    heartIcon.classList.toggle('text-red-400');
                }
            }
        });
        
        // Add overlay for mobile sidebar
        if (window.innerWidth < 1024) {
            const overlay = document.createElement('div');
            overlay.className = 'sidebar-overlay hidden';
            document.body.appendChild(overlay);
            
            sidebarToggle.addEventListener('click', function() {
                overlay.classList.toggle('hidden');
            });
            
            overlay.addEventListener('click', function() {
                sidebar.classList.remove('sidebar-open');
                overlay.classList.add('hidden');
            });
        }
        
        // Handle window resize
        window.addEventListener('resize', function() {
            if (window.innerWidth >= 1024) {
                sidebar.classList.remove('sidebar-open');
                const overlay = document.querySelector('.sidebar-overlay');
                if (overlay) overlay.classList.add('hidden');
            }
        });
        
        // Initialize tooltips for icons
        const tooltipElements = document.querySelectorAll('[title]');
        tooltipElements.forEach(el => {
            el.addEventListener('mouseenter', function() {
                const tooltip = document.createElement('div');
                tooltip.className = 'absolute z-50 px-2 py-1 text-xs bg-slate-800 text-white rounded shadow-lg';
                tooltip.textContent = this.title;
                tooltip.style.top = `${this.getBoundingClientRect().top - 30}px`;
                tooltip.style.left = `${this.getBoundingClientRect().left}px`;
                tooltip.id = 'tooltip-' + Date.now();
                
                document.body.appendChild(tooltip);
                this.dataset.tooltipId = tooltip.id;
            });
            
            el.addEventListener('mouseleave', function() {
                const tooltipId = this.dataset.tooltipId;
                if (tooltipId) {
                    const tooltip = document.getElementById(tooltipId);
                    if (tooltip) tooltip.remove();
                }
            });
        });
    }
    
    // Start the application
    init();
});