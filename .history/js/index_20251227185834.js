// ============================
// COSMOS Space Dashboard - JavaScript
// ============================

// Global variables
let currentPlanetData = null;
let launchesData = [];

// ============================
// DOM Elements
// ============================
const sidebarToggle = document.getElementById('sidebar-toggle');
const sidebar = document.getElementById('sidebar');
const navLinks = document.querySelectorAll('.nav-link');
const appSections = document.querySelectorAll('.app-section');
const header = document.getElementById('header');

// Today in Space Elements
const apodDateInput = document.getElementById('apod-date-input');
const loadDateBtn = document.getElementById('load-date-btn');
const todayApodBtn = document.getElementById('today-apod-btn');
const apodImage = document.getElementById('apod-image');
const apodTitle = document.getElementById('apod-title');
const apodExplanation = document.getElementById('apod-explanation');
const apodCopyright = document.getElementById('apod-copyright');
const apodDate = document.getElementById('apod-date');
const apodDateDetail = document.getElementById('apod-date-detail');
const apodDateInfo = document.getElementById('apod-date-info');
const apodMediaType = document.getElementById('apod-media-type');
const apodLoading = document.getElementById('apod-loading');
const apodImageContainer = document.getElementById('apod-image-container');

// Planets Elements
const planetCards = document.querySelectorAll('.planet-card');
const planetDetailName = document.getElementById('planet-detail-name');
const planetDetailImage = document.getElementById('planet-detail-image');
const planetDetailDescription = document.getElementById('planet-detail-description');
const planetDistance = document.getElementById('planet-distance');
const planetRadius = document.getElementById('planet-radius');
const planetMass = document.getElementById('planet-mass');
const planetDensity = document.getElementById('planet-density');
const planetOrbitalPeriod = document.getElementById('planet-orbital-period');
const planetRotation = document.getElementById('planet-rotation');
const planetMoons = document.getElementById('planet-moons');
const planetGravity = document.getElementById('planet-gravity');
const planetDiscoverer = document.getElementById('planet-discoverer');
const planetDiscoveryDate = document.getElementById('planet-discovery-date');
const planetBodyType = document.getElementById('planet-body-type');
const planetVolume = document.getElementById('planet-volume');
const planetFacts = document.getElementById('planet-facts');
const planetPerihelion = document.getElementById('planet-perihelion');
const planetAphelion = document.getElementById('planet-aphelion');
const planetEccentricity = document.getElementById('planet-eccentricity');
const planetInclination = document.getElementById('planet-inclination');
const planetAxialTilt = document.getElementById('planet-axial-tilt');
const planetTemp = document.getElementById('planet-temp');
const planetEscape = document.getElementById('planet-escape');

// Launches Elements
const launchesCount = document.getElementById('launches-count');
const launchesCountMobile = document.getElementById('launches-count-mobile');
const launchesGrid = document.getElementById('launches-grid');
const featuredLaunch = document.getElementById('featured-launch');

// ============================
// API Configuration
// ============================
const APIS = {
    NASA_APOD: 'https://api.nasa.gov/planetary/apod',
    NASA_API_KEY: 'DEMO_KEY', // يمكنك تغيير هذا المفتاح إذا كان لديك
    SPACEDEVS_LAUNCHES: 'https://lldev.thespacedevs.com/2.2.0/launch/upcoming/',
    SOLAR_SYSTEM_DATA: 'https://api.le-systeme-solaire.net/rest/bodies/'
};

// ============================
// Utility Functions
// ============================
function formatDate(date) {
    return date.toISOString().split('T')[0];
}

function showLoading(element) {
    if (element) element.classList.remove('hidden');
}

function hideLoading(element) {
    if (element) element.classList.add('hidden');
}

function showError(message) {
    console.error(message);
    // يمكن إضافة شاشة خطأ هنا
    alert(`Error: ${message}`);
}

