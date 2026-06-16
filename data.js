const SCENARIOS = [
  {
    "id": "stockpile",
    "title": "I need stockpile volume",
    "scene": "stockpile",
    "emoji": "⛰️",
    "question": "Which deliverable package is correct for stockpile volume calculation?",
    "options": [
      "DSM/DTM, volume report, checkpoint accuracy, orthomosaic",
      "360 imagery only and site photos",
      "GIS asset database only",
      "Thermal image and inspection notes"
    ],
    "answer": 0,
    "builder": [
      "DSM",
      "DTM",
      "Volume report",
      "Checkpoint accuracy report",
      "Orthomosaic"
    ],
    "why": "Volumes require reliable surfaces, accuracy validation, and visual reference."
  },
  {
    "id": "road_assets",
    "title": "I need road assets",
    "scene": "road",
    "emoji": "🛣️",
    "question": "Which deliverable package is best for road asset inventory?",
    "options": [
      "Orthomosaic only",
      "Mobile mapping, point cloud, 360 imagery, GIS database",
      "DTM only",
      "Thermal report only"
    ],
    "answer": 1,
    "builder": [
      "Mobile mapping data",
      "Point cloud",
      "360 imagery",
      "GIS database",
      "Asset photos"
    ],
    "why": "Road assets need corridor capture, visible asset evidence, point cloud positions, and structured GIS layers."
  },
  {
    "id": "flood",
    "title": "I need flood analysis",
    "scene": "flood",
    "emoji": "🌊",
    "question": "Which deliverables are most important for flood analysis?",
    "options": [
      "Raw photos only",
      "DTM, contours, drainage lines, vertical accuracy report",
      "360 images only",
      "RGB video only"
    ],
    "answer": 1,
    "builder": [
      "DTM",
      "Contours",
      "Drainage lines",
      "Vertical accuracy report",
      "Flood map"
    ],
    "why": "Flood analysis depends on bare-earth elevation, drainage interpretation, contours, and verified vertical accuracy."
  },
  {
    "id": "building",
    "title": "I need building as-built and façade details",
    "scene": "building",
    "emoji": "🏢",
    "question": "Which package fits the building as-built requirement?",
    "options": [
      "Laser scan point cloud, façade drawings, sections, control report",
      "Only drone orthomosaic",
      "DTM and contours only",
      "Road asset GIS only"
    ],
    "answer": 0,
    "builder": [
      "Laser scan point cloud",
      "Façade drawings",
      "Sections",
      "Control report",
      "CAD linework"
    ],
    "why": "Building as-built requires dense 3D geometry, control, and extracted drawings or sections."
  },
  {
    "id": "vegetation",
    "title": "I need ground levels under vegetation",
    "scene": "vegetation",
    "emoji": "🌳",
    "question": "Which package is best for bare-earth terrain under vegetation?",
    "options": [
      "RGB orthomosaic only",
      "Drone LiDAR point cloud, ground classification, DTM, checkpoints",
      "360 road imagery only",
      "Manual photos only"
    ],
    "answer": 1,
    "builder": [
      "Drone LiDAR point cloud",
      "Ground classification",
      "DTM",
      "Checkpoints",
      "Contours"
    ],
    "why": "LiDAR with ground classification is more suitable for extracting DTM under vegetation."
  },
  {
    "id": "progress",
    "title": "I need construction progress monitoring",
    "scene": "construction",
    "emoji": "🏗️",
    "question": "Which package is best for periodic progress monitoring?",
    "options": [
      "Repeated orthomosaics, progress photos, DSM/volume where needed, comparison report",
      "One total station point only",
      "Only a final CAD file",
      "Thermal-only images"
    ],
    "answer": 0,
    "builder": [
      "Repeated orthomosaics",
      "Progress photos",
      "DSM",
      "Volume report",
      "Comparison report"
    ],
    "why": "Progress monitoring requires repeatable visual outputs and comparison over time."
  }
];
const DELIVERABLES = [
  "360 imagery",
  "Asset photos",
  "CAD linework",
  "Checkpoint accuracy report",
  "Checkpoints",
  "Comparison report",
  "Contours",
  "Control report",
  "DSM",
  "DTM",
  "Drainage lines",
  "Drone LiDAR point cloud",
  "Façade drawings",
  "Flood map",
  "GIS database",
  "Ground classification",
  "Laser scan point cloud",
  "Mobile mapping data",
  "Orthomosaic",
  "Point cloud",
  "Progress photos",
  "Repeated orthomosaics",
  "Sections",
  "Vertical accuracy report",
  "Volume report"
];
