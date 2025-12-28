// WRITE YOUR JS CODE HERE

var apodData = {};
var launchesList = [];

// NASA APOD Functions
window.getApod = async function (selectedDate = "") {
  var myKey = "Ahw6YRcSmFOy7WXMXFRLx30Wd7Dz62ywr7Uq3akA";
  var url = `https://api.nasa.gov/planetary/apod?api_key=${myKey}${
    selectedDate ? `&date=${selectedDate}` : ""
  }`;

  try {
    var res = await fetch(url);
    if (!res.ok) throw new Error("NASA API Error");
    apodData = await res.json();
    displayApod();
  } catch (error) {
    console.log("NASA Error: " + error);
  }
};

function displayApod() {
  var parent = document.getElementById("apod-parent");
  if (!parent) return;

  parent.innerHTML = `
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div>
              <h2 class="text-xl md:text-2xl font-space font-bold mb-1">Today in Space</h2>
              <p class="text-slate-400 text-xs md:text-sm">Astronomy Picture of the Day - ${
                apodData.date
              }</p>
            </div>
            <div class="flex items-center space-x-2 md:space-x-3">
              <label for="apod-date-input" class="date-input-wrapper">
                <input type="date" id="apod-date-input" class="custom-date-input" value="${
                  apodData.date
                }" max="${
    new Date().toISOString().split("T")[0]
  }" min="1995-06-16" />
                <span class="text-sm">${apodData.date}</span>
              </label>
              <button onclick="searchByDate()" class="px-3 md:px-4 py-2 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold text-sm flex items-center space-x-1 md:space-x-2">
                <i class="fas fa-search"></i><span class="hidden sm:inline">Load</span>
              </button>
              <button onclick="getApod('')" class="px-3 md:px-4 py-2 bg-slate-800 border border-slate-700 rounded-xl hover:bg-slate-700 transition-colors font-semibold text-sm">Today</button>
            </div>
        </div>
        <div class="grid grid-cols-1 xl:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
            <div class="xl:col-span-2">
              <div class="relative rounded-2xl overflow-hidden group h-[300px] md:h-[400px] lg:h-[600px] bg-slate-800/50 flex items-center justify-center">
                <img class="w-full h-full object-cover" src="${
                  apodData.url
                }" alt="${apodData.title}" />
                <div class="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div class="absolute bottom-6 left-6 right-6">
                    <a href="${
                      apodData.hdurl || apodData.url
                    }" target="_blank" class="w-full block text-center py-3 bg-white/10 backdrop-blur-md rounded-lg font-semibold hover:bg-white/20 transition-colors">
                      <i class="fas fa-expand mr-2"></i>View Full Resolution
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div class="space-y-4 md:space-y-6">
              <div class="bg-slate-800/50 border border-slate-700 rounded-xl md:rounded-2xl p-4 md:p-6">
                <h3 class="text-lg md:text-2xl font-semibold mb-3 md:mb-4">${
                  apodData.title
                }</h3>
                <div class="flex items-center space-x-4 mb-4 text-sm text-slate-400">
                  <span><i class="far fa-calendar mr-2"></i>${
                    apodData.date
                  }</span>
                </div>
                <p class="text-slate-300 leading-relaxed mb-4">${
                  apodData.explanation
                }</p>
                <div class="text-xs text-slate-400 italic mb-4">&copy; ${
                  apodData.copyright || "NASA / JPL"
                }</div>
              </div>
              <div class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
                <h4 class="font-semibold mb-3 flex items-center"><i class="fas fa-info-circle text-blue-400 mr-2"></i> Image Details</h4>
                <div class="space-y-3 text-sm">
                  <div class="flex justify-between"><span class="text-slate-400">Date</span><span>${
                    apodData.date
                  }</span></div>
                  <div class="flex justify-between"><span class="text-slate-400">Media Type</span><span>${
                    apodData.media_type
                  }</span></div>
                  <div class="flex justify-between"><span class="text-slate-400">Source</span><span>NASA APOD</span></div>
                </div>
              </div>
            </div>
        </div>
    `;
}

