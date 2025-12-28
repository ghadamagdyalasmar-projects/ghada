// COSMOS Dashboard JavaScript

// Variables
const nasaImageData = {};
const upcomingMissions = [];

// Load NASA Astronomy Picture of the Day
window.fetchNasaImage = async function (selectedDate = "") {
  const apiKey = "DEMO_KEY"; // Replace with your NASA API key
  const apiUrl = `https://api.nasa.gov/planetary/apod?api_key=${apiKey}${
    selectedDate ? `&date=${selectedDate}` : ""
  }`;

  try {
    const response = await fetch(apiUrl);
    if (!response.ok) throw new Error("NASA API request failed");
    Object.assign(nasaImageData, await response.json());
    renderNasaSection();
  } catch (error) {
    console.error("NASA Error:", error);
  }
};

// Display NASA section
function renderNasaSection() {
  const section = document.getElementById("apod-parent");
  if (!section) return;

  const { title, date, explanation, url, hdurl, copyright, media_type } = nasaImageData;

  section.innerHTML = `
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
      <div>
        <h2 class="text-xl md:text-2xl font-space font-bold mb-1">Today in Space</h2>
        <p class="text-slate-400 text-xs md:text-sm">Astronomy Picture of the Day - ${date}</p>
      </div>
      <div class="flex items-center space-x-2 md:space-x-3">
        <label class="date-input-wrapper">
          <input type="date" id="apod-date-input" class="custom-date-input" 
                 value="${date}" 
                 max="${new Date().toISOString().split("T")[0]}" 
                 min="1995-06-16" />
          <span class="text-sm">${date}</span>
        </label>
        <button onclick="handleDateSearch()" 
                class="px-3 md:px-4 py-2 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold text-sm flex items-center space-x-1 md:space-x-2">
          <i class="fas fa-search"></i>
          <span class="hidden sm:inline">Load</span>
        </button>
        <button onclick="fetchNasaImage()" 
                class="px-3 md:px-4 py-2 bg-slate-800 border border-slate-700 rounded-xl hover:bg-slate-700 transition-colors font-semibold text-sm">
          Today
        </button>
      </div>
    </div>
    
    <div class="grid grid-cols-1 xl:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
      <div class="xl:col-span-2">
        <div class="relative rounded-2xl overflow-hidden group h-[300px] md:h-[400px] lg:h-[600px] bg-slate-800/50 flex items-center justify-center">
          <img class="w-full h-full object-cover" src="${url}" alt="${title}" />
          <div class="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
            <div class="absolute bottom-6 left-6 right-6">
              <a href="${hdurl || url}" target="_blank" 
                 class="w-full block text-center py-3 bg-white/10 backdrop-blur-md rounded-lg font-semibold hover:bg-white/20 transition-colors">
                <i class="fas fa-expand mr-2"></i>View Full Resolution
              </a>
            </div>
          </div>
        </div>
      </div>
      
      <div class="space-y-4 md:space-y-6">
        <div class="bg-slate-800/50 border border-slate-700 rounded-xl md:rounded-2xl p-4 md:p-6">
          <h3 class="text-lg md:text-2xl font-semibold mb-3 md:mb-4">${title}</h3>
          <div class="flex items-center space-x-4 mb-4 text-sm text-slate-400">
            <span><i class="far fa-calendar mr-2"></i>${date}</span>
          </div>
          <p class="text-slate-300 leading-relaxed mb-4">${explanation}</p>
          <div class="text-xs text-slate-400 italic mb-4">${copyright ? `&copy; ${copyright}` : "NASA / JPL"}</div>
        </div>
        
        <div class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
          <h4 class="font-semibold mb-3 flex items-center">
            <i class="fas fa-info-circle text-blue-400 mr-2"></i> Image Details
          </h4>
          <div class="space-y-3 text-sm">
            <div class="flex justify-between">
              <span class="text-slate-400">Date</span>
              <span>${date}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-slate-400">Media Type</span>
              <span>${media_type}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-slate-400">Source</span>
              <span>NASA APOD</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// Handle date search
window.handleDateSearch = function () {
  const dateValue = document.getElementById("apod-date-input").value;
  if (dateValue) fetchNasaImage(dateValue);
};

// Load space missions
window.loadSpaceMissions = async function () {
  const apiUrl = "https://ll.thespacedevs.com/2.2.0/launch/upcoming/?limit=10";
  
  try {
    const response = await fetch(apiUrl);
    const jsonResponse = await response.json();
    upcomingMissions.length = 0;
    upcomingMissions.push(...jsonResponse.results);
    renderMissionsSection();
  } catch (error) {
    console.error("Missions Error:", error);
  }
};

// Display missions
function renderMissionsSection() {
  const container = document.getElementById("launches-parent");
  if (!container || upcomingMissions.length === 0) return;

  const featured = upcomingMissions[0];
  const statusClass = featured.status.abbrev === "Go" 
    ? "bg-green-500/20 text-green-400" 
    : "bg-yellow-500/20 text-yellow-400";

  let missionsHTML = `
    <div class="mb-6 md:mb-8">
      <h2 class="text-2xl md:text-3xl font-space font-bold mb-2">Upcoming Missions</h2>
      <p class="text-slate-400 text-sm md:text-base">Track upcoming space missions</p>
    </div>

    <!-- Featured Mission -->
    <div class="mb-8">
      <div class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all">
        <div class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
          <div class="flex flex-col justify-between">
            <div>
              <div class="flex items-center gap-3 mb-4">
                <span class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2">
                  <i class="fas fa-star"></i> Featured Mission
                </span>
                <span class="px-4 py-1.5 ${statusClass} rounded-full text-sm font-semibold">
                  ${featured.status.abbrev}
                </span>
              </div>
              <h3 class="text-3xl font-bold mb-3 leading-tight">${featured.name}</h3>
              <div class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400">
                <div class="flex items-center gap-2">
                  <i class="fas fa-building"></i>
                  <span>${featured.launch_service_provider.name}</span>
                </div>
                <div class="flex items-center gap-2">
                  <i class="fas fa-rocket"></i>
                  <span>${featured.rocket.configuration.full_name}</span>
                </div>
              </div>
              <div class="grid xl:grid-cols-2 gap-4 mb-6">
                <div class="bg-slate-900/50 rounded-xl p-4">
                  <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                    <i class="fas fa-calendar"></i> Launch Date
                  </p>
                  <p class="font-semibold">${new Date(featured.net).toLocaleDateString()}</p>
                </div>
                <div class="bg-slate-900/50 rounded-xl p-4">
                  <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                    <i class="fas fa-map-marker-alt"></i> Location
                  </p>
                  <p class="font-semibold text-sm">${featured.pad.location.name}</p>
                </div>
              </div>
              <p class="text-slate-300 leading-relaxed mb-6 line-clamp-3">
                ${featured.mission ? featured.mission.description : "No mission details"}
              </p>
            </div>
            <button class="w-fit px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center gap-2">
              <i class="fas fa-info-circle"></i> View Full Details
            </button>
          </div>
          <div class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50">
            <img src="${featured.image || ''}" 
                 class="w-full h-full object-cover hover:scale-105 transition-transform duration-500" 
                 onerror="this.src='https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop'">
            <div class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"></div>
          </div>
        </div>
      </div>
    </div>

    <div class="mb-6">
      <h3 class="text-xl font-semibold mb-4">All Missions</h3>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  `;

  // Other missions
  for (let i = 1; i < upcomingMissions.length; i++) {
    const mission = upcomingMissions[i];
    const badgeColor = mission.status.abbrev === "Go" 
      ? "bg-green-500/90" 
      : "bg-yellow-500/90";

    missionsHTML += `
      <div class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">
        <div class="relative h-48 bg-slate-900/50 overflow-hidden">
          <div class="w-full h-full hover:scale-110 transition-transform duration-500">
            <img src="${mission.image || ''}" 
                 class="w-full h-full object-cover" 
                 onerror="this.src='https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop'">
          </div>
          <div class="absolute top-3 right-3">
            <span class="px-3 py-1 ${badgeColor} text-white backdrop-blur-sm rounded-full text-xs font-semibold">
              ${mission.status.abbrev}
            </span>
          </div>
        </div>
        <div class="p-5">
          <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
            ${mission.name}
          </h4>
          <p class="text-sm text-slate-400 mb-4">
            <i class="fas fa-building mr-2"></i>${mission.launch_service_provider.name}
          </p>
          <div class="space-y-2 text-sm text-slate-300">
            <p><i class="fas fa-calendar mr-2 text-slate-500"></i>${new Date(mission.net).toLocaleDateString()}</p>
            <p><i class="fas fa-rocket mr-2 text-slate-500"></i>${mission.rocket.configuration.full_name}</p>
          </div>
          <div class="flex items-center gap-2 pt-4 border-t border-slate-700 mt-4">
            <button class="flex-1 px-4 py-2 bg-slate-700 rounded-lg text-sm font-semibold">
              Details
            </button>
            <button class="px-3 py-2 bg-slate-700 rounded-lg">
              <i class="far fa-heart"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  missionsHTML += `</div>`;
  container.innerHTML = missionsHTML;
}

