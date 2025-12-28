// تغيير أسماء المتغيرات الأساسية
var nasaImage = {};
var spaceLaunches = [];
var planetsInfo = planetsData; // سنستخدم نفس المصفوفة

// 1. NASA APOD Functions
async function fetchSpacePhoto(selectedDate = "") {
    const apiKey = "Ahw6YRcSmFOy7WXMXFRLx30Wd7Dz62ywr7Uq3akA";
    const apiUrl = `https://api.nasa.gov/planetary/apod?api_key=${apiKey}${selectedDate ? `&date=${selectedDate}` : ""}`;
    
    try {
        const response = await fetch(apiUrl);
        if (!response.ok) throw new Error("Failed to fetch from NASA");
        nasaImage = await response.json();
        renderSpacePhoto();
    } catch (err) {
        console.log("NASA API Error:", err);
    }
}

function renderSpacePhoto() {
    const container = document.getElementById("apod-parent");
    if (!container) return;
    
    const currentDate = nasaImage.date;
    const maxDate = new Date().toISOString().split("T")[0];
    
    container.innerHTML = `
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div>
                <h2 class="text-xl md:text-2xl font-space font-bold mb-1">Today in Space</h2>
                <p class="text-slate-400 text-xs md:text-sm">Astronomy Picture of the Day - ${currentDate}</p>
            </div>
            <div class="flex items-center space-x-2 md:space-x-3">
                <label for="apod-date-input" class="date-input-wrapper">
                    <input type="date" id="apod-date-input" class="custom-date-input" value="${currentDate}" max="${maxDate}" min="1995-06-16" />
                    <span class="text-sm">${currentDate}</span>
                </label>
                <button onclick="loadSelectedDate()" class="px-3 md:px-4 py-2 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold text-sm flex items-center space-x-1 md:space-x-2">
                    <i class="fas fa-search"></i><span class="hidden sm:inline">Load</span>
                </button>
                <button onclick="fetchSpacePhoto('')" class="px-3 md:px-4 py-2 bg-slate-800 border border-slate-700 rounded-xl hover:bg-slate-700 transition-colors font-semibold text-sm">Today</button>
            </div>
        </div>
        <div class="grid grid-cols-1 xl:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
            <div class="xl:col-span-2">
                <div class="relative rounded-2xl overflow-hidden group h-[300px] md:h-[400px] lg:h-[600px] bg-slate-800/50 flex items-center justify-center">
                    <img class="w-full h-full object-cover" src="${nasaImage.url}" alt="${nasaImage.title}" />
                    <div class="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                        <div class="absolute bottom-6 left-6 right-6">
                            <a href="${nasaImage.hdurl || nasaImage.url}" target="_blank" class="w-full block text-center py-3 bg-white/10 backdrop-blur-md rounded-lg font-semibold hover:bg-white/20 transition-colors">
                                <i class="fas fa-expand mr-2"></i>View Full Resolution
                            </a>
                        </div>
                    </div>
                </div>
            </div>
            <div class="space-y-4 md:space-y-6">
                <div class="bg-slate-800/50 border border-slate-700 rounded-xl md:rounded-2xl p-4 md:p-6">
                    <h3 class="text-lg md:text-2xl font-semibold mb-3 md:mb-4">${nasaImage.title}</h3>
                    <div class="flex items-center space-x-4 mb-4 text-sm text-slate-400">
                        <span><i class="far fa-calendar mr-2"></i>${currentDate}</span>
                    </div>
                    <p class="text-slate-300 leading-relaxed mb-4">${nasaImage.explanation}</p>
                    <div class="text-xs text-slate-400 italic mb-4">&copy; ${nasaImage.copyright || "NASA / JPL"}</div>
                </div>
                <div class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
                    <h4 class="font-semibold mb-3 flex items-center"><i class="fas fa-info-circle text-blue-400 mr-2"></i> Image Details</h4>
                    <div class="space-y-3 text-sm">
                        <div class="flex justify-between"><span class="text-slate-400">Date</span><span>${currentDate}</span></div>
                        <div class="flex justify-between"><span class="text-slate-400">Media Type</span><span>${nasaImage.media_type}</span></div>
                        <div class="flex justify-between"><span class="text-slate-400">Source</span><span>NASA APOD</span></div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function loadSelectedDate() {
    const datePicker = document.getElementById("apod-date-input");
    if (datePicker && datePicker.value) {
        fetchSpacePhoto(datePicker.value);
    }
}

// 2. Launches Functions
async function loadUpcomingLaunches() {
    const apiEndpoint = "https://ll.thespacedevs.com/2.2.0/launch/upcoming/?limit=10";
    
    try {
        const response = await fetch(apiEndpoint);
        const data = await response.json();
        spaceLaunches = data.results;
        displayLaunchData();
    } catch (err) {
        console.log("Launch Data Error:", err);
    }
}

function displayLaunchData() {
    const container = document.getElementById("launches-parent");
    if (!container || spaceLaunches.length === 0) return;
    
    const featured = spaceLaunches[0];
    const statusClass = featured.status.abbrev === "Go" 
        ? "bg-green-500/20 text-green-400" 
        : "bg-yellow-500/20 text-yellow-400";
    
    let htmlContent = `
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
                                <span class="px-4 py-1.5 ${statusClass} rounded-full text-sm font-semibold">${featured.status.abbrev}</span>
                            </div>
                            <h3 class="text-3xl font-bold mb-3 leading-tight">${featured.name}</h3>
                            <div class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400">
                                <div class="flex items-center gap-2"><i class="fas fa-building"></i><span>${featured.launch_service_provider.name}</span></div>
                                <div class="flex items-center gap-2"><i class="fas fa-rocket"></i><span>${featured.rocket.configuration.full_name}</span></div>
                            </div>
                            <div class="grid xl:grid-cols-2 gap-4 mb-6">
                                <div class="bg-slate-900/50 rounded-xl p-4">
                                    <p class="text-xs text-slate-400 mb-1 flex items-center gap-2"><i class="fas fa-calendar"></i> Launch Date</p>
                                    <p class="font-semibold">${new Date(featured.net).toLocaleDateString()}</p>
                                </div>
                                <div class="bg-slate-900/50 rounded-xl p-4">
                                    <p class="text-xs text-slate-400 mb-1 flex items-center gap-2"><i class="fas fa-map-marker-alt"></i> Location </p>
                                    <p class="font-semibold text-sm">${featured.pad.location.name}</p>
                                </div>
                            </div>
                            <p class="text-slate-300 leading-relaxed mb-6 line-clamp-3">${featured.mission ? featured.mission.description : "No description available."}</p>
                        </div>
                        <div class="flex items-center gap-4">
                            <button class="px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2 flex-1">
                                <i class="fas fa-info-circle"></i> View Full Details
                            </button>
                            
                            <div class="flex items-center gap-2">
                                <button class="w-12 h-12 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors flex items-center justify-center">
                                    <i class="fas fa-bell text-lg"></i>
                                </button>
                                <button class="w-12 h-12 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors flex items-center justify-center">
                                    <i class="fas fa-share-alt text-lg"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                    <div class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50">
                        <img src="${featured.image || ""}" class="w-full h-full object-cover" onerror="this.src='https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop'">
                        <div class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"></div>
                    </div>
                </div>
            </div>
        </div>

        <div class="mb-6"><h3 class="text-xl font-semibold mb-4">All Upcoming Launches</h3></div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    `;
    
    // إضافة باقي الإطلاقات
    for (let idx = 1; idx < spaceLaunches.length; idx++) {
        const launch = spaceLaunches[idx];
        const statusBg = launch.status.abbrev === "Go" ? "bg-green-500/90" : "bg-yellow-500/90";
        
        htmlContent += `
            <div class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">
                <div class="relative h-48 bg-slate-900/50 flex items-center justify-center">
                    <img src="${launch.image || ""}" class="w-full h-full object-cover" onerror="this.src='https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop'">
                    <div class="absolute top-3 right-3"><span class="px-3 py-1 ${statusBg} text-white backdrop-blur-sm rounded-full text-xs font-semibold">${launch.status.abbrev}</span></div>
                </div>
                <div class="p-5">
                    <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">${launch.name}</h4>
                    <p class="text-sm text-slate-400 mb-4"><i class="fas fa-building mr-2"></i>${launch.launch_service_provider.name}</p>
                    <div class="space-y-2 text-sm text-slate-300">
                        <p><i class="fas fa-calendar mr-2 text-slate-500"></i>${new Date(launch.net).toLocaleDateString()}</p>
                        <p><i class="fas fa-rocket mr-2 text-slate-500"></i>${launch.rocket.configuration.full_name}</p>
                    </div>
                    <div class="flex items-center gap-2 pt-4 border-t border-slate-700 mt-4">
                        <button class="flex-1 px-4 py-2 bg-slate-700 rounded-lg text-sm font-semibold">Details</button>
                        <button class="px-3 py-2 bg-slate-700 rounded-lg"><i class="far fa-heart"></i></button>
                    </div>
                </div>
            </div>
        `;
    }
    
    htmlContent += `</div>`;
    container.innerHTML = htmlContent;
}

// 3. Planets Functions
function initPlanetsSection() {
    setupPlanetCardListeners();
    showPlanetDetails('earth');
    highlightPlanetInTable('earth');
}

function setupPlanetCardListeners() {
    const cards = document.querySelectorAll('.planet-card');
    
    cards.forEach(card => {
        card.addEventListener('click', () => {
            const planetId = card.getAttribute('data-planet-id');
            showPlanetDetails(planetId);
            
            // إعادة تعيين الحدود
            cards.forEach(c => {
                c.style.borderColor = '#334155';
            });
            card.style.borderColor = card.getAttribute('style').match(/--planet-color:( #[a-f0-9]+)/)[1] + '80';
        });
    });
}

function showPlanetDetails(planetId) {
    const planet = planetsInfo.find(p => p.id === planetId);
    if (!planet) return;
    
    // تحديث التفاصيل الرئيسية
    document.getElementById('planet-detail-image').src = `./images/${planetId}.png`;
    document.getElementById('planet-detail-name').textContent = planet.name;
    document.getElementById('planet-detail-description').textContent = planet.description;
    
    // تحديث الإحصائيات
    document.getElementById('planet-distance').textContent = planet.distance;
    document.getElementById('planet-radius').textContent = planet.radius;
    document.getElementById('planet-mass').textContent = planet.mass;
    document.getElementById('planet-density').textContent = planet.density;
    document.getElementById('planet-orbital-period').textContent = planet.orbitalPeriod;
    document.getElementById('planet-rotation').textContent = planet.rotationPeriod;
    document.getElementById('planet-moons').textContent = planet.moons;
    document.getElementById('planet-gravity').textContent = planet.gravity;
    
    // تحديث معلومات الاكتشاف
    document.getElementById('planet-discoverer').textContent = planet.discoverer;
    document.getElementById('planet-discovery-date').textContent = planet.discoveryDate;
    document.getElementById('planet-body-type').textContent = planet.bodyType;
    document.getElementById('planet-volume').textContent = planet.volume;
    
    // تحديث الخصائص المدارية
    document.getElementById('planet-perihelion').textContent = planet.perihelion;
    document.getElementById('planet-aphelion').textContent = planet.aphelion;
    document.getElementById('planet-eccentricity').textContent = planet.eccentricity;
    document.getElementById('planet-inclination').textContent = planet.inclination;
    document.getElementById('planet-axial-tilt').textContent = planet.axialTilt;
    document.getElementById('planet-temp').textContent = planet.temperature;
    document.getElementById('planet-escape').textContent = planet.escapeVelocity;
    
    // تحديث الحقائق
    const factsContainer = document.getElementById('planet-facts');
    factsContainer.innerHTML = '';
    planet.facts.forEach(fact => {
        const listItem = document.createElement('li');
        listItem.className = 'flex items-start';
        listItem.innerHTML = `<i class="fas fa-check text-green-400 mt-1 mr-2"></i><span class="text-slate-300">${fact}</span>`;
        factsContainer.appendChild(listItem);
    });
    
    highlightPlanetInTable(planetId);
}

function highlightPlanetInTable(planetId) {
    const rows = document.querySelectorAll('#planet-comparison-tbody tr');
    rows.forEach(row => {
        row.classList.remove('bg-blue-500/5');
    });
    
    const planetIndex = planetsInfo.findIndex(p => p.id === planetId);
    if (planetIndex >= 0 && rows[planetIndex]) {
        rows[planetIndex].classList.add('bg-blue-500/5');
    }
}

// 4. Navigation and Initialization
function setupNavigation() {
    const navItems = document.querySelectorAll(".nav-link");
    const pageSections = document.querySelectorAll(".app-section");
    
    navItems.forEach(item => {
        item.addEventListener("click", function(e) {
            e.preventDefault();
            const targetSection = this.getAttribute("data-section");
            
            // إخفاء كل الأقسام
            pageSections.forEach(section => section.classList.add("hidden"));
            document.getElementById(targetSection).classList.remove("hidden");
            
            // تحديث التنقل النشط
            navItems.forEach(link => link.classList.remove("bg-blue-500/10", "text-blue-400"));
            this.classList.add("bg-blue-500/10", "text-blue-400");
            
            // تحميل المحتوى المناسب
            if (targetSection === "today-in-space") {
                if (!nasaImage.title) fetchSpacePhoto();
                else renderSpacePhoto();
            } else if (targetSection === "launches") {
                if (spaceLaunches.length === 0) loadUpcomingLaunches();
                else displayLaunchData();
            } else if (targetSection === "planets") {
                initPlanetsSection();
            }
        });
    });
}

// 5. Initialize on DOM Load
document.addEventListener('DOMContentLoaded', function() {
    const sidebarToggle = document.getElementById('sidebar-toggle');
    const sidebar = document.getElementById('sidebar');
    
    if (sidebarToggle && sidebar) {
        sidebarToggle.addEventListener('click', () => {
            sidebar.classList.toggle('sidebar-open');
        });
    }
    
    setupNavigation();
    fetchSpacePhoto();
});