window.searchByDate = function () {
  var val = document.getElementById("apod-date-input").value;
  if (val) getApod(val);
};

// Launches Functions
// Launches Functions
window.getLaunches = async function () {
  var url = "https://ll.thespacedevs.com/2.2.0/launch/upcoming/?limit=10";
  try {
    var res = await fetch(url);
    var data = await res.json();
    launchesList = data.results;
    displayLaunches();
  } catch (error) {
    console.log("Launch Error: " + error);
  }
};

function displayLaunches() {
  var parent = document.getElementById("launches-parent");
  if (!parent || launchesList.length === 0) return;

  var feat = launchesList[0];
  var statusColor =
    feat.status.abbrev === "Go"
      ? "bg-green-500/20 text-green-400"
      : "bg-yellow-500/20 text-yellow-400";

  var cartona = `
        <div class="mb-6 md:mb-8">
            <h2 class="text-2xl md:text-3xl font-space font-bold mb-2">Upcoming Launches</h2>
            <p class="text-slate-400 text-sm md:text-base">Real-time tracking of the next missions to space</p>
        </div>

        <!-- Featured Launch -->
        <div class="mb-8">
            <div class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all">
              <div class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
                <div class="flex flex-col justify-between">
                  <div>
                    <div class="flex items-center gap-3 mb-4">
                      <span class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2"><i class="fas fa-star"></i> Featured Launch</span>
                      <span class="px-4 py-1.5 ${statusColor} rounded-full text-sm font-semibold">${
    feat.status.abbrev
  }</span>
                    </div>
                    <h3 class="text-3xl font-bold mb-3 leading-tight">${
                      feat.name
                    }</h3>
                    <div class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400">
                      <div class="flex items-center gap-2"><i class="fas fa-building"></i><span>${
                        feat.launch_service_provider.name
                      }</span></div>
                      <div class="flex items-center gap-2"><i class="fas fa-rocket"></i><span>${
                        feat.rocket.configuration.full_name
                      }</span></div>
                    </div>
                    <div class="grid xl:grid-cols-2 gap-4 mb-6">
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p class="text-xs text-slate-400 mb-1 flex items-center gap-2"><i class="fas fa-calendar"></i> Launch Date</p>
                        <p class="font-semibold">${new Date(
                          feat.net
                        ).toLocaleDateString()}</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p class="text-xs text-slate-400 mb-1 flex items-center gap-2"><i class="fas fa-map-marker-alt"></i> Location</p>
                        <p class="font-semibold text-sm">${
                          feat.pad.location.name
                        }</p>
                      </div>
                    </div>
                    <p class="text-slate-300 leading-relaxed mb-6 line-clamp-3">${
                      feat.mission
                        ? feat.mission.description
                        : "No description available."
                    }</p>
                  </div>
                  <button class="w-fit px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center gap-2">
                    <i class="fas fa-info-circle"></i> View Full Details
                  </button>
                </div>
                <div class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50 group/featured-img">
                    <img src="${
                      feat.image || ""
                    }" class="w-full h-full object-cover group-hover/featured-img:scale-105 transition-transform duration-500" onerror="this.src='https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop'">
                    <div class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"></div>
                </div>
              </div>
            </div>
        </div>

        <div class="mb-6"><h3 class="text-xl font-semibold mb-4">All Upcoming Launches</h3></div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    `;
  
  for (var i = 1; i < launchesList.length; i++) {
    var l = launchesList[i];
    var sColor =
      l.status.abbrev === "Go" ? "bg-green-500/90" : "bg-yellow-500/90";
    
    // إنشاء معرف فريد لكل صورة
    var imageGroupClass = `group/image-${i}`;
    
    cartona += `
            <div class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">
              <div class="relative h-48 bg-slate-900/50 overflow-hidden ${imageGroupClass}">
                <img src="${
                  l.image || ""
                }" class="w-full h-full object-cover ${imageGroupClass}-hover:scale-110 transition-transform duration-500" onerror="this.src='https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop'">
                <div class="absolute top-3 right-3"><span class="px-3 py-1 ${sColor} text-white backdrop-blur-sm rounded-full text-xs font-semibold">${
      l.status.abbrev
    }</span></div>
              </div>
              <div class="p-5">
                <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">${
                  l.name
                }</h4>
                <p class="text-sm text-slate-400 mb-4"><i class="fas fa-building mr-2"></i>${
                  l.launch_service_provider.name
                }</p>
                <div class="space-y-2 text-sm text-slate-300">
                  <p><i class="fas fa-calendar mr-2 text-slate-500"></i>${new Date(
                    l.net
                  ).toLocaleDateString()}</p>
                  <p><i class="fas fa-rocket mr-2 text-slate-500"></i>${
                    l.rocket.configuration.full_name
                  }</p>
                </div>
                <div class="flex items-center gap-2 pt-4 border-t border-slate-700 mt-4">
                  <button class="flex-1 px-4 py-2 bg-slate-700 rounded-lg text-sm font-semibold">Details</button>
                  <button class="px-3 py-2 bg-slate-700 rounded-lg"><i class="far fa-heart"></i></button>
                </div>
              </div>
            </div>
        `;
  }
  
  cartona += `</div>`;
  parent.innerHTML = cartona;
}
// Launches Functions
window.getLaunches = async function () {
  var url = "https://ll.thespacedevs.com/2.2.0/launch/upcoming/?limit=10";
  try {
    var res = await fetch(url);
    var data = await res.json();
    launchesList = data.results;
    displayLaunches();
  } catch (error) {
    console.log("Launch Error: " + error);
  }
};