// ============================
// Sidebar & Navigation
// ============================
function initSidebar() {
    // Toggle sidebar on mobile
    sidebarToggle.addEventListener('click', () => {
        sidebar.classList.toggle('sidebar-open');
    });

    // Close sidebar when clicking on overlay (if exists)
    document.addEventListener('click', (e) => {
        if (window.innerWidth < 1024 && 
            !sidebar.contains(e.target) && 
            !sidebarToggle.contains(e.target) && 
            sidebar.classList.contains('sidebar-open')) {
            sidebar.classList.remove('sidebar-open');
        }
    });

    // Navigation between sections
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const sectionId = link.getAttribute('data-section');
            
            // Update active nav link
            navLinks.forEach(l => l.classList.remove('bg-blue-500/10', 'text-blue-400'));
            link.classList.add('bg-blue-500/10', 'text-blue-400');
            
            // Hide all sections and show the selected one
            appSections.forEach(section => section.classList.add('hidden'));
            document.getElementById(sectionId).classList.remove('hidden');
            
            // Close sidebar on mobile after selection
            if (window.innerWidth < 1024) {
                sidebar.classList.remove('sidebar-open');
            }
        });
    });
}

// ============================
// Today in Space (NASA APOD API)
// ============================
async function fetchAPOD(date = null) {
    try {
        showLoading(apodLoading);
        hideLoading(apodImage);
        
        let url = `${APIS.NASA_APOD}?api_key=${APIS.NASA_API_KEY}`;
        if (date) {
            url += `&date=${date}`;
        }
        
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`NASA API Error: ${response.status}`);
        }
        
        const data = await response.json();
        updateAPODUI(data);
        
        // Update date input max attribute to today
        const today = formatDate(new Date());
        apodDateInput.max = today;
        
    } catch (error) {
        showError(`Failed to load APOD: ${error.message}`);
        // Use fallback data
        updateAPODUI(getFallbackAPODData());
    } finally {
        hideLoading(apodLoading);
        showLoading(apodImage);
    }
}

function updateAPODUI(data) {
    // Update image
    apodImage.src = data.url || data.hdurl || './images/placeholder.webp';
    apodImage.alt = data.title || 'Astronomy Picture of the Day';
    
    // Update title
    apodTitle.textContent = data.title || 'The Rosette Nebula';
    
    // Update explanation
    apodExplanation.textContent = data.explanation || 
        'The Rosette Nebula is a large spherical H II region located near one end of a giant molecular cloud in the Monoceros region of the Milky Way Galaxy.';
    
    // Update copyright
    if (data.copyright) {
        apodCopyright.textContent = `© ${data.copyright}`;
        apodCopyright.classList.remove('hidden');
    } else {
        apodCopyright.classList.add('hidden');
    }
    
    // Update dates
    const displayDate = data.date || formatDate(new Date());
    apodDate.textContent = `Astronomy Picture of the Day - ${formatDisplayDate(displayDate)}`;
    apodDateDetail.innerHTML = `<i class="far fa-calendar mr-2"></i>${displayDate}`;
    apodDateInfo.textContent = displayDate;
    
    // Update media type
    apodMediaType.textContent = data.media_type === 'video' ? 'Video' : 'Image';
    
    // Update input value
    apodDateInput.value = displayDate;
    
    // Update wrapper date text
    const dateWrapper = document.querySelector('.date-input-wrapper span');
    if (dateWrapper) {
        dateWrapper.textContent = formatDisplayDate(displayDate);
    }
}

