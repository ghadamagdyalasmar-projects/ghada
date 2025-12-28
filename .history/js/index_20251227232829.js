// WRITE YOUR JS CODE HERE

var apodData = {};
var launchesList = [];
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
                <div class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50">
                    <img src="${
                      feat.image || ""
                    }" class="w-full h-full object-cover" onerror="this.src='https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop'">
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
    cartona += `
            <div class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">
              <div class="relative h-48 bg-slate-900/50 flex items-center justify-center">
                <img src="${
                  l.image || ""
                }" class="w-full h-full object-cover" onerror="this.src='https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop'">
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
    }
  };
}
getApod();

// جزء الكواكب بايظ مني خالص بجد مش راضي يظبط
// var planetsList = [];

// // 1. فنكشن جلب كل الكواكب (بتشتغل لما تدوس على زرار Planets في الجنب)
// window.getPlanets = async function() {
//     var url = "https://api.le-systeme-solaire.net/rest/bodies/";
//     try {
//         var res = await fetch(url);
//         var data = await res.json();

//         // فلترة: نجيب اللي isPlanet بتاعهم true فقط + ترتيبهم حسب البعد عن الشمس
//         planetsList = data.bodies.filter(function(b) { return b.isPlanet === true; })
//                                 .sort(function(a, b) { return a.semimajorAxis - b.semimajorAxis; });

//         displayPlanetsGrid();   // عرض الـ 8 كروت
//         displayPlanetsTable();  // عرض الجدول
//         getPlanetDetail('earth'); // عرض تفاصيل الأرض كبداية
//     } catch (error) {
//         console.error("Planet API Error: ", error);
//     }
// }

// // 2. كرتونة الـ 8 كروت الصغيرة
// function displayPlanetsGrid() {
//     var cartona = "";
//     for (var i = 0; i < planetsList.length; i++) {
//         var p = planetsList[i];
//         var pId = p.id.toLowerCase();
//         cartona += `
//             <div class="planet-card bg-slate-800/50 border border-slate-700 rounded-2xl p-4 transition-all cursor-pointer group"
//                  onclick="getPlanetDetail('${pId}')">
//               <div class="relative mb-3 h-24 flex items-center justify-center">
//                 <img class="w-20 h-20 object-contain group-hover:scale-110 transition-transform"
//                      src="./assets/images/${pId}.png" onerror="this.src='./assets/images/earth.png'">
//               </div>
//               <h4 class="font-semibold text-center text-sm">${p.englishName}</h4>
//               <p class="text-xs text-slate-400 text-center">${(p.semimajorAxis / 149597870.7).toFixed(2)} AU</p>
//             </div>
//         `;
//     }
//     document.getElementById('planets-grid').innerHTML = cartona;
// }

// // 3. جلب تفاصيل كوكب واحد (لما تدوس على كارت)
// window.getPlanetDetail = async function(id) {
//     var res = await fetch(`https://api.le-systeme-solaire.net/rest/bodies/${id}`);
//     var p = await res.json();

//     var container = document.getElementById('planet-details-content');
//     if(!container) return;