function displayLaunches() {
  var parent = document.getElementById("launches-parent");
  if (!parent || launchesList.length === 0) return;

  var feat = launchesList[0];
  var statusColor =
    feat.status.abbrev === "Go"
      ? "bg-green-500/20 text-green-400"
      : "bg-yellow-500/20 text-yellow-400";

  var cartona = `
        <div class="mb-6 md:mb-8">
            <h2 class="text-2xl md:text-3xl font-space font-bold mb-2">Upcoming Launches</h2>
            <p class="text-slate-400 text-sm md:text-base">Real-time tracking of the next missions to space</p>
        </div>

        <!-- Featured Launch -->
        <div class="mb-8">
            <div class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all">
              <div class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
                <div class="flex flex-col justify-between">
                  <div>
                    <div class="flex items-center gap-3 mb-4">
                      <span class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2"><i class="fas fa-star"></i> Featured Launch</span>
                      <span class="px-4 py-1.5 ${statusColor} rounded-full text-sm font-semibold">${
    feat.status.abbrev
  }</span>
                    </div>
                    <h3 class="text-3xl font-bold mb-3 leading-tight">${
                      feat.name
                    }</h3>
                    <div class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400">
                      <div class="flex items-center gap-2"><i class="fas fa-building"></i><span>${
                        feat.launch_service_provider.name
                      }</span></div>
                      <div class="flex items-center gap-2"><i class="fas fa-rocket"></i><span>${
                        feat.rocket.configuration.full_name
                      }</span></div>
                    </div>
                    <div class="grid xl:grid-cols-2 gap-4 mb-6">
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p class="text-xs text-slate-400 mb-1 flex items-center gap-2"><i class="fas fa-calendar"></i> Launch Date</p>
                        <p class="font-semibold">${new Date(
                          feat.net
                        ).toLocaleDateString()}</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p class="text-xs text-slate-400 mb-1 flex items-center gap-2"><i class="fas fa-map-marker-alt"></i> Location</p>
                        <p class="font-semibold text-sm">${
                          feat.pad.location.name
                        }</p>
                      </div>
                    </div>
                    <p class="text-slate-300 leading-relaxed mb-6 line-clamp-3">${
                      feat.mission
                        ? feat.mission.description
                        : "No description available."
                    }</p>
                  </div>
                  <button class="w-fit px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center gap-2">
                    <i class="fas fa-info-circle"></i> View Full Details
                  </button>
                </div>
                <div class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50 group/featured-img">
                    <img src="${
                      feat.image || ""
                    }" class="w-full h-full object-cover group-hover/featured-img:scale-105 transition-transform duration-500" onerror="this.src='https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop'">
                    <div class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"></div>
                </div>
              </div>
            </div>
        </div>

        <div class="mb-6"><h3 class="text-xl font-semibold mb-4">All Upcoming Launches</h3></div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    `;
  
  for (var i = 1; i < launchesList.length; i++) {
    var l = launchesList[i];
    var sColor =
      l.status.abbrev === "Go" ? "bg-green-500/90" : "bg-yellow-500/90";
    
    // إنشاء معرف فريد لكل صورة
    var imageGroupClass = `group/image-${i}`;
    
    cartona += `
            <div class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">
              <div class="relative h-48 bg-slate-900/50 overflow-hidden ${imageGroupClass}">
                <img src="${
                  l.image || ""
                }" class="w-full h-full object-cover ${imageGroupClass}-hover:scale-110 transition-transform duration-500" onerror="this.src='https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop'">
                <div class="absolute top-3 right-3"><span class="px-3 py-1 ${sColor} text-white backdrop-blur-sm rounded-full text-xs font-semibold">${
      l.status.abbrev
    }</span></div>
              </div>
              <div class="p-5">
                <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">${
                  l.name
                }</h4>
                <p class="text-sm text-slate-400 mb-4"><i class="fas fa-building mr-2"></i>${
                  l.launch_service_provider.name
                }</p>
                <div class="space-y-2 text-sm text-slate-300">
                  <p><i class="fas fa-calendar mr-2 text-slate-500"></i>${new Date(
                    l.net
                  ).toLocaleDateString()}</p>
                  <p><i class="fas fa-rocket mr-2 text-slate-500"></i>${
                    l.rocket.configuration.full_name
                  }</p>
                </div>
                <div class="flex items-center gap-2 pt-4 border-t border-slate-700 mt-4">
                  <button class="flex-1 px-4 py-2 bg-slate-700 rounded-lg text-sm font-semibold">Details</button>
                  <button class="px-3 py-2 bg-slate-700 rounded-lg"><i class="far fa-heart"></i></button>
                </div>
              </div>
            </div>
        `;
  }
  
  cartona += `</div>`;
  parent.innerHTML = cartona;
}