function formatDisplayDate(dateString) {
    const date = new Date(dateString);
    const options = { month: 'short', day: 'numeric', year: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

function getFallbackAPODData() {
    return {
        title: "The Rosette Nebula",
        explanation: "The Rosette Nebula is a large spherical H II region located near one end of a giant molecular cloud in the Monoceros region of the Milky Way Galaxy. The open cluster NGC 2244 (Caldwell 50) is closely associated with the nebulosity, the stars of the cluster having been formed from the nebula's matter.",
        date: "2024-03-14",
        url: "./images/placeholder.webp",
        copyright: "NASA/JPL",
        media_type: "image"
    };
}

function initAPODSection() {
    // Set max date to today
    const today = formatDate(new Date());
    apodDateInput.max = today;
    apodDateInput.value = today;
    
    // Load today's APOD on page load
    fetchAPOD();
    
    // Load APOD for selected date
    loadDateBtn.addEventListener('click', () => {
        const selectedDate = apodDateInput.value;
        if (selectedDate) {
            fetchAPOD(selectedDate);
        }
    });
    
    // Load today's APOD
    todayApodBtn.addEventListener('click', () => {
        const today = formatDate(new Date());
        apodDateInput.value = today;
        fetchAPOD(today);
    });
    
    // Update displayed date when input changes
    apodDateInput.addEventListener('change', (e) => {
        const dateWrapper = document.querySelector('.date-input-wrapper span');
        if (dateWrapper && e.target.value) {
            const date = new Date(e.target.value);
            dateWrapper.textContent = formatDisplayDate(date);
        }
    });
}

// ============================
// Planets (Solar System API)
// ============================
async function fetchPlanetData(planetId) {
    try {
        const response = await fetch(`${APIS.SOLAR_SYSTEM_DATA}${planetId}`);
        if (!response.ok) {
            throw new Error(`Solar System API Error: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error(`Failed to fetch planet data: ${error.message}`);
        return getFallbackPlanetData(planetId);
    }
}

function getFallbackPlanetData(planetId) {
    const planetsData = {
        mercury: {
            name: "Mercury",
            englishName: "Mercury",
            discoveredBy: "Known since antiquity",
            discoveryDate: "Ancient",
            bodyType: "Planet",
            volume: 6.083e10,
            mass: { massValue: 3.301e23, massExponent: 23 },
            density: 5.427,
            gravity: 3.7,
            escape: 4.25,
            meanRadius: 2439.7,
            sideralOrbit: 87.969,
            sideralRotation: 1407.6,
            moons: null,
            perihelion: 46001000,
            aphelion: 69817000,
            eccentricity: 0.2056,
            inclination: 7.0,
            axialTilt: 0.034,
            avgTemp: 167
        },
        venus: {
            name: "Venus",
            englishName: "Venus",
            discoveredBy: "Known since antiquity",
            discoveryDate: "Ancient",
            bodyType: "Planet",
            volume: 9.2843e11,
            mass: { massValue: 4.8675e24, massExponent: 24 },
            density: 5.243,
            gravity: 8.87,
            escape: 10.36,
            meanRadius: 6051.8,
            sideralOrbit: 224.701,
            sideralRotation: -5832.5,
            moons: null,
            perihelion: 107480000,
            aphelion: 108940000,
            eccentricity: 0.0067,
            inclination: 3.39,
            axialTilt: 177.4,
            avgTemp: 464
        },
        earth: {
            name: "Earth",
            englishName: "Earth",
            discoveredBy: "Known since antiquity",
            discoveryDate: "Ancient",
            bodyType: "Planet",
            volume: 1.08321e12,
            mass: { massValue: 5.97237e24, massExponent: 24 },
            density: 5.514,
            gravity: 9.798,
            escape: 11.186,
            meanRadius: 6371.0,
            sideralOrbit: 365.256,
            sideralRotation: 23.9345,
            moons: [{ moon: "Moon" }],
            perihelion: 147095000,
            aphelion: 152100000,
            eccentricity: 0.0167,
            inclination: 0.0,
            axialTilt: 23.44,
            avgTemp: 15
        },
        mars: {
            name: "Mars",
            englishName: "Mars",
            discoveredBy: "Known since antiquity",
            discoveryDate: "Ancient",
            bodyType: "Planet",
            volume: 1.6318e11,
            mass: { massValue: 6.4171e23, massExponent: 23 },
            density: 3.9335,
            gravity: 3.72076,
            escape: 5.027,
            meanRadius: 3389.5,
            sideralOrbit: 686.980,
            sideralRotation: 24.6229,
            moons: [{ moon: "Phobos" }, { moon: "Deimos" }],
            perihelion: 206650000,
            aphelion: 249260000,
            eccentricity: 0.0934,
            inclination: 1.85,
            axialTilt: 25.19,
            avgTemp: -65
        },
        jupiter: {
            name: "Jupiter",
            englishName: "Jupiter",
            discoveredBy: "Known since antiquity",
            discoveryDate: "Ancient",
            bodyType: "Planet",
            volume: 1.4313e15,
            mass: { massValue: 1.8982e27, massExponent: 27 },
            density: 1.326,
            gravity: 24.79,
            escape: 59.5,
            meanRadius: 69911,
            sideralOrbit: 4332.59,
            sideralRotation: 9.925,
            moons: Array.from({ length: 79 }, (_, i) => ({ moon: `Moon ${i + 1}` })),
            perihelion: 740520000,
            aphelion: 816620000,
            eccentricity: 0.0489,
            inclination: 1.304,
            axialTilt: 3.13,
            avgTemp: -110
        },
        saturn: {
            name: "Saturn",
            englishName: "Saturn",
            discoveredBy: "Known since antiquity",
            discoveryDate: "Ancient",
            bodyType: "Planet",
            volume: 8.2713e14,
            mass: { massValue: 5.6834e26, massExponent: 26 },
            density: 0.687,
            gravity: 10.44,
            escape: 35.5,
            meanRadius: 58232,
            sideralOrbit: 10759.22,
            sideralRotation: 10.656,
            moons: Array.from({ length: 82 }, (_, i) => ({ moon: `Moon ${i + 1}` })),
            perihelion: 1352550000,
            aphelion: 1514500000,
            eccentricity: 0.0565,
            inclination: 2.485,
            axialTilt: 26.73,
            avgTemp: -140
        },
        uranus: {
            name: "Uranus",
            englishName: "Uranus",
            discoveredBy: "William Herschel",
            discoveryDate: "1781-03-13",
            bodyType: "Planet",
            volume: 6.833e13,
            mass: { massValue: 8.6810e25, massExponent: 25 },
            density: 1.27,
            gravity: 8.87,
            escape: 21.3,
            meanRadius: 25362,
            sideralOrbit: 30685.4,
            sideralRotation: -17.24,
            moons: Array.from({ length: 27 }, (_, i) => ({ moon: `Moon ${i + 1}` })),
            perihelion: 2735000000,
            aphelion: 3006200000,
            eccentricity: 0.0472,
            inclination: 0.772,
            axialTilt: 97.77,
            avgTemp: -195
        },
        neptune: {
            name: "Neptune",
            englishName: "Neptune",
            discoveredBy: "Urbain Le Verrier, John Couch Adams, Johann Galle",
            discoveryDate: "1846-09-23",
            bodyType: "Planet",
            volume: 6.254e13,
            mass: { massValue: 1.02413e26, massExponent: 26 },
            density: 1.638,
            gravity: 11.15,
            escape: 23.5,
            meanRadius: 24622,
            sideralOrbit: 60189.0,
            sideralRotation: 16.11,
            moons: Array.from({ length: 14 }, (_, i) => ({ moon: `Moon ${i + 1}` })),
            perihelion: 4459600000,
            aphelion: 4537000000,
            eccentricity: 0.0086,
            inclination: 1.769,
            axialTilt: 28.32,
            avgTemp: -200
        }
    };
    
    return planetsData[planetId] || planetsData.earth;
}

function updatePlanetUI(planetData) {
    currentPlanetData = planetData;
    
    // Update basic info
    planetDetailName.textContent = planetData.englishName || planetData.name;
    planetDetailImage.src = `./images/${planetData.name.toLowerCase()}.png`;
    planetDetailImage.alt = `${planetData.name} planet`;
    
    // Update description
    planetDetailDescription.textContent = getPlanetDescription(planetData.name);
    
    // Update statistics
    planetDistance.textContent = formatDistance(planetData.sideralOrbit);
    planetRadius.textContent = formatNumber(planetData.meanRadius) + ' km';
    planetMass.textContent = formatMass(planetData.mass);
    planetDensity.textContent = planetData.density?.toFixed(2) + ' g/cm³';
    planetOrbitalPeriod.textContent = formatOrbitalPeriod(planetData.sideralOrbit);
    planetRotation.textContent = formatRotationPeriod(planetData.sideralRotation);
    planetMoons.textContent = planetData.moons ? planetData.moons.length : '0';
    planetGravity.textContent = planetData.gravity?.toFixed(1) + ' m/s²';
    
    // Update discovery info
    planetDiscoverer.textContent = planetData.discoveredBy || 'Unknown';
    planetDiscoveryDate.textContent = planetData.discoveryDate || 'Unknown';
    planetBodyType.textContent = planetData.bodyType || 'Planet';
    planetVolume.textContent = planetData.volume ? formatVolume(planetData.volume) : 'N/A';
    
    // Update orbital characteristics
    planetPerihelion.textContent = formatLargeNumber(planetData.perihelion) + ' km';
    planetAphelion.textContent = formatLargeNumber(planetData.aphelion) + ' km';
    planetEccentricity.textContent = planetData.eccentricity?.toFixed(4) || '0.0000';
    planetInclination.textContent = planetData.inclination?.toFixed(2) + '°';
    planetAxialTilt.textContent = planetData.axialTilt?.toFixed(2) + '°';
    planetTemp.textContent = formatTemperature(planetData.avgTemp);
    planetEscape.textContent = planetData.escape?.toFixed(1) + ' km/s';
    
    // Update facts
    updatePlanetFacts(planetData.name);
}

function getPlanetDescription(planetName) {
    const descriptions = {
        mercury: "Mercury is the smallest and innermost planet in the Solar System. Its orbit around the Sun takes 87.97 Earth days, the shortest of all the planets. It is named after the Roman deity Mercury, the messenger of the gods.",
        venus: "Venus is the second planet from the Sun. It is named after the Roman goddess of love and beauty. As the brightest natural object in Earth's night sky after the Moon, Venus can cast shadows and can be visible to the naked eye in broad daylight.",
        earth: "Earth is the third planet from the Sun and the only astronomical object known to harbor life. About 29% of Earth's surface is land consisting of continents and islands. The remaining 71% is covered with water, mostly by oceans.",
        mars: "Mars is the fourth planet from the Sun and the second-smallest planet in the Solar System. Mars is often referred to as the 'Red Planet' due to its reddish appearance caused by iron oxide prevalent on its surface.",
        jupiter: "Jupiter is the fifth planet from the Sun and the largest in the Solar System. It is a gas giant with a mass one-thousandth that of the Sun, but two-and-a-half times that of all the other planets in the Solar System combined.",
        saturn: "Saturn is the sixth planet from the Sun and the second-largest in the Solar System, after Jupiter. It is a gas giant with an average radius about nine times that of Earth. It has a prominent ring system.",
        uranus: "Uranus is the seventh planet from the Sun. It has the third-largest planetary radius and fourth-largest planetary mass in the Solar System. Uranus is similar in composition to Neptune, and both have bulk chemical compositions which differ from that of the larger gas giants Jupiter and Saturn.",
        neptune: "Neptune is the eighth and farthest known Solar planet from the Sun. In the Solar System, it is the fourth-largest planet by diameter, the third-most-massive planet, and the densest giant planet."
    };
    
    return descriptions[planetName.toLowerCase()] || descriptions.earth;
}

function updatePlanetFacts(planetName) {
    const facts = {
        mercury: [
            "Smallest planet in our Solar System",
            "Has no moons or rings",
            "One day on Mercury lasts 59 Earth days",
            "Surface temperatures range from -173°C to 427°C"
        ],
        venus: [
            "Hottest planet in our Solar System",
            "Rotates in the opposite direction to most planets",
            "Has a thick, toxic atmosphere",
            "One day on Venus is longer than one year"
        ],
        earth: [
            "Only known planet with liquid water",
            "Atmosphere contains 78% nitrogen",
            "Magnetic field protects from solar wind",
            "Formed 4.54 billion years ago"
        ],
        mars: [
            "Home to the largest volcano in the Solar System",
            "Has two small moons: Phobos and Deimos",
            "Surface contains iron oxide (rust)",
            "Polar ice caps made of water and carbon dioxide"
        ],
        jupiter: [
            "Largest planet in our Solar System",
            "Has at least 79 moons",
            "Great Red Spot is a giant storm",
            "Day lasts only 10 hours"
        ],
        saturn: [
            "Known for its spectacular ring system",
            "Least dense planet in our Solar System",
            "Has at least 82 moons",
            "Wind speeds can reach 1,800 km/h"
        ],
        uranus: [
            "Rotates on its side (98° tilt)",
            "Has 13 known rings",
            "First planet discovered with a telescope",
            "Methane gives it a blue-green color"
        ],
        neptune: [
            "Windiest planet in our Solar System",
            "Has the strongest winds in the Solar System",
            "Discovered through mathematical predictions",
            "Takes 165 Earth years to orbit the Sun"
        ]
    };
    
    const planetFacts = facts[planetName.toLowerCase()] || facts.earth;
    const factsList = document.getElementById('planet-facts');
    
    if (factsList) {
        factsList.innerHTML = planetFacts.map(fact => 
            `<li class="flex items-start">
                <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                <span class="text-slate-300">${fact}</span>
            </li>`
        ).join('');
    }
}

function formatDistance(orbitDays) {
    // Simple approximation based on orbital period
    const distances = {
        mercury: "0.39 AU",
        venus: "0.72 AU",
        earth: "149.6M km",
        mars: "1.52 AU",
        jupiter: "5.20 AU",
        saturn: "9.58 AU",
        uranus: "19.22 AU",
        neptune: "30.05 AU"
    };
    
    return distances[currentPlanetData?.name?.toLowerCase()] || formatNumber(orbitDays) + ' days';
}

function formatNumber(num) {
    if (!num) return '0';
    return num.toLocaleString('en-US', { maximumFractionDigits: 2 });
}

function formatLargeNumber(num) {
    if (!num) return '0';
    if (num >= 1e9) return (num / 1e9).toFixed(1) + 'B';
    if (num >= 1e6) return (num / 1e6).toFixed(1) + 'M';
    if (num >= 1e3) return (num / 1e3).toFixed(1) + 'K';
    return formatNumber(num);
}

function formatMass(mass) {
    if (!mass) return 'N/A';
    const value = mass.massValue || mass;
    const exponent = mass.massExponent || 0;
    const totalMass = value * Math.pow(10, exponent);
    
    if (totalMass >= 1e24) return (totalMass / 1e24).toFixed(2) + ' × 10²⁴ kg';
    return formatNumber(totalMass) + ' kg';
}

function formatOrbitalPeriod(days) {
    if (!days) return 'N/A';
    if (days < 365) return days.toFixed(0) + ' days';
    const years = days / 365.25;
    return years.toFixed(1) + ' years';
}

function formatRotationPeriod(hours) {
    if (!hours) return 'N/A';
    const absHours = Math.abs(hours);
    if (absHours < 24) return absHours.toFixed(1) + ' hours';
    const days = absHours / 24;
    return days.toFixed(1) + ' days';
}

function formatVolume(volume) {
    if (!volume) return 'N/A';
    if (volume >= 1e15) return (volume / 1e15).toFixed(1) + '×10¹⁵ km³';
    if (volume >= 1e12) return (volume / 1e12).toFixed(1) + '×10¹² km³';
    return formatNumber(volume) + ' km³';
}

function formatTemperature(temp) {
    if (!temp) return 'N/A';
    return temp.toFixed(0) + '°C';
}

function initPlanetsSection() {
    // Load Earth data by default
    fetchPlanetData('earth').then(data => {
        updatePlanetUI(data);
    });
    
    // Add click event listeners to planet cards
    planetCards.forEach(card => {
        card.addEventListener('click', async () => {
            const planetId = card.getAttribute('data-planet-id');
            
            // Update active card styling
            planetCards.forEach(c => {
                c.style.borderColor = '#334155';
                c.classList.remove('ring-2');
            });
            card.style.borderColor = getComputedStyle(card).getPropertyValue('--planet-color') + '80';
            card.classList.add('ring-2');
            
            // Fetch and display planet data
            const planetData = await fetchPlanetData(planetId);
            updatePlanetUI(planetData);
        });
    });
}

// ============================
// Launches (SpaceDevs API)
// ============================
async function fetchLaunches() {
    try {
        const response = await fetch(APIS.SPACEDEVS_LAUNCHES);
        if (!response.ok) {
            throw new Error(`SpaceDevs API Error: ${response.status}`);
        }
        
        const data = await response.json();
        launchesData = data.results || [];
        updateLaunchesUI();
        
    } catch (error) {
        console.error(`Failed to fetch launches: ${error.message}`);
        // Use fallback data
        launchesData = getFallbackLaunchesData();
        updateLaunchesUI();
    }
}

function getFallbackLaunchesData() {
    return [
        {
            id: 1,
            name: "Starship Flight 3",
            status: { name: "Go" },
            launch_service_provider: { name: "SpaceX" },
            rocket: { configuration: { name: "Starship" } },
            net: "2024-03-14T12:00:00Z",
            pad: { location: { name: "Vandenberg SFB, CA, USA" }, country_code: "United States of America" },
            mission: { description: "CSG-3 is an Earth observation satellite for the Italian Space Agency, part of a reconnaissance constellation using synthetic aperture radars operating in the X-band." }
        },
        {
            id: 2,
            name: "Falcon 9 Block 5 | Starlink Group 6-44",
            status: { name: "Go" },
            launch_service_provider: { name: "SpaceX" },
            rocket: { configuration: { name: "Falcon 9" } },
            net: "2024-03-15T23:00:00Z",
            pad: { location: { name: "KSC, LC-39A" }, country_code: "USA" }
        },
        {
            id: 3,
            name: "Electron | 'Owl Night Long'",
            status: { name: "TBC" },
            launch_service_provider: { name: "Rocket Lab" },
            rocket: { configuration: { name: "Electron" } },
            net: "2024-03-16T09:15:00Z",
            pad: { location: { name: "Mahia Peninsula, NZ" }, country_code: "NZL" }
        },
        {
            id: 4,
            name: "Ariane 6 | Maiden Flight",
            status: { name: "TBD" },
            launch_service_provider: { name: "Arianespace" },
            rocket: { configuration: { name: "Ariane 62" } },
            net: "2024-06-01T00:00:00Z",
            pad: { location: { name: "Guiana Space Centre" }, country_code: "FRA" }
        }
    ];
}

function updateLaunchesUI() {
    // Update launches count
    const count = launchesData.length;
    launchesCount.textContent = `${count} Launches`;
    launchesCountMobile.textContent = count.toString();
    
    // Update featured launch (first launch)
    updateFeaturedLaunch();
    
    // Update launches grid
    updateLaunchesGrid();
}

function updateFeaturedLaunch() {
    if (launchesData.length === 0) return;
    
    const launch = launchesData[0];
    const featuredElement = featuredLaunch.querySelector('.relative');
    
    if (featuredElement && launch) {
        // Update featured launch details
        const title = featuredElement.querySelector('h3');
        const provider = featuredElement.querySelector('.fa-building').parentElement;
        const rocket = featuredElement.querySelector('.fa-rocket').parentElement;
        const launchDate = featuredElement.querySelectorAll('.bg-slate-900\\/50 p-4')[0]?.querySelector('p.font-semibold');
        const launchTime = featuredElement.querySelectorAll('.bg-slate-900\\/50 p-4')[1]?.querySelector('p.font-semibold');
        const location = featuredElement.querySelectorAll('.bg-slate-900\\/50 p-4')[2]?.querySelector('p.font-semibold');
        const country = featuredElement.querySelectorAll('.bg-slate-900\\/50 p-4')[3]?.querySelector('p.font-semibold');
        const description = featuredElement.querySelector('p.text-slate-300');
        
        if (title) title.textContent = launch.name;
        if (provider) provider.querySelector('span').textContent = launch.launch_service_provider?.name || 'Unknown';
        if (rocket) rocket.querySelector('span').textContent = launch.rocket?.configuration?.name || 'Unknown';
        if (launchDate) launchDate.textContent = formatLaunchDate(launch.net);
        if (launchTime) launchTime.textContent = formatLaunchTime(launch.net);
        if (location) location.textContent = launch.pad?.location?.name || 'Unknown';
        if (country) country.textContent = launch.pad?.country_code || 'Unknown';
        if (description) description.textContent = launch.mission?.description || 'No description available.';
        
        // Update status badge
        const statusBadge = featuredElement.querySelector('.bg-green-500\\/20');
        if (statusBadge && launch.status) {
            statusBadge.textContent = launch.status.name;
            statusBadge.className = getStatusBadgeClass(launch.status.name);
        }
    }
}

function updateLaunchesGrid() {
    if (!launchesGrid || launchesData.length <= 1) return;
    
    // Remove existing cards (keep only the template)
    const existingCards = launchesGrid.querySelectorAll('.bg-slate-800\\/50');
    existingCards.forEach((card, index) => {
        if (index > 0) card.remove(); // Keep first card as template
    });
    
    // Add new cards for remaining launches
    for (let i = 1; i < Math.min(launchesData.length, 4); i++) {
        const launch = launchesData[i];
        const cardTemplate = launchesGrid.querySelector('.bg-slate-800\\/50');
        
        if (cardTemplate && launch) {
            const newCard = cardTemplate.cloneNode(true);
            updateLaunchCard(newCard, launch);
            launchesGrid.appendChild(newCard);
        }
    }
}

function updateLaunchCard(card, launch) {
    if (!card || !launch) return;
    
    // Update card content
    const title = card.querySelector('h4');
    const provider = card.querySelector('.fa-building').parentElement;
    const launchDate = card.querySelectorAll('.flex.items-center.gap-2.text-sm')[0];
    const launchTime = card.querySelectorAll('.flex.items-center.gap-2.text-sm')[1];
    const rocket = card.querySelectorAll('.flex.items-center.gap-2.text-sm')[2];
    const location = card.querySelectorAll('.flex.items-center.gap-2.text-sm')[3];
    const statusBadge = card.querySelector('.absolute.top-3.right-3 span');
    
    if (title) title.textContent = launch.name;
    if (provider) provider.querySelector('span').textContent = launch.launch_service_provider?.name || 'Unknown';
    if (launchDate) launchDate.querySelector('.text-slate-300').textContent = formatLaunchDate(launch.net);
    if (launchTime) launchTime.querySelector('.text-slate-300').textContent = formatLaunchTime(launch.net);
    if (rocket) rocket.querySelector('.text-slate-300').textContent = launch.rocket?.configuration?.name || 'Unknown';
    if (location) location.querySelector('.text-slate-300').textContent = launch.pad?.location?.name || 'Unknown';
    
    // Update status badge
    if (statusBadge && launch.status) {
        statusBadge.textContent = launch.status.name;
        statusBadge.className = getStatusBadgeClass(launch.status.name);
    }
}

function formatLaunchDate(dateString) {
    if (!dateString) return 'TBD';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function formatLaunchTime(dateString) {
    if (!dateString) return 'TBD';
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }) + ' UTC';
}

function getStatusBadgeClass(status) {
    const statusClasses = {
        'Go': 'px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold',
        'TBC': 'px-3 py-1 bg-yellow-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold',
        'TBD': 'px-3 py-1 bg-blue-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold',
        'Success': 'px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold',
        'Failed': 'px-3 py-1 bg-red-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold'
    };
    
    return statusClasses[status] || 'px-3 py-1 bg-slate-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold';
}

function initLaunchesSection() {
    fetchLaunches();
    
    // Set up refresh button (you can add one if needed)
    const refreshBtn = document.createElement('button');
    refreshBtn.className = 'px-4 py-2 bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors';
    refreshBtn.innerHTML = '<i class="fas fa-sync-alt mr-2"></i>Refresh';
    refreshBtn.addEventListener('click', fetchLaunches);
    
    // Add refresh button to launches section header if you want
    // document.querySelector('#launches .mb-6').appendChild(refreshBtn);
}

// ============================
// Initialize Application
// ============================
document.addEventListener('DOMContentLoaded', () => {
    console.log('COSMOS Space Dashboard Initializing...');
    
    // Initialize all sections
    initSidebar();
    initAPODSection();
    initPlanetsSection();
    initLaunchesSection();
    
    // Set today's date in the date input
    const today = formatDate(new Date());
    apodDateInput.value = today;
    
    console.log('COSMOS Space Dashboard Initialized Successfully!');
});

// Handle window resize
window.addEventListener('resize', () => {
    if (window.innerWidth >= 1024) {
        sidebar.classList.remove('sidebar-open');
    }
});

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Close sidebar with Escape key
    if (e.key === 'Escape' && sidebar.classList.contains('sidebar-open')) {
        sidebar.classList.remove('sidebar-open');
    }
    
    // Navigate sections with number keys (1, 2, 3)
    if (e.key >= '1' && e.key <= '3') {
        const index = parseInt(e.key) - 1;
        if (navLinks[index]) {
            navLinks[index].click();
        }
    }
});