// === الكوايب بدون تغيير (بنفس أسماء الدوال) ===

// الكوايب - نفس الكود القديم تماماً
var planetsData = [
  {
    id: "mercury",
    name: "Mercury",
    distance: "0.39 AU",
    description: "Mercury is the smallest and innermost planet in the Solar System.",
    radius: "2,440 km",
    mass: "3.30 × 10²³ kg",
    density: "5.43 g/cm³",
    orbitalPeriod: "88 days",
    rotationPeriod: "59 days",
    moons: "0",
    gravity: "3.7 m/s²",
    discoverer: "Known since antiquity",
    discoveryDate: "Ancient",
    bodyType: "Terrestrial",
    volume: "6.083 × 10¹⁰ km³",
    perihelion: "46.0M km",
    aphelion: "69.8M km",
    eccentricity: "0.2056",
    inclination: "7.00°",
    axialTilt: "0.034°",
    temperature: "167°C",
    escapeVelocity: "4.25 km/s",
    facts: [
      "Closest planet to the Sun",
      "No atmosphere to retain heat",
      "Surface temperature extremes: -173°C to 427°C",
      "Heavily cratered surface"
    ],
    color: "#eab308",
    diameter: "4,879",
    massEarth: "0.055",
    type: "Terrestrial"
  },
  // باقي الكوايب زي ما هي ...
];