// Planets Functions - FIXED VERSION
var planetsData = [
  {
    id: "mercury",
    name: "Mercury",
    distance: "0.39 AU",
    description: "Mercury is the smallest and innermost planet in the Solar System. Its orbit around the Sun takes 87.97 Earth days, the shortest of all the planets. It is named after the Roman deity Mercury, the messenger of the gods.",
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
  {
    id: "venus",
    name: "Venus",
    distance: "0.72 AU",
    description: "Venus is the second planet from the Sun. It is named after the Roman goddess of love and beauty. Venus is the second-brightest natural object in Earth's night sky after the Moon and can cast shadows.",
    radius: "6,052 km",
    mass: "4.87 × 10²⁴ kg",
    density: "5.24 g/cm³",
    orbitalPeriod: "225 days",
    rotationPeriod: "243 days",
    moons: "0",
    gravity: "8.87 m/s²",
    discoverer: "Known since antiquity",
    discoveryDate: "Ancient",
    bodyType: "Terrestrial",
    volume: "9.284 × 10¹¹ km³",
    perihelion: "107.5M km",
    aphelion: "108.9M km",
    eccentricity: "0.0068",
    inclination: "3.39°",
    axialTilt: "177.3°",
    temperature: "464°C",
    escapeVelocity: "10.36 km/s",
    facts: [
      "Hottest planet in Solar System",
      "Rotates backwards (retrograde rotation)",
      "Thick toxic atmosphere",
      "Surface pressure 92x Earth's"
    ],
    color: "#f97316",
    diameter: "12,104",
    massEarth: "0.815",
    type: "Terrestrial"
  },
  {
    id: "earth",
    name: "Earth",
    distance: "1.00 AU",
    description: "Earth is the third planet from the Sun and the only astronomical object known to harbor life. About 29% of Earth's surface is land consisting of continents and islands. The remaining 71% is covered with water.",
    radius: "6,371 km",
    mass: "5.97 × 10²⁴ kg",
    density: "5.51 g/cm³",
    orbitalPeriod: "365.25 days",
    rotationPeriod: "24 hours",
    moons: "1",
    gravity: "9.8 m/s²",
    discoverer: "Known since antiquity",
    discoveryDate: "Ancient",
    bodyType: "Planet",
    volume: "1.083 × 10¹² km³",
    perihelion: "147.1M km",
    aphelion: "152.1M km",
    eccentricity: "0.0167",
    inclination: "0.00°",
    axialTilt: "23.44°",
    temperature: "15°C",
    escapeVelocity: "11.2 km/s",
    facts: [
      "Only known planet with liquid water",
      "Atmosphere contains 78% nitrogen",
      "Magnetic field protects from solar wind",
      "Formed 4.54 billion years ago"
    ],
    color: "#3b82f6",
    diameter: "12,742",
    massEarth: "1.000",
    type: "Terrestrial"
  },
  {
    id: "mars",
    name: "Mars",
    distance: "1.52 AU",
    description: "Mars is the fourth planet from the Sun and the second-smallest planet in the Solar System. Named after the Roman god of war, it is often referred to as the 'Red Planet' due to its reddish appearance.",
    radius: "3,390 km",
    mass: "6.42 × 10²³ kg",
    density: "3.93 g/cm³",
    orbitalPeriod: "687 days",
    rotationPeriod: "24.6 hours",
    moons: "2",
    gravity: "3.7 m/s²",
    discoverer: "Known since antiquity",
    discoveryDate: "Ancient",
    bodyType: "Terrestrial",
    volume: "1.631 × 10¹¹ km³",
    perihelion: "206.7M km",
    aphelion: "249.2M km",
    eccentricity: "0.0934",
    inclination: "1.85°",
    axialTilt: "25.19°",
    temperature: "-63°C",
    escapeVelocity: "5.03 km/s",
    facts: [
      "Home to Olympus Mons, largest volcano",
      "Has the largest dust storms",
      "Two small moons: Phobos and Deimos",
      "Evidence of ancient water flows"
    ],
    color: "#ef4444",
    diameter: "6,779",
    massEarth: "0.107",
    type: "Terrestrial"
  },
  {
    id: "jupiter",
    name: "Jupiter",
    distance: "5.20 AU",
    description: "Jupiter is the fifth planet from the Sun and the largest in the Solar System. It is a gas giant with a mass one-thousandth that of the Sun, but two-and-a-half times that of all the other planets combined.",
    radius: "69,911 km",
    mass: "1.90 × 10²⁷ kg",
    density: "1.33 g/cm³",
    orbitalPeriod: "11.9 years",
    rotationPeriod: "9.9 hours",
    moons: "79",
    gravity: "24.8 m/s²",
    discoverer: "Known since antiquity",
    discoveryDate: "Ancient",
    bodyType: "Gas Giant",
    volume: "1.431 × 10¹⁵ km³",
    perihelion: "740.6M km",
    aphelion: "816.4M km",
    eccentricity: "0.0489",
    inclination: "1.30°",
    axialTilt: "3.13°",
    temperature: "-108°C",
    escapeVelocity: "59.5 km/s",
    facts: [
      "Largest planet in Solar System",
      "Great Red Spot is giant storm",
      "Has a faint ring system",
      "Strongest magnetic field"
    ],
    color: "#fb923c",
    diameter: "139,820",
    massEarth: "317.8",
    type: "Gas Giant"
  },
  {
    id: "saturn",
    name: "Saturn",
    distance: "9.58 AU",
    description: "Saturn is the sixth planet from the Sun and the second-largest in the Solar System, after Jupiter. It is a gas giant with an average radius about nine times that of Earth. It has a prominent ring system.",
    radius: "58,232 km",
    mass: "5.68 × 10²⁶ kg",
    density: "0.69 g/cm³",
    orbitalPeriod: "29.5 years",
    rotationPeriod: "10.7 hours",
    moons: "82",
    gravity: "10.4 m/s²",
    discoverer: "Known since antiquity",
    discoveryDate: "Ancient",
    bodyType: "Gas Giant",
    volume: "8.271 × 10¹⁴ km³",
    perihelion: "1.35B km",
    aphelion: "1.51B km",
    eccentricity: "0.0565",
    inclination: "2.49°",
    axialTilt: "26.73°",
    temperature: "-139°C",
    escapeVelocity: "35.5 km/s",
    facts: [
      "Famous for its ring system",
      "Least dense planet (would float in water)",
      "Has hexagonal storm at north pole",
      "Titan is largest moon with atmosphere"
    ],
    color: "#facc15",
    diameter: "116,460",
    massEarth: "95.2",
    type: "Gas Giant"
  },
  {
    id: "uranus",
    name: "Uranus",
    distance: "19.22 AU",
    description: "Uranus is the seventh planet from the Sun. It has the third-largest planetary radius and fourth-largest planetary mass. Uranus is similar in composition to Neptune, and both have different bulk chemical composition.",
    radius: "25,362 km",
    mass: "8.68 × 10²⁵ kg",
    density: "1.27 g/cm³",
    orbitalPeriod: "84.0 years",
    rotationPeriod: "17.2 hours",
    moons: "27",
    gravity: "8.7 m/s²",
    discoverer: "William Herschel",
    discoveryDate: "1781",
    bodyType: "Ice Giant",
    volume: "6.833 × 10¹³ km³",
    perihelion: "2.74B km",
    aphelion: "3.00B km",
    eccentricity: "0.0472",
    inclination: "0.77°",
    axialTilt: "97.77°",
    temperature: "-197°C",
    escapeVelocity: "21.3 km/s",
    facts: [
      "Rotates on its side (extreme axial tilt)",
      "Discovered with a telescope",
      "Blue color from methane in atmosphere",
      "Has faint ring system"
    ],
    color: "#06b6d4",
    diameter: "50,724",
    massEarth: "14.5",
    type: "Ice Giant"
  },
  {
    id: "neptune",
    name: "Neptune",
    distance: "30.05 AU",
    description: "Neptune is the eighth and farthest-known Solar planet from the Sun. In the Solar System, it is the fourth-largest planet by diameter, the third-most-massive planet, and the densest giant planet.",
    radius: "24,622 km",
    mass: "1.02 × 10²⁶ kg",
    density: "1.64 g/cm³",
    orbitalPeriod: "164.8 years",
    rotationPeriod: "16.1 hours",
    moons: "14",
    gravity: "11.2 m/s²",
    discoverer: "Urbain Le Verrier, Johann Galle",
    discoveryDate: "1846",
    bodyType: "Ice Giant",
    volume: "6.254 × 10¹³ km³",
    perihelion: "4.46B km",
    aphelion: "4.54B km",
    eccentricity: "0.0086",
    inclination: "1.77°",
    axialTilt: "28.32°",
    temperature: "-201°C",
    escapeVelocity: "23.5 km/s",
    facts: [
      "Windiest planet (2,100 km/h winds)",
      "Discovered through mathematical predictions",
      "Great Dark Spot similar to Jupiter's",
      "Coldest planetary atmosphere"
    ],
    color: "#2563eb",
    diameter: "49,244",
    massEarth: "17.1",
    type: "Ice Giant"
  }
];

// Initialize planets when section is loaded
window.getPlanets = function() {
  // This function is called when Planets section is clicked
  // It sets up the event listeners and displays Earth by default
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
      
      // Update active card border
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

  // Update main details
  document.getElementById('planet-detail-image').src = `./images/${planetId}.png`;
  document.getElementById('planet-detail-name').textContent = planet.name;
  document.getElementById('planet-detail-description').textContent = planet.description;
  
  // Update statistics
  document.getElementById('planet-distance').textContent = planet.distance;
  document.getElementById('planet-radius').textContent = planet.radius;
  document.getElementById('planet-mass').textContent = planet.mass;
  document.getElementById('planet-density').textContent = planet.density;
  document.getElementById('planet-orbital-period').textContent = planet.orbitalPeriod;
  document.getElementById('planet-rotation').textContent = planet.rotationPeriod;
  document.getElementById('planet-moons').textContent = planet.moons;
  document.getElementById('planet-gravity').textContent = planet.gravity;
  
  // Update discovery info
  document.getElementById('planet-discoverer').textContent = planet.discoverer;
  document.getElementById('planet-discovery-date').textContent = planet.discoveryDate;
  document.getElementById('planet-body-type').textContent = planet.bodyType;
  document.getElementById('planet-volume').textContent = planet.volume;
  
  // Update orbital characteristics
  document.getElementById('planet-perihelion').textContent = planet.perihelion;
  document.getElementById('planet-aphelion').textContent = planet.aphelion;
  document.getElementById('planet-eccentricity').textContent = planet.eccentricity;
  document.getElementById('planet-inclination').textContent = planet.inclination;
  document.getElementById('planet-axial-tilt').textContent = planet.axialTilt;
  document.getElementById('planet-temp').textContent = planet.temperature;
  document.getElementById('planet-escape').textContent = planet.escapeVelocity;
  
  // Update facts
  var factsContainer = document.getElementById('planet-facts');
  factsContainer.innerHTML = '';
  planet.facts.forEach(function(fact) {
    var li = document.createElement('li');
    li.className = 'flex items-start';
    li.innerHTML = `<i class="fas fa-check text-green-400 mt-1 mr-2"></i><span class="text-slate-300">${fact}</span>`;
    factsContainer.appendChild(li);
  });
  
  // Update table row highlight
  updateTableHighlight(planetId);
}

function updateComparisonTable() {
  // Table is already populated in HTML, just need to update active row
  updateTableHighlight('earth');
}

function updateTableHighlight(planetId) {
  var tableRows = document.querySelectorAll('#planet-comparison-tbody tr');
  tableRows.forEach(function(row) {
    row.classList.remove('bg-blue-500/5');
    row.querySelector('td').classList.remove('bg-slate-800');
    row.querySelector('td').classList.add('bg-slate-800');
  });
  
  // Find and highlight the current planet's row
  var planetIndex = planetsData.findIndex(function(p) { return p.id === planetId; });
  if (planetIndex >= 0 && tableRows[planetIndex]) {
    tableRows[planetIndex].classList.add('bg-blue-500/5');
  }
}

// Navigation and Initialization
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
      if (!apodData.title) getApod();
      else displayApod();
    } else if (target === "launches") {
      if (launchesList.length === 0) getLaunches();
      else displayLaunches();
    } else if (target === "planets") {
      getPlanets();
    }
  };
}

// Initialize sidebar toggle
document.addEventListener('DOMContentLoaded', function() {
  var sidebarToggle = document.getElementById('sidebar-toggle');
  var sidebar = document.getElementById('sidebar');
  
  if (sidebarToggle && sidebar) {
    sidebarToggle.addEventListener('click', function() {
      sidebar.classList.toggle('sidebar-open');
    });
  }
  
  // Load default section (Today in Space)
  getApod();
});