//     // ديزاين كرتونة التفاصيل الكبيرة (بالظبط زي اللي إنت بعته)
//     var cartona = `
//         <div class="grid grid-cols-1 xl:grid-cols-3 gap-4 md:gap-6">
//             <div class="xl:col-span-2 bg-slate-800/50 border border-slate-700 rounded-xl md:rounded-2xl p-4 md:p-6 lg:p-8">
//                 <div class="flex flex-col xl:flex-row xl:items-start space-y-4 xl:space-y-0">
//                     <div class="relative h-48 w-48 md:h-64 md:w-64 shrink-0 mx-auto xl:mr-6">
//                         <img class="w-full h-full object-contain" src="./assets/images/${p.id}.png" onerror="this.src='./assets/images/earth.png'">
//                     </div>
//                     <div class="flex-1">
//                         <div class="flex items-center justify-between mb-3 md:mb-4">
//                             <h3 class="text-2xl md:text-3xl font-space font-bold">${p.englishName}</h3>
//                             <button class="w-10 h-10 bg-slate-700 rounded-lg"><i class="far fa-heart"></i></button>
//                         </div>
//                         <p class="text-slate-300 mb-4 md:mb-6 leading-relaxed text-sm md:text-base">
//                             ${p.englishName} is a ${p.bodyType}. It has a gravity of ${p.gravity} m/s² and its mean radius is ${p.meanRadius.toLocaleString()} km.
//                             The average temperature here is ${(p.avgTemp - 273.15).toFixed(0)}°C.
//                         </p>
//                     </div>
//                 </div>
//                 <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
//                     <div class="bg-slate-900/50 rounded-lg p-4"><p class="text-xs text-slate-400 mb-1">Axis</p><p class="font-semibold text-sm">${(p.semimajorAxis / 149597870.7).toFixed(2)} AU</p></div>
//                     <div class="bg-slate-900/50 rounded-lg p-4"><p class="text-xs text-slate-400 mb-1">Radius</p><p class="font-semibold text-sm">${p.meanRadius.toLocaleString()} km</p></div>
//                     <div class="bg-slate-900/50 rounded-lg p-4"><p class="text-xs text-slate-400 mb-1">Gravity</p><p class="font-semibold text-sm">${p.gravity} m/s²</p></div>
//                     <div class="bg-slate-900/50 rounded-lg p-4"><p class="text-xs text-slate-400 mb-1">Moons</p><p class="font-semibold text-sm">${p.moons ? p.moons.length : 0}</p></div>
//                 </div>
//             </div>

//             <div class="space-y-6">
//                 <div class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
//                     <h4 class="font-semibold mb-4 flex items-center text-blue-400"><i class="fas fa-info-circle mr-2"></i> Orbital Info</h4>
//                     <div class="space-y-3 text-sm">
//                         <div class="flex justify-between border-b border-slate-700 pb-2"><span class="text-slate-400">Discovery</span><span>${p.discoveryDate || 'Ancient'}</span></div>
//                         <div class="flex justify-between border-b border-slate-700 pb-2"><span class="text-slate-400">Temp</span><span>${(p.avgTemp - 273.15).toFixed(0)}°C</span></div>
//                         <div class="flex justify-between"><span class="text-slate-400">Orbit</span><span>${p.sideralOrbit.toFixed(0)} days</span></div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     `;
//     container.innerHTML = cartona;
// }

// // 4. كرتونة الجدول (Comparison)
// function displayPlanetsTable() {
//     var cartona = "";
//     for (var i = 0; i < planetsList.length; i++) {
//         var p = planetsList[i];
//         cartona += `
//             <tr class="hover:bg-slate-800/30 transition-colors">
//                 <td class="px-6 py-4 sticky left-0 bg-slate-800 font-semibold">${p.englishName}</td>
//                 <td class="px-6 py-4">${(p.semimajorAxis / 149597870.7).toFixed(2)}</td>
//                 <td class="px-6 py-4">${(p.meanRadius * 2).toLocaleString()}</td>
//                 <td class="px-6 py-4">${p.moons ? p.moons.length : 0}</td>
//                 <td class="px-6 py-4"><span class="px-2 py-1 rounded text-xs bg-blue-500/20 text-blue-400">${p.bodyType}</span></td>
//             </tr>
//         `;
//     }
//     document.getElementById('planet-table-body').innerHTML = cartona;
// }
// var navLinks = document.querySelectorAll('.nav-link');
// var sections = document.querySelectorAll('.app-section');

// for (var i = 0; i < navLinks.length; i++) {
//     navLinks[i].onclick = function(e) {
//         e.preventDefault();
//         var target = this.getAttribute('data-section');

//         sections.forEach(s => s.classList.add('hidden'));
//         document.getElementById(target).classList.remove('hidden');

//         // لما يدوس على سكشن الكواكب يروح يجيبهم
//         if (target === 'planets') {
//             getPlanets();
//         } else if (target === 'launches') {
//             getLaunches();
//         } else if (target === 'today-in-space') {
//             getApod();
//         }
//     };
// }