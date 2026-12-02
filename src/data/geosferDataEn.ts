export interface SubMaterialEn {
  title: string;
  summary: string;
  paragraphs: string[];
}

export interface ChapterEn {
  title: string;
  subtitle: string;
  sphereName: string;
  learningObjective: string;
  subMaterials: Record<string, SubMaterialEn>;
}

export const geosferChaptersEn: Record<string, ChapterEn> = {
  litosfer: {
    title: "Lithosphere Dynamics",
    subtitle: "Earth's Layered Structure, Endogenic–Exogenic Forces & Geological Disaster Mitigation",
    sphereName: "Lithosphere",
    learningObjective:
      "Identify Earth's internal layers and landform-shaping forces, and formulate contextual geological disaster mitigation strategies.",
    subMaterials: {
      "litosfer-1": {
        title: "Earth's Layered Structure & Rock Types",
        summary: "Characteristics of the crust, mantle, liquid outer core, and solid inner core composing Earth's lithosphere.",
        paragraphs: [
          "Earth's Crust: The outermost solid, brittle shell of Earth ranging from 5–70 km thick. It consists of continental crust (granitic rocks rich in silica-aluminum/SiAl, 30–70 km thick, density ±2.7 g/cm³) and oceanic crust (basaltic rocks rich in silica-magnesium/SiMa, 5–10 km thick, density ±3.0 g/cm³). This density difference causes oceanic crust to subduct beneath continental crust during convergent plate collisions.",
          "Earth's Mantle: The largest internal layer accounting for ~84% of Earth's volume, extending to 2,900 km depth at 1,000°C–3,700°C. Its upper section includes the plastic, semi-molten asthenosphere where slow thermal convection currents drive tectonic plate motion, separated from the crust by the Mohorovičić Discontinuity.",
          "Earth's Core: Divided into the liquid iron-nickel Outer Core (2,900–5,150 km depth), which generates Earth's magnetic field (magnetosphere) via the geodynamo effect, and the solid Inner Core (5,150–6,371 km depth), kept solid by extreme hydrostatic pressure despite temperatures reaching 5,400°C.",
          "Rock Cycle & Classification: The lithosphere comprises three major rock groups transforming within the geological cycle: (1) Igneous rocks formed from cooling magma underground (plutonic/granite) or at the surface (volcanic/basalt, andesite); (2) Sedimentary rocks formed through weathering, transport, and lithification (sandstone, conglomerate, limestone); and (3) Metamorphic rocks altered by intense heat and pressure (marble, slate, quartzite).",
          "Contextual Implications in East Java: Rock formations around Madiun and the slopes of Mount Wilis are dominated by Quaternary volcanic rocks (andesite and tuff) in the highlands and fine-grained alluvial deposits across the Bengawan Madiun floodplain, directly influencing building foundation stability, soil fertility, and seismic shaking amplification.",
        ],
      },
      "litosfer-2": {
        title: "Endogenic & Exogenic Forces Dynamics",
        summary: "Tectonism, volcanism, seismicity, and the role of weathering and erosion in shaping landforms.",
        paragraphs: [
          "Endogenic Forces (Constructive): Earth-shaping forces powered by internal geothermal energy that build new topographic relief. Key mechanisms include tectonism—both slow, broad epeirogenic movements and rapid orogenic mountain-building (anticline-syncline folds and horst-graben faults)—along with volcanism and earthquakes.",
          "Volcanism & Magma Activity: The ascent of magma from the asthenosphere into the lithosphere via intrusion (batholiths, laccoliths, sills, diatremes) or extrusion to the surface. Eruption style depends on silica content and viscosity: fluid basaltic magma produces effusive lava flows, whereas viscous, gas-rich andesitic-rhyolitic magma triggers explosive eruptions typical of Java's stratovolcanoes.",
          "Seismicity (Earthquakes): Ground vibrations caused by the sudden release of elastic strain energy along subduction zones or active faults. Seismic analysis distinguishes the hypocenter (underground focus), epicenter (surface projection), and primary (P), secondary (S), and destructive surface waves (Love & Rayleigh).",
          "Exogenic Forces (Destructive): Surface-remodeling agents originating from the atmosphere, hydrosphere, and biosphere. Processes include mechanical/physical weathering (thermal expansion and frost action), chemical weathering (karst carbonation), and biological weathering, followed by mass wasting, water/wind/wave erosion, and lowland sedimentation.",
          "Interaction in the Madiun–Wilis Corridor: Western East Java's landscape reflects a dynamic balance between endogenic uplift of the Mount Wilis and Lawu volcanic complexes and exogenic humid-tropical weathering, slope erosion, and fertile alluvial deposition across the Bengawan Madiun–Caruban plain.",
        ],
      },
      "litosfer-3": {
        title: "Geological Disaster Mitigation & Ring of Fire",
        summary: "Adaptation and mitigation strategies for earthquakes, tsunamis, and volcanic eruptions in Indonesia.",
        paragraphs: [
          "Strategic Position on the Pacific Ring of Fire: Convergence of three major active tectonic plates—the Indo-Australian Plate moving northward at ±6–7 cm/year, the Eurasian Plate, and the Pacific Plate—gives Indonesia over 127 active Type-A volcanoes alongside active subduction trenches and inland faults (such as the Kendeng and Grindulu faults in East Java).",
          "Disaster Risk Analysis (HOTS C4): Geological disaster risk depends not only on hazard magnitude, but also on physical, social, and economic vulnerability as well as community capacity. Geography emphasizes mapping Volcanic Hazard Zones (KRB I, II, and III) prior to zoning settlements and public facilities.",
          "Structural Mitigation: Physical risk reduction through disaster-resilient engineering, including earthquake-resistant building codes (SNI 1726), retaining walls and gabions on landslide-prone slopes, sabo dams to channel cold volcanic lahars, seismograph networks, and coastal tsunami breakwaters.",
          "Non-Structural Mitigation & School Preparedness: Strengthening community capacity via hazard-informed Spatial Planning (RTRW), Early Warning Systems (BMKG InaTEWS), and regular independent evacuation drills at schools such as SMA Negeri 1 Mejayan.",
          "Evacuation & Rapid Response Procedures: Identifying open assembly points clear of power lines and tall buildings, practicing 'Drop, Cover, and Hold On' during shaking, and preparing a 72-hour emergency go-bag with vital documents, first-aid supplies, drinking water, and a flashlight.",
        ],
      },
    },
  },
  pedosfer: {
    title: "Pedosphere Dynamics",
    subtitle: "Soil-Forming Processes & Factors, O-A-E-B-C-R Horizon Profiles & Land Conservation",
    sphereName: "Pedosphere",
    learningObjective:
      "Analyze soil genesis processes, physical-chemical properties of soil horizons, and formulate sustainable soil conservation techniques.",
    subMaterials: {
      "pedosfer-1": {
        title: "Soil-Forming Processes and Factors",
        summary: "Interaction of climate, organisms, parent material, topography, and time in pedogenesis.",
        paragraphs: [
          "Concept of Pedogenesis: According to V.V. Dokuchaev and Hans Jenny, soil is a dynamic natural body shaped by five interacting factors: Climate (cl), Organisms (o), Relief/Topography (r), Parent Material (p), and Time (t). Changing even one factor yields distinct soil types and fertility from identical parent rock.",
          "Role of Climate & Tropical Weathering: In humid tropical climates like Indonesia, year-round warmth and heavy rainfall (>2,000 mm/year) accelerate chemical weathering (hydrolysis, oxidation, dissolution), creating deeper soil profiles far faster than in temperate or polar regions.",
          "Parent Material & Organisms: Volcanic ash and lahar from Mount Wilis yield fertile, porous Andosol soils rich in phosphorus and potassium, whereas limestone forms more alkaline Mediterranean or Rendzina soils. Microbes, earthworms, and plant roots decompose litter into humus that stabilizes soil aggregates.",
          "Topography & Time Effects: On steep slopes (>30%), surface erosion often outpaces soil formation, leaving thin profiles (Entisol/Inceptisol). Conversely, gentle lowlands and river valleys accumulate fine sediments over centuries to form fertile Alluvial soils.",
          "Physical & Chemical Soil Properties: Pedosphere fertility is assessed via soil texture (sand, silt, clay proportions), granular structure, porosity, cation exchange capacity (CEC), and soil acidity (optimal pH 6.0–7.0 for nutrient uptake).",
        ],
      },
      "pedosfer-2": {
        title: "Soil Horizon Profile & Characteristics (O-A-E-B-C-R)",
        summary: "Identifying vertical soil layers from organic surface litter down to unweathered bedrock.",
        paragraphs: [
          "Vertical Soil Profile Concept: Excavating soil vertically reveals horizontal layers differing in color, texture, and chemistry called soil horizons. The O-A-E-B-C-R sequence serves as a primary indicator of soil maturity and agricultural potential.",
          "Horizon O (Organic) & Horizon A (Topsoil): Horizon O is the uppermost forest or garden layer composed of dark decomposing leaf litter and humus. Beneath it lies Horizon A (15–35 cm topsoil), an intimate mix of weathered minerals and organic matter serving as the main root zone for crops.",
          "Horizon E (Eluviation / Leaching): A pale grayish layer common under high-rainfall forest soils where percolating rainwater washes clay, iron, aluminum, and organics downward, leaving lighter quartz and silt grains behind.",
          "Horizon B (Subsoil / Illuviation): The accumulation zone receiving leached materials from Horizons A and E. Denser, higher in clay, and often reddish or yellowish from oxidized iron (Fe) and aluminum (Al), it plays a vital role in storing groundwater reserves.",
          "Horizon C (Regolith) & Horizon R (Bedrock): Horizon C consists of partially weathered parent rock fragments largely untouched by roots or biological activity. At the base sits Horizon R, solid unweathered bedrock supplying primary minerals to upper layers.",
        ],
      },
      "pedosfer-3": {
        title: "Erosion Impacts & Critical Land Conservation",
        summary: "Vegetative, mechanical/civil engineering, and chemical methods to prevent soil degradation.",
        paragraphs: [
          "Stages & Forms of Water Erosion: Tropical soil degradation progresses from splash erosion on bare soil aggregates, to sheet erosion stripping uniform topsoil layers, rill erosion carving small channels, and deep gully erosion permanently scarring farmland.",
          "Ecological & Economic Degradation Impacts: Losing humus-rich Horizon A sharply cuts agricultural yields while silting irrigation canals, reservoirs, and downstream rivers—evident in heightened turbidity and sedimentation along the Madiun River during peak rainy seasons.",
          "Vegetative Conservation Methods: Protecting soil using living plants to absorb raindrop impact and bind soil with roots, including cover crops, agroforestry combining timber trees and seasonal crops, crop rotation, and contour strip cropping.",
          "Mechanical / Civil Engineering Methods: Physical terrain engineering to slow surface runoff and boost infiltration, notably bench terraces on steep slopes, contour ridges, grassed waterways, silt pits (rorak), and check dams.",
          "Chemical Methods & Urban Biopores: Applying natural or synthetic soil conditioners to stabilize aggregates, liming acidic soils with dolomite, and installing biopore infiltration holes (LRB) around settlements and SMA Negeri 1 Mejayan to curb runoff while producing compost.",
        ],
      },
    },
  },
  atmosfer: {
    title: "Atmosphere Dynamics",
    subtitle: "5 Atmospheric Layers, Weather & Climate Elements, Monsoon Winds & Global Climate Change",
    sphereName: "Atmosphere",
    learningObjective:
      "Analyze atmospheric vertical structure, weather and climate elements, monsoon circulation, and climate change impacts on food security.",
    subMaterials: {
      "atmosfer-1": {
        title: "Vertical Structure of the 5 Atmospheric Layers",
        summary: "Troposphere, Stratosphere, Mesosphere, Thermosphere/Ionosphere, and Exosphere temperature gradients.",
        paragraphs: [
          "Composition & Function: An atmospheric gas envelope exceeding 1,000 km in thickness, composed of Nitrogen (78.08%), Oxygen (20.95%), Argon (0.93%), Carbon Dioxide (0.04%), plus water vapor and aerosols. It stabilizes Earth's temperature, supports respiration, and shields life from harmful space radiation.",
          "Troposphere (0–12 km; ±16–18 km at the equator): The lowest layer holding nearly 80% of atmospheric mass and water vapor, where all weather (clouds, rain, winds, storms) occurs. Air temperature drops by ~0.6°C per 100 m elevation gain (lapse rate), explaining why Mount Wilis slopes feel much cooler than lowland Mejayan.",
          "Stratosphere (12–50 km): Temperature rises with altitude because the ozone layer (O₃, 20–35 km) absorbs solar ultraviolet (UV-B and UV-C) radiation. Calm, cloud-free air makes it ideal for long-haul commercial jet cruising.",
          "Mesosphere (50–85 km): The coldest atmospheric layer, plunging to -90°C at the mesopause. Despite thin air, gas friction burns up millions of incoming meteoroids daily before they reach Earth's surface.",
          "Thermosphere/Ionosphere (85–500 km) & Exosphere (>500 km): Intense solar radiation ionizes gases in the thermosphere (forming the ionosphere), reflecting long-range radio waves and producing polar auroras. Above lies the exosphere, merging gradually into space where weather and communications satellites orbit.",
        ],
      },
      "atmosfer-2": {
        title: "Weather, Climate Elements & Monsoon Wind Circulation",
        summary: "Solar radiation, temperature, humidity, precipitation, and Indonesia's west and east monsoon winds.",
        paragraphs: [
          "Weather vs. Climate: Weather refers to short-term physical atmospheric states (hours to days) at a specific place, whereas climate is the long-term statistical average of weather elements over at least 30 years (WMO standard), spanning insolation, temperature, pressure, wind, humidity, cloudiness, and rainfall.",
          "Wind & Pressure Mechanics: Air flows from high-pressure (cooler) zones toward low-pressure (warmer) zones following Buys Ballot's Law, deflected by Earth's rotation (Coriolis effect: rightward in the Northern Hemisphere, leftward in the Southern Hemisphere).",
          "West Monsoon Wind (October–April): When the sun shines over the Southern Hemisphere, Australia warms into low pressure while Asia cools into high pressure. Moisture-laden winds blow from Asia toward Australia across the South China Sea and Indian Ocean, bringing Indonesia's rainy season.",
          "East Monsoon Wind (April–October): Conversely, when solar heating shifts north, Asia forms low pressure and Australia forms high pressure. Dry air blows from Australia's interior deserts toward Asia with minimal moisture, driving the dry season across Java, Bali, and Nusa Tenggara.",
          "Local Rainfall Types & Climate Classification: Beyond equatorial convective rain, mountain corridors like Mount Wilis and Lawu experience orographic rainfall as moist air rises up slopes. Under Schmidt-Ferguson and Oldeman classifications, these rainfall regimes guide rice and crop planting calendars in Madiun Regency.",
        ],
      },
      "atmosfer-3": {
        title: "Global Climate Change, Greenhouse Effect & Impacts",
        summary: "Rising greenhouse gases (CO2, CH4, N2O), El Niño/La Niña anomalies, and sea-level rise.",
        paragraphs: [
          "Greenhouse Effect Mechanism: Naturally occurring greenhouse gases—water vapor (H₂O), carbon dioxide (CO₂), methane (CH₄), and nitrous oxide (N₂O)—keep Earth's average temperature habitable near 15°C. Fossil fuel combustion, deforestation, and industry spike these concentrations, trapping outgoing infrared radiation and driving global warming.",
          "El Niño & La Niña (ENSO) Anomalies: Ocean-atmosphere interactions across the equatorial Pacific strongly shape Indonesian weather. During El Niño, warm eastern Pacific waters weaken trade winds and pull rain clouds away from Indonesia, causing severe droughts, crop failures, and forest fires.",
          "La Niña & Local Extreme Weather: Conversely, La Niña strengthens trade winds, pushing excess moisture over Indonesian waters and boosting rainfall 20%–40% above normal. Across East Java and the Madiun watershed, this heightens flash-flood, landslide, and agricultural pest risks.",
          "Sea-Level Rise & Ecosystem Crisis: Melting polar ice and thermal ocean expansion threaten low-lying coasts with tidal flooding and erosion, cause coral bleaching via ocean acidification, and shift suitable climate zones for staple crops.",
          "Mitigation & Adaptation Strategies: Cutting emissions via renewable energy (solar, geothermal), carbon-sink reforestation, drought-tolerant crop varieties, and youth action at high schools to lower carbon footprints through energy savings, organic waste management, and eco-friendly transit.",
        ],
      },
    },
  },
  hidrosfer: {
    title: "Hydrosphere Dynamics",
    subtitle: "Hydrological Cycle Stages, Inland & Marine Waters & Kali Madiun Watershed Conservation",
    sphereName: "Hydrosphere",
    learningObjective:
      "Analyze the hydrological cycle, watershed morphology, territorial/EEZ marine zones, and surface runoff flood mitigation.",
    subMaterials: {
      "hidrosfer-1": {
        title: "Stages of the Earth's Hydrological Cycle",
        summary: "Evaporation, transpiration, condensation, precipitation, infiltration, percolation, and surface runoff.",
        paragraphs: [
          "Global Water Balance: About 97.2% of Earth's water is saline ocean water, leaving only 2.8% as freshwater (mostly locked in polar glaciers and deep groundwater). Driven by solar radiation and gravity, water circulates endlessly in a closed system via the hydrological cycle.",
          "Evaporation & Cloud Formation: Water evaporates from oceans, lakes, and rivers while plants release vapor through leaf stomata (transpiration; combined as evapotranspiration). Rising vapor cools adiabatically in the troposphere until reaching saturation and condensing onto nuclei into clouds.",
          "Short, Medium & Long Cycles: (1) The Short Cycle occurs when ocean water evaporates, condenses, and falls as rain directly over the sea; (2) The Medium Cycle moves vapor inland via advection to fall as rain, infiltrate soil, and return via rivers; (3) The Long Cycle occurs in cold/high mountains where vapor sublimates into snow/glaciers before slowly melting.",
          "Infiltration, Percolation & Surface Runoff: Rainwater reaching land is partly intercepted by tree canopies, seeps into upper soil pores (infiltration), and percolates down to saturated aquifers. When rainfall intensity exceeds infiltration capacity—such as on paved urban concrete or bare land—excess water becomes surface runoff.",
          "Water Balance & Flood Control: Converting vegetated land to built-up surfaces sharply raises runoff coefficients and depletes groundwater. Implementing the 'zero delta Q' principle via infiltration wells, biopores, and green open spaces is vital to sustain local hydrological balance.",
        ],
      },
      "hidrosfer-2": {
        title: "Inland Waters & Integrated Madiun Watershed Management",
        summary: "Upper-middle-lower river courses, lakes, swamps, phreatic-artesian groundwater, and watershed conservation.",
        paragraphs: [
          "Watershed (DAS) Zone Characteristics: A land basin bounded by mountain ridges collecting rainfall into one main river. The Upper Course features steep slopes, swift currents, V-shaped valleys, and vertical erosion; the Middle Course balances lateral erosion and deposition; the Lower Course has broad U-shaped valleys, gentle meanders, and floodplains.",
          "Drainage Patterns & Geological Control: River networks mirror underlying geology: dendritic (tree-like) patterns on uniform lowlands, centrifugal radial patterns radiating from volcanic cones like Mount Wilis and Lawu, trellis patterns in folded belts, and rectangular patterns along fractured rock.",
          "Other Inland Waters (Lakes, Swamps & Groundwater): Inland hydrosphere includes tectonic, volcanic/caldera, karst, and oxbow lakes; tidal and freshwater swamps; plus shallow phreatic groundwater (tapped by household wells) and confined artesian groundwater trapped between impermeable layers.",
          "Bengawan Madiun Sub-Watershed Case Study: As a major tributary of the Bengawan Solo in western East Java, the Madiun River drains Mount Wilis to the east and Mount Lawu to the west. Declining upper-slope forest cover over recent decades has sped flood concentration into lowland Madiun, Caruban, and Mejayan.",
          "Integrated Management ('One River, One Plan'): Watershed conservation requires cross-regency coordination through upper-catchment reforestation, levee reinforcement, retention basins around Mejayan, and strict bans on riverbank encroachment and domestic waste dumping.",
        ],
      },
      "hidrosfer-3": {
        title: "Marine Potential & Indonesian Maritime Zoning",
        summary: "Territorial Sea (12 NM), Continental Shelf, and Exclusive Economic Zone (EEZ 200 NM).",
        paragraphs: [
          "Djuanda Declaration 1957 & UNCLOS 1982: Landmark maritime law recognizing Indonesia as an Archipelagic State, transforming inter-island seas from dividers into unifying sovereign waters measured from outermost archipelagic baselines.",
          "Three International Maritime Zones: (1) Territorial Sea (12 nautical miles) granting full sovereignty over water, seabed, and airspace; (2) Contiguous Zone (12–24 NM) for customs, immigration, and fiscal enforcement; and (3) Exclusive Economic Zone (EEZ, up to 200 NM) plus Continental Shelf conferring sovereign rights over marine and seabed resources.",
          "Seafloor Morphology & Arlindo Current: Ocean floor relief spans shallow continental shelves (Sunda & Sahul <200 m), steep continental slopes, abyssal plains, mid-ocean ridges, basins, and deep trenches (Java Trench >7,000 m). Indonesia also channels the Indonesian Throughflow (Arlindo) from the Pacific to the Indian Ocean, enriching fisheries and regional climate.",
          "Blue Economy Potential: Indonesia's seas harbor rich capture fisheries and aquaculture, the heart of the global Coral Triangle, carbon-sequestering mangroves, offshore oil-and-gas reserves, and strategic international shipping lanes (ALKI I, II, and III).",
          "Marine Conservation Challenges: Key threats include illegal fishing, microplastic pollution, thermal coral bleaching, and coastal abrasion—demanding satellite maritime surveillance, Marine Protected Areas (KKP), and coastal mangrove greenbelt restoration.",
        ],
      },
    },
  },
  biosfer: {
    title: "Biosphere Dynamics",
    subtitle: "Flora–Fauna Distribution Factors, World Biomes, Wallace–Weber Lines & Biodiversity Conservation",
    sphereName: "Biosphere",
    learningObjective:
      "Analyze edaphic, climatic, physiographic, and biotic distribution factors and map Indonesia's Asiatic, Transitional, and Australis fauna zones.",
    subMaterials: {
      "biosfer-1": {
        title: "Factors Influencing Flora & Fauna Distribution",
        summary: "Climatic (temperature, rainfall, wind), edaphic (soil), physiographic (topography), and biotic factors.",
        paragraphs: [
          "Biosphere & Ecosystems: The biosphere is Earth's thin living shell (upper lithosphere, hydrosphere, and lower troposphere) where organisms interact with abiotic elements to form major biomes—from tropical rainforests, savannas, steppes, and deserts to deciduous forests, taiga, and tundra.",
          "Climatic Factors: Temperature, sunlight, humidity, rainfall, and wind primarily govern species distribution. Humid tropics sustain broad-leaved evergreen canopies, whereas seasonally dry eastern Indonesia supports savannas and drought-adapted xerophytes.",
          "Edaphic (Soil) Factors: Physical and chemical soil fertility—texture, humus depth, aeration, moisture, and pH—determines plant suitability. For instance, well-drained limestone hills support teak forests (Tectona grandis) such as those in northern Madiun and Bojonegoro.",
          "Physiographic (Elevation) Factors: Altitude alters temperature and air pressure sharply. Under Junghuhn's Indonesian climate zonation, warm lowlands (0–600 m asl) suit rice, sugarcane, and coconut; temperate slopes (600–1,500 m) suit coffee, tea, and rubber; cool zones (1,500–2,500 m) support pine and cypress; and cold peaks (>2,500 m) support mosses.",
          "Biotic Factors & Human Impact: Species interactions (symbiosis, pollination, food webs) and human intervention reshape biodiversity maps—expanding cultivated crops while threatening wildlife through habitat fragmentation.",
        ],
      },
      "biosfer-2": {
        title: "Wallace & Weber Lines & Three Indonesian Fauna Zones",
        summary: "Asiatic (Western), Transitional (Wallacea), and Australis (Eastern) biodiversity regions.",
        paragraphs: [
          "Pleistocene Ice Age History: Indonesia's extraordinary fauna distribution reflects global sea-level shifts millions of years ago. During glacial periods, western islands joined mainland Asia (Sunda Shelf) and eastern islands joined Australia (Sahul Shelf), while deep ocean trenches kept central islands isolated.",
          "Wallace & Weber Lines: Alfred Russel Wallace drew the boundary separating Asiatic and Transitional fauna through the Makassar and Lombok Straits. Max Weber later defined the faunal equilibrium boundary east of Sulawesi and Nusa Tenggara toward Maluku.",
          "Asiatic Fauna Zone (Western Indonesia): Spanning Sumatra, Java, Kalimantan, and Bali, characterized by large placental mammals (Sumatran elephant, Javan rhino, tiger, banteng), diverse primates (orangutan, Javan gibbon), and melodious songbirds.",
          "Transitional / Wallacea Zone (Central Indonesia): Covering Sulawesi, Maluku, and Nusa Tenggara. Deep-sea isolation fostered the world's highest endemism with ancient species found nowhere else, including the Komodo dragon, anoa, babirusa, tarsier, and maleo bird.",
          "Australis Fauna Zone (Eastern Indonesia): Encompassing Papua and adjacent islands, mirroring Australian wildlife with scarce large placental mammals, abundant marsupials (tree kangaroos, cuscus, wallabies), and brilliantly plumed birds like birds-of-paradise and cassowaries.",
        ],
      },
      "biosfer-3": {
        title: "In-Situ & Ex-Situ Biodiversity Conservation",
        summary: "National Parks, Wildlife Sanctuaries, Nature Reserves, Botanical Gardens, and Seed Banks.",
        paragraphs: [
          "Urgency of Megabiodiversity Conservation: As one of Earth's top megabiodiverse nations, Indonesia faces severe pressures from deforestation, poaching, illegal wildlife trade, and invasive species pushing thousands of taxa onto the IUCN Red List.",
          "In-Situ Conservation (In Native Habitats): Protecting flora and fauna within their natural ecosystems so evolution and food webs continue intact—through strict Nature Reserves (Cagar Alam), Wildlife Sanctuaries (Suaka Margasatwa), and zoned National Parks.",
          "Examples of Indonesian In-Situ Parks: Ujung Kulon National Park (last refuge of the Javan rhino), Tanjung Puting (Kalimantan orangutan rehabilitation), Bromo Tengger Semeru and Alas Purwo in East Java, Baluran (banteng savanna), and Komodo National Park.",
          "Ex-Situ Conservation (Outside Native Habitats): Safeguarding germplasm when wild habitats collapse or populations become critically small—via managed breeding, Botanical Gardens (Bogor and Purwodadi in Pasuruan), arboretums, safari parks, and genetic seed banks.",
          "Community & School Stewardship: Modern conservation succeeds through local community participation in social forestry, community-based ecotourism, and environmental education at high schools via campus greening and native seedling nurseries.",
        ],
      },
    },
  },
  antroposfer: {
    title: "Anthroposphere Dynamics",
    subtitle: "Population Dynamics, Pyramid Structures, Rural–Urban Spatial Interaction & Human Impact",
    sphereName: "Anthroposphere",
    learningObjective:
      "Analyze population composition, density, and growth, rural-urban spatial interactions, and human impacts on environmental carrying capacity.",
    subMaterials: {
      "antroposfer-1": {
        title: "Population Quantity, Quality & Age Pyramids",
        summary: "Natality, mortality, migration, dependency ratio, and Indonesia's demographic dividend.",
        paragraphs: [
          "Population Quantity Dynamics: Population change is driven by births (natality), deaths (mortality), and movement (migration). Total growth combines natural increase (births minus deaths) and net migration (immigration minus emigration), tracked through censuses, surveys, and civil registries.",
          "Three Population Pyramid Types: Age-sex structure appears in three forms: (1) Expansive (young cone) with high birth rates in developing nations; (2) Stationary (granite/bell) with balanced births and deaths; and (3) Constrictive (urn) with low birth rates and aging populations.",
          "Dependency Ratio: A demographic-economic indicator comparing non-working-age dependents (ages 0–14 and ≥65) to the productive workforce (ages 15–64). Lower ratios ease economic burdens on active workers.",
          "Indonesia's Demographic Dividend (2020–2035): Indonesia sits in a historic window where ~68–70% of citizens are working-age. Realizing this dividend requires upgrading human capital through vocational education, digital literacy, healthcare, and job creation.",
          "Population Quality & Human Development Index (HDI): Anthroposphere analysis evaluates well-being via three HDI dimensions: longevity and health (life expectancy), knowledge (mean and expected years of schooling), and decent living standards (real per-capita expenditure).",
        ],
      },
      "antroposfer-2": {
        title: "Spatial Utilization & Rural–Urban Interaction",
        summary: "Reilly's gravity model, Kansky's connectivity index, urbanization, and farmland conversion.",
        paragraphs: [
          "Nature of Rural–Urban Spatial Interaction: Reciprocal ties between rural areas (supplying food, raw materials, and labor) and urban centers (providing manufacturing, technology, trade, and health/education services). Per Edward Ullman, interaction arises from regional complementarity, intervening opportunity, and spatial transferability.",
          "Measuring Interaction Strength (Gravity & Connectivity): Reilly's gravity model relates interaction strength directly to the product of two cities' populations and inversely to squared distance, while K.J. Kansky's connectivity index evaluates transport smoothness via the ratio of road links to urban nodes.",
          "Positive & Negative Urbanization Impacts: Urban expansion raises incomes, transfers innovation to villages, and grows services, yet unchecked urbanization breeds slums, traffic congestion, air pollution, and rural agricultural labor shortages.",
          "Urban Sprawl in the Caruban–Mejayan Corridor: As a Regional Activity Center (PKW) and administrative seat of Madiun Regency, Mejayan–Caruban experiences rapid corridor development along arterial roads, driving conversion of irrigated rice paddies into housing, shops, and industry.",
          "Spatial Planning via RTRW: To prevent land-use conflict and protect Sustainable Food Agricultural Land (LP2B), regional governments enforce Spatial Plans (RTRW) separating agricultural zones, water-recharge protected zones, and urban settlements.",
        ],
      },
      "antroposfer-3": {
        title: "Human Impact & Environmental Carrying Capacity",
        summary: "Sustainable Development Goals (SDGs), ecological footprint, and environmental stewardship.",
        paragraphs: [
          "Carrying & Assimilative Capacity: Carrying capacity is an ecosystem's limit to support human and biological life without irreversible degradation, while assimilative capacity is its ability to absorb waste and pollutants. Exceeding these limits triggers clean-water crises, pollution, and food scarcity.",
          "Ecological Footprint: The productive land and water area required to supply a population's resources and absorb its waste. High-consumption urban lifestyles reliant on fossil fuels and single-use plastics generate footprints far above Earth's regenerative capacity.",
          "Anthropogenic Impacts Across the Other 5 Spheres: Human activity drives modern Anthropocene change—from intensive mining (lithosphere), pesticide pollution and erosion (pedosphere), greenhouse emissions (atmosphere), and river effluent discharge (hydrosphere) to biodiversity loss (biosphere).",
          "Sustainable Development Goals (SDGs): Development meeting present needs without compromising future generations, balancing three core pillars: inclusive economic growth, social equity, and environmental conservation.",
          "Adiwiyata Green School Action: Environmental ethics start locally at SMA Negeri 1 Mejayan through 3R circular practices (Reduce, Reuse, Recycle), integrated waste sorting, energy and water conservation, and geospatial monitoring of the school surroundings.",
        ],
      },
    },
  },
};
