/* =====================================================
   PROJECTS shown on the homepage. One entry per card, in page order.
     size   : "feature" (2x2) · "tall" (1x2) · "wide" (2x1) · "" (normal)
     type   : "interactive" · "video" · "map"  (drives the filter buttons)
     thumb  : picture on the card
     loop   : short silent clip that plays on the card (videos only)
     open   : the full project
     view   : how the viewer shows it: "iframe" · "video" · "image" · "external"
     frame  : optional other address for the viewer (e.g. Google Drive /preview)
     isNew  : shows the New label
   Only the first RECENT_VISIBLE cards show until "Show all" is pressed.
   The three "Short clip" videos open their preview clip, because the full
   videos are not in the repository. When you add one, point "open" at it.
   ===================================================== */
const RECENT_VISIBLE = 9;
const RECENT_PROJECTS = [
  {
    title: "When the Mountain Fell: The Trishuli Flood",
    place: "Nepal",
    meta: "3D Terrain · Glacial Hazard · Debris Flow · Storytelling",
    description: "A 3D terrain story following the debris flow from the north face of Langtang Lirung down the Trishuli River, past Syafrubesi, Betrawati and Devighat.",
    type: "video", badge: "Short clip", size: "feature", isNew: true,
    thumb: "projects/thumbs/nepal-trishuli-flood.webp",
    loop: "projects/previews/nepal-trishuli-flood.mp4",
    open: "projects/previews/nepal-trishuli-flood.mp4", view: "video",
  },
  {
    title: "One Bay, One Year: Bay of Bengal Currents",
    place: "Bay of Bengal",
    meta: "Oceanography · Particle Flow · Sea Temperature",
    description: "A year of daily ocean surface currents in the Bay of Bengal, drawn as flowing particles and coloured by sea surface temperature.",
    type: "video", badge: "Short clip", size: "tall", isNew: true,
    thumb: "projects/thumbs/bay-of-bengal-currents.webp",
    loop: "projects/previews/bay-of-bengal-currents.mp4",
    open: "projects/previews/bay-of-bengal-currents.mp4", view: "video"
  },
  {
    title: "Night Lights of Every Country",
    place: "Global",
    meta: "VIIRS 2024 · Interactive Globe · Rankings",
    description: "A 3D globe of 2024 VIIRS night-time lights. Compare how brightly each country shines and rank nations per km² or per person.",
    type: "interactive", badge: "Interactive", size: "", isNew: true,
    thumb: "projects/thumbs/night-lights-globe.webp",
    open: "projects/night-lights-globe.html", view: "iframe"
  },
  {
    title: "Every Cyclone That Hit Bangladesh",
    place: "Bangladesh",
    meta: "NOAA IBTrACS · Hazards · 1877–2025",
    description: "150 years of cyclone tracks passing within 100 km of Bangladesh, with a guided story, a tower of storms by year and the deadliest events.",
    type: "interactive", badge: "Interactive", size: "", isNew: true,
    thumb: "projects/thumbs/bangladesh-cyclone-tower.webp",
    open: "projects/bangladesh-cyclone-tower.html", view: "iframe"
  },
  {
    title: "Dhaka Terrain Story",
    place: "Dhaka",
    meta: "3D Terrain · Land Cover · Animation",
    description: "A cinematic 3D terrain of Dhaka District that moves through elevation, water and flooding, vegetation, land cover, built-up area and population.",
    type: "video", badge: "Video", size: "", light: true,
    thumb: "projects/thumbs/dhaka-terrain-story.webp",
    loop: "projects/previews/dhaka-terrain-story.mp4",
    open: "images/Dhaka_Terrain_Story.mp4", view: "video"
  },
  {
    title: "How GPS Finds the Shortest Path",
    place: "Dhaka",
    meta: "Network Analysis · Dijkstra · Road Network",
    description: "Dijkstra's algorithm searching Dhaka's road network node by node, from Mirpur to Motijheel, until it finds the 11.1 km shortest route.",
    type: "video", badge: "Short clip", size: "tall", isNew: true,
    thumb: "projects/thumbs/dhaka-dijkstra.webp",
    loop: "projects/previews/dhaka-dijkstra.mp4",
    open: "projects/previews/dhaka-dijkstra.mp4", view: "video"
  },
  {
    title: "The World's River Pulse",
    place: "Global",
    meta: "GEOGLOWS v2 · 3D Map · Daily Discharge since 2025",
    description: "Every big river on Earth, every day since January 2025. Height is that day's discharge; colour shows how close each river runs to its highest flow since 1940.",
    type: "interactive", badge: "Interactive", size: "wide", isNew: true,
    thumb: "projects/thumbs/world-river-pulse.webp",
    open: "projects/world-river-pulse.html", view: "iframe"
  },
  {
    title: "Earth's Fire Calendar",
    place: "Global",
    meta: "ESA Fire_cci · Globe · 2001–2020",
    description: "Twenty years of monthly burned area on a globe. Watch Africa's fire belt swing north and south of the equator with the dry season.",
    type: "interactive", badge: "Interactive", size: "", isNew: true,
    thumb: "projects/thumbs/earth-fire-calendar.webp",
    open: "projects/earth-fire-calendar.html", view: "iframe"
  },
  {
    title: "36 Months of Bangladesh Rain",
    place: "Bangladesh",
    meta: "CHIRPS v3 · 3D Map · 2023–2026",
    description: "Bangladesh rainfall as a 3D surface, with a new map every five days for three years. Pick a division to zoom in and chart its rain.",
    type: "interactive", badge: "Interactive", size: "", isNew: true,
    thumb: "projects/thumbs/bangladesh-rain-3d.webp",
    open: "projects/bangladesh-rain-3d.html", view: "iframe"
  },

  /* ---- shown after "Show all" ---- */
  {
    title: "Dhaka Demographic Explorer",
    place: "Dhaka",
    meta: "Census 2022 · WorldPop · Walk & Cycle Catchments",
    description: "Drop a pin anywhere in Dhaka and see who lives inside a walking, cycling or radius catchment, using the 2022 census and a population grid.",
    type: "interactive", badge: "Interactive", size: "wide", isNew: true,
    thumb: "projects/thumbs/dhaka-demographic-explorer.webp",
    open: "projects/dhaka-demographic-explorer.html", view: "iframe"
  },
  {
    title: "Where Bangladesh's Water Comes From",
    place: "Bangladesh",
    meta: "GEOGLOWS · CHIRPS · River Flow · 2025–2026",
    description: "Animated river water from the Ganges, the Brahmaputra and local rain, showing how each source fills Bangladesh's rivers day by day.",
    type: "interactive", badge: "Interactive", size: "", isNew: true,
    thumb: "projects/thumbs/bangladesh-water-story.webp",
    open: "projects/bangladesh-water-story.html", view: "iframe"
  },
  {
    title: "3D Bangladesh Terrain and Bathymetry",
    place: "Bangladesh",
    meta: "3D Mapping · Terrain · Bathymetry",
    description: "Interactive three-dimensional visualization of Bangladesh terrain and bathymetric characteristics.",
    type: "interactive", badge: "Interactive 3D", size: "", light: true,
    thumb: "projects/thumbs/3d-bangladesh-terrain.webp",
    /* External GitHub Pages may refuse iframes, so it opens in a new tab. */
    open: "https://khalidbinshofiq.github.io/khalidbinshofiq/", view: "external"
  },
  {
    title: "3D Flood Simulation",
    place: "Simulation",
    meta: "Flood · 3D Simulation · Spatial Analysis",
    description: "Three-dimensional flood simulation illustrating spatial inundation and urban-environmental conditions.",
    type: "video", badge: "Video", size: "", light: true,
    thumb: "projects/thumbs/3d-flood-simulation.webp",
    open: "https://drive.google.com/file/d/1QferSxE1JlJT88g9bynRx6BPirqv8vDT/view?usp=sharing",
    frame: "https://drive.google.com/file/d/1QferSxE1JlJT88g9bynRx6BPirqv8vDT/preview",
    view: "iframe"
  },
  {
    title: "Habitat Mapping of Coastal Bangladesh",
    place: "Cox's Bazar",
    meta: "Habitat · Coastal GIS · Remote Sensing",
    description: "Habitat maps of Cox's Bazar, Maheshkhali Island and Kutubdia for the district master plan, built from satellite data checked with field surveys.",
    type: "map", badge: "Map Series", size: "", light: true,
    thumb: "projects/thumbs/coastal-habitat-mapping.webp",
    open: "research/habitat.png", view: "image"
  },
  {
    title: "Space Syntax Analysis",
    place: "Kaliganj",
    meta: "Urban Form · Angular Segment Analysis · Road Network",
    description: "Angular segment analysis of the Kaliganj road network, comparing normalised choice and integration across several search radii.",
    type: "map", badge: "Map", size: "", light: true,
    thumb: "projects/thumbs/space-syntax-analysis.webp",
    open: "images/SpaceSyntaxAnalysis.png", view: "image"
  },
  {
    title: "World Bivariate Climate Map",
    place: "Global",
    meta: "Cartography · Climate · Bivariate Mapping",
    description: "Bivariate cartographic visualization designed to communicate two climate dimensions simultaneously across the world.",
    type: "map", badge: "Map", size: "", light: true,
    thumb: "projects/thumbs/world-bivariate-climate.webp",
    open: "images/World%20Bivariate%20Climate%20Map.jpeg", view: "image"
  },
  {
    title: "3D Land Cover Map of South America",
    place: "South America",
    meta: "Land Cover · 3D Cartography · Remote Sensing",
    description: "Three-dimensional land-cover map of South America combining land-cover classes with terrain relief to show regional landscape patterns.",
    type: "map", badge: "3D Poster", size: "",
    thumb: "projects/thumbs/south-america-land-cover.webp",
    open: "images/Land%20Cover%203D%20Poster.jpeg", view: "image"
  }
];