window.getPlanets = function() {
  setupPlanetCards();
  updatePlanetDetails('earth');
  updateComparisonTable();
};

function setupPlanetCards() {
  var planetCards = document.querySelectorAll('.planet-card');
  for (var i = 0; i < planetCards.length; i++) {
    planetCards[i].addEventListener('click', function() {
      var planetId = this.getAttribute('data-planet-id');
      updatePlanetDetails(planetId);
      
      planetCards.forEach(function(card) {
        card.style.borderColor = '#334155';
      });
      this.style.borderColor = this.getAttribute('style').match(/--planet-color:( #[a-f0-9]+)/)[1] + '80';
    });
  }
}

function updatePlanetDetails(planetId) {
  var planet = planetsData.find(function(p) { return p.id === planetId; });
  if (!planet) return;

  document.getElementById('planet-detail-image').src = `./images/${planetId}.png`;
  document.getElementById('planet-detail-name').textContent = planet.name;
  document.getElementById('planet-detail-description').textContent = planet.description;
  
  document.getElementById('planet-distance').textContent = planet.distance;
  document.getElementById('planet-radius').textContent = planet.radius;
  document.getElementById('planet-mass').textContent = planet.mass;
  document.getElementById('planet-density').textContent = planet.density;
  document.getElementById('planet-orbital-period').textContent = planet.orbitalPeriod;
  document.getElementById('planet-rotation').textContent = planet.rotationPeriod;
  document.getElementById('planet-moons').textContent = planet.moons;
  document.getElementById('planet-gravity').textContent = planet.gravity;
  
  document.getElementById('planet-discoverer').textContent = planet.discoverer;
  document.getElementById('planet-discovery-date').textContent = planet.discoveryDate;
  document.getElementById('planet-body-type').textContent = planet.bodyType;
  document.getElementById('planet-volume').textContent = planet.volume;
  
  document.getElementById('planet-perihelion').textContent = planet.perihelion;
  document.getElementById('planet-aphelion').textContent = planet.aphelion;
  document.getElementById('planet-eccentricity').textContent = planet.eccentricity;
  document.getElementById('planet-inclination').textContent = planet.inclination;
  document.getElementById('planet-axial-tilt').textContent = planet.axialTilt;
  document.getElementById('planet-temp').textContent = planet.temperature;
  document.getElementById('planet-escape').textContent = planet.escapeVelocity;
  
  var factsContainer = document.getElementById('planet-facts');
  factsContainer.innerHTML = '';
  planet.facts.forEach(function(fact) {
    var li = document.createElement('li');
    li.className = 'flex items-start';
    li.innerHTML = `<i class="fas fa-check text-green-400 mt-1 mr-2"></i><span class="text-slate-300">${fact}</span>`;
    factsContainer.appendChild(li);
  });
  
  updateTableHighlight(planetId);
}

function updateComparisonTable() {
  updateTableHighlight('earth');
}

function updateTableHighlight(planetId) {
  var tableRows = document.querySelectorAll('#planet-comparison-tbody tr');
  tableRows.forEach(function(row) {
    row.classList.remove('bg-blue-500/5');
    row.querySelector('td').classList.remove('bg-slate-800');
    row.querySelector('td').classList.add('bg-slate-800');
  });
  
  var planetIndex = planetsData.findIndex(function(p) { return p.id === planetId; });
  if (planetIndex >= 0 && tableRows[planetIndex]) {
    tableRows[planetIndex].classList.add('bg-blue-500/5');
  }
}

// Navigation
var navLinks = document.querySelectorAll(".nav-link");
var sections = document.querySelectorAll(".app-section");

for (var i = 0; i < navLinks.length; i++) {
  navLinks[i].onclick = function (e) {
    e.preventDefault();
    var target = this.getAttribute("data-section");

    sections.forEach((s) => s.classList.add("hidden"));
    document.getElementById(target).classList.remove("hidden");

    navLinks.forEach((l) =>
      l.classList.remove("bg-blue-500/10", "text-blue-400")
    );
    this.classList.add("bg-blue-500/10", "text-blue-400");

    if (target === "today-in-space") {
      if (!nasaImageData.url) fetchNasaImage();
      else renderNasaSection();
    } else if (target === "launches") {
      if (upcomingMissions.length === 0) loadSpaceMissions();
      else renderMissionsSection();
    } else if (target === "planets") {
      getPlanets();
    }
  };
}

// Sidebar toggle
document.addEventListener('DOMContentLoaded', function() {
  var sidebarToggle = document.getElementById('sidebar-toggle');
  var sidebar = document.getElementById('sidebar');
  
  if (sidebarToggle && sidebar) {
    sidebarToggle.addEventListener('click', function() {
      sidebar.classList.toggle('sidebar-open');
    });
  }
  
  // Start with NASA section
  fetchNasaImage();
});