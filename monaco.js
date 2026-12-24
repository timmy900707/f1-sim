import * as THREE from 'three';

// Official Circuit de Monaco centerline (mc-1929.geojson, 159 unique points, clockwise, rotated to Boulevard Albert 1er S/F)
const rawCoords = [
  [7.421216,43.735433],[7.421216,43.735735],[7.421234,43.735966],[7.421269,43.736206],
  [7.421331,43.736373],[7.421401,43.736523],[7.421435,43.736615],[7.421452,43.736696],
  [7.421444,43.736819],[7.421441,43.736895],[7.421475,43.736940],[7.421562,43.736970],
  [7.421774,43.737007],[7.421963,43.737013],[7.422222,43.737036],[7.422583,43.737069],
  [7.422903,43.737110],[7.423717,43.737283],[7.424172,43.737373],[7.424589,43.737422],
  [7.424875,43.737439],[7.425098,43.737497],[7.425743,43.737718],[7.426026,43.737802],
  [7.426439,43.737869],[7.426784,43.737904],[7.427113,43.737944],[7.427298,43.737991],
  [7.427523,43.738093],[7.427718,43.738240],[7.427828,43.738364],[7.427877,43.738494],
  [7.427869,43.738630],[7.427837,43.738758],[7.427767,43.738899],[7.427674,43.739033],
  [7.427528,43.739115],[7.427388,43.739210],[7.427320,43.739253],[7.427257,43.739299],
  [7.427191,43.739404],[7.427171,43.739494],[7.427199,43.739575],[7.427271,43.739686],
  [7.427339,43.739764],[7.427551,43.739958],[7.428628,43.741015],[7.428703,43.741091],
  [7.428814,43.741114],[7.428949,43.741086],[7.429043,43.741030],[7.429111,43.740942],
  [7.429125,43.740843],[7.429128,43.740761],[7.429139,43.740694],[7.429195,43.740614],
  [7.429260,43.740553],[7.429381,43.740430],[7.429463,43.740321],[7.429495,43.740255],
  [7.429536,43.740216],[7.429601,43.740203],[7.429676,43.740219],[7.429732,43.740261],
  [7.429749,43.740321],[7.429712,43.740372],[7.429617,43.740422],[7.429336,43.740680],
  [7.429296,43.740742],[7.429295,43.740802],[7.429317,43.740848],[7.429347,43.740891],
  [7.429479,43.740940],[7.429683,43.740978],[7.429794,43.741008],[7.429908,43.741041],
  [7.430066,43.741081],[7.430238,43.741090],[7.430329,43.741057],[7.430363,43.740955],
  [7.430331,43.740359],[7.430204,43.739746],[7.430072,43.739356],[7.429925,43.739078],
  [7.429673,43.738760],[7.429383,43.738491],[7.428963,43.738160],[7.428362,43.737894],
  [7.428004,43.737767],[7.427314,43.737534],[7.426850,43.737418],[7.426165,43.737301],
  [7.425724,43.737251],[7.425490,43.737219],[7.425450,43.737170],[7.425447,43.737127],
  [7.425433,43.737077],[7.425403,43.737028],[7.425304,43.737003],[7.425164,43.736986],
  [7.425009,43.737050],[7.424924,43.737054],[7.423690,43.736937],[7.423077,43.736873],
  [7.422513,43.736809],[7.422357,43.736792],[7.422253,43.736779],[7.422178,43.736723],
  [7.422060,43.736555],[7.421960,43.736392],[7.421880,43.736229],[7.421845,43.736113],
  [7.421808,43.735911],[7.421805,43.735565],[7.421810,43.735479],[7.421845,43.735420],
  [7.421915,43.735363],[7.422070,43.735281],[7.422174,43.735212],[7.422219,43.735138],
  [7.422237,43.735031],[7.422413,43.734295],[7.422458,43.734166],[7.422472,43.734125],
  [7.422468,43.734070],[7.422423,43.734026],[7.422324,43.733976],[7.422225,43.733941],
  [7.422202,43.733891],[7.422221,43.733786],[7.422334,43.733547],[7.422437,43.733367],
  [7.422542,43.733225],[7.422722,43.733039],[7.422948,43.732874],[7.423114,43.732805],
  [7.423300,43.732742],[7.423393,43.732712],[7.423440,43.732674],[7.423494,43.732557],
  [7.423468,43.732495],[7.423384,43.732459],[7.423011,43.732388],[7.422803,43.732364],
  [7.422666,43.732362],[7.422544,43.732375],[7.422467,43.732417],[7.422420,43.732452],
  [7.422418,43.732534],[7.422400,43.732600],[7.422364,43.732681],[7.422154,43.732868],
  [7.422000,43.733047],[7.421880,43.733181],[7.421753,43.733435],[7.421472,43.734142],
  [7.421395,43.734370],[7.421341,43.734614],[7.421271,43.734970]
];

// Official Monaco elevation profile (42m total vertical drop: Port Hercule ~2.2m -> Casino Square peak 43.5m above sea level y=0)
const elevationProfile = [
  [0.000,  3.5], // Start/Finish (Boulevard Albert 1er)
  [0.052,  4.5], // T1 Sainte-Devote
  [0.105, 13.5], // Beau Rivage lower climb
  [0.165, 29.0], // Beau Rivage steep climb
  [0.210, 38.5], // T3 Massenet
  [0.258, 43.5], // T4 Casino Square (Peak!)
  [0.305, 42.5], // Casino exit
  [0.335, 34.5], // T5 Mirabeau Haute
  [0.366, 26.0], // T6 Fairmont Hairpin
  [0.395, 18.0], // T7 Mirabeau Bas
  [0.425, 11.5], // T8 Portier
  [0.460,  8.5], // Tunnel entry (under Fairmont Hotel)
  [0.510,  8.5], // Tunnel mid (sea gallery)
  [0.560,  9.5], // Tunnel exit crest
  [0.615,  3.0], // T10/T11 Nouvelle Chicane
  [0.695,  2.5], // T12 Tabac
  [0.755,  2.2], // T13/T14 Swimming Pool entry
  [0.805,  2.2], // T15/T16 Swimming Pool exit
  [0.860,  2.5], // T18 La Rascasse
  [0.895,  4.0], // T19 Anthony Noghes
  [0.945,  3.8], // S/F straight approach
  [1.000,  3.5]
];

// Tight Monaco street barriers (5.4m) with real asphalt escape pockets ONLY at Sainte-Devote (T1) & Nouvelle Chicane (T10)
const runoffZones = [
  [0.044, 0.058, 12.5, 5.4, 1, 1] // T1 Sainte-Devote escape road (Nouvelle Chicane uses open wallOverrides plaza!)
];

const trackConfig = {
  id: 'monaco',
  name: 'Circuit de Monaco',
  // Official S1 (after Casino/Mirabeau entry) & S2 (after Nouvelle Chicane / Tabac approach)
  sectors: [0.295, 0.680],
  // 2026 FIA Rules: 0 Straight Mode zones in Monaco (Overtake Mode only)
  straightZones: [],
  // Authentic Monaco narrow street width (8.1m asphalt + 2x0.75m red/white kerbs = 9.6m total)
  road: {
    totalWidth: 9.6,
    kerbStart: 4.05,
    roadEdge: 4.8,
    tileLength: 14
  },
  theme: {
    isNight: false,
    isStreet: true,
    exposure: 1.08,
    skyColor: 0x3b82f6,
    fogColor: 0xbfe0f8,
    fogNear: 520,
    fogFar: 2600,
    skyGradient: [
      [0.00, '#1d4ed8'],
      [0.28, '#38bdf8'],
      [0.47, '#bae6fd'],
      [0.52, '#e0f2fe'],
      [0.57, '#a5c8df'],
      [1.00, '#5f7465']
    ],
    lights: {
      hemiSky: 0xe0f2fe,
      hemiGround: 0x64748b,
      hemiInt: 1.25,
      sunColor: 0xfff8e7,
      sunInt: 2.05,
      rimColor: 0x93c5fd,
      rimInt: 0.50
    },
    asphaltColor: '#3d434e',
    kerbA: '#dc2626',
    kerbB: '#f8fafc',
    grassColor: 0x646e78,
    forestColor: 0x486349,
    ridgeColor: 0x576956,
    runoffGrass: 0x4b5563,
    runoffAsphalt: 0x475569,
    runoffStripA: 0xdc2626,
    runoffStripB: 0xf8fafc,
    runoffGravel: 0x475569,
    treePalette: [0x2d6a2e, 0x3f7d3a]
  },
  terrain: {
    size: 3600,
    baseRise: 34,
    waveAmp1: 18,
    waveAmp2: 9,
    waveAmp3: 4,
    hasTrees: false
  },
  // Authentic Monaco Pit Building: slim 2-story structure on LEFT (-1) side of pit lane with white roof, red awnings & yellow DHL boxes
  pitBuilding: { sCenter: 0.5230, side: -1, length: 152, depth: 8.5, height: 10.5, garages: 11, gapFromEdge: 0.6, style: 'monaco' },
  // Authentic Monaco Pit Lane:
  // - Entry peels off RIGHT (+1) between T18 La Rascasse & T19 Anthony Noghes
  // - Runs NORTH between S/F straight (left) and Swimming Pool/Grandstand T (right) at 60 km/h speed limit!
  // - Exit merges onto RIGHT (+1) of Boulevard Albert 1er approaching T1 Sainte-Devote
  pitLane: {
    side: 1,
    width: 10.0,
    speedLimitKmh: 60,
    boxLat: -2.6,       // Working lane is on LEFT (-1) near garages
    fastLineLat: 0.6,   // Red fast-lane divider line
    entryOpenStartT: 0.8750,
    entryOpenEndT: 0.8812,
    exitOpenStartT: 0.0300,
    exitOpenEndT: 0.0377,
    entryMergeT: [0.8750, 0.8812],
    exitMergeT: [0.0300, 0.0377],
    pitEntrySpawnT: 0.869,
    keyS: {
      outerWallStart: 0.0503,
      outerWallEnd: 0.9414,
      innerWallStart: 0.0126,
      innerWallEnd: 0.9916,
      limitStart: 0.285,
      bldgStart: 0.3765,
      boxCenter: 0.5230,
      bldgEnd: 0.6695,
      limitEnd: 0.805
    }
  },
  // 20 staggered F1 Grid Boxes on Boulevard Albert 1er (P1 on LEFT/clean side, ~170m to T1)
  grid: {
    count: 20,
    startBackM: 12,
    spacingM: 7.5,
    latOffset: 1.95,
    poleSide: -1
  },
  // Official Monaco Grandstands (all geometry-audited > 8.2m clear of every track segment)
  grandstands: [
    { name: 'Grandstand K1-K3',    t: 0.718, side:  1, length: 50, extra: 10, color: 'blue' },
    { name: 'Grandstand K4-K6',    t: 0.668, side:  1, length: 48, extra: 10, color: 'blue' },
    { name: 'Grandstand B Casino', t: 0.268, side: -1, length: 48, extra: 10, color: 'gold' },
    { name: 'Grandstand L',        t: 0.778, side:  1, length: 40, extra: 10, color: 'blue' },
    { name: 'Grandstand N',        t: 0.735, side: -1, length: 34, extra: 11, color: 'blue' },
    { name: 'Grandstand O',        t: 0.774, side: -1, length: 38, extra: 11, color: 'blue' },
    { name: 'Grandstand P',        t: 0.793, side: -1, length: 36, extra: 11, color: 'blue' },
    { name: 'Grandstand T1',       t: 0.824, side: -1, length: 42, extra: 11, color: 'red' },
    { name: 'Grandstand T2',       t: 0.842, side: -1, length: 40, extra: 11, color: 'red' },
    { name: 'Grandstand V',        t: 0.903, side: -1, length: 32, extra: 13, color: 'red' },
    { name: 'Grandstand X1',       t: 0.942, side: -1, length: 44, extra: 10, color: 'gold' },
    { name: 'Grandstand X2',       t: 0.964, side: -1, length: 44, extra: 10, color: 'gold' }
  ],
  // Quick-Jump Corner Spawns (70~100m before braking zone for practice & visual inspection)
  cornerSpawns: [
    { name: 'T1 聖德沃特 (Sainte-Dévote)', t: 0.025 },
    { name: 'T4 賭場廣場 (Casino Square)', t: 0.232 },
    { name: 'T6 費爾蒙髮夾彎 (Hairpin)',   t: 0.342 },
    { name: 'T10 出隧道減速彎 (Nouvelle)', t: 0.578 },
    { name: 'T12–T15 菸草→游泳池彎',       t: 0.675 },
    { name: 'T18 Rascasse → Pit 入口',     t: 0.848 }
  ],
  // Open Escape-Plaza Outer Wall Override at Nouvelle Chicane (T10/T11: 42m x 25m authentic straight-ahead asphalt escape!)
  wallOverrides: [
    {
      side: 1,
      tStart: 0.6140,
      tEnd: 0.6350,
      pts: [[-14.17, 3.01, -60.92, 0], [-28.0, 3.0, -58.2, 0], [-42.5, 2.97, -55.8, 1], [-54.0, 2.95, -53.2, 1], [-61.5, 2.94, -47.8, 0], [-67.2, 2.93, -40.25, 0]]
    }
  ],
  gantries: [],
  noTreeZones: []
};

function getElevation(t) {
  for (let i = 0; i < elevationProfile.length - 1; i++) {
    const [t0, h0] = elevationProfile[i];
    const [t1, h1] = elevationProfile[i + 1];
    if (t >= t0 && t <= t1) {
      const s = (1 - Math.cos(((t - t0) / (t1 - t0)) * Math.PI)) / 2;
      return h0 + (h1 - h0) * s;
    }
  }
  return elevationProfile[0][1];
}

export function buildTrackData() {
  let minLon = Infinity, maxLon = -Infinity, minLat = Infinity, maxLat = -Infinity;
  for (const [lon, lat] of rawCoords) {
    if (lon < minLon) minLon = lon; if (lon > maxLon) maxLon = lon;
    if (lat < minLat) minLat = lat; if (lat > maxLat) maxLat = lat;
  }
  const centerLon = 0.5 * (minLon + maxLon);
  const centerLat = 0.5 * (minLat + maxLat);
  const latScale = 111320;
  const lonScale = 111320 * Math.cos(centerLat * Math.PI / 180);

  const flatPts = rawCoords.map(([lon, lat]) => [
    (lon - centerLon) * lonScale,
    -(lat - centerLat) * latScale
  ]);

  // 1. Fine 1.5m uniform resampling + gentle Gaussian smoothing (sigma=3.5m) to keep hairpins & chicanes razor-sharp
  const nRaw = flatPts.length;
  const rawCum = new Float64Array(nRaw + 1);
  for (let i = 0; i < nRaw; i++) {
    const a = flatPts[i], b = flatPts[(i + 1) % nRaw];
    rawCum[i + 1] = rawCum[i] + Math.hypot(b[0] - a[0], b[1] - a[1]);
  }
  const rawLen = rawCum[nRaw];
  const spacing = 1.5;
  const M = Math.round(rawLen / spacing);
  const ux = new Float64Array(M);
  const uz = new Float64Array(M);
  let rPtr = 0;
  for (let i = 0; i < M; i++) {
    const d = (i / M) * rawLen;
    while (rPtr < nRaw - 1 && rawCum[rPtr + 1] < d) rPtr++;
    const seg = rawCum[rPtr + 1] - rawCum[rPtr] || 1e-6;
    const f = (d - rawCum[rPtr]) / seg;
    const a = flatPts[rPtr], b = flatPts[(rPtr + 1) % nRaw];
    ux[i] = a[0] + (b[0] - a[0]) * f;
    uz[i] = a[1] + (b[1] - a[1]) * f;
  }

  const sigmaM = 3.5;
  const rad = Math.ceil((sigmaM * 3.0) / spacing);
  const kernel = new Float64Array(rad * 2 + 1);
  let kSum = 0;
  for (let j = -rad; j <= rad; j++) {
    const w = Math.exp(-0.5 * Math.pow((j * spacing) / sigmaM, 2));
    kernel[j + rad] = w;
    kSum += w;
  }
  for (let j = 0; j < kernel.length; j++) kernel[j] /= kSum;

  const sx = new Float64Array(M + 1);
  const sz = new Float64Array(M + 1);
  for (let i = 0; i < M; i++) {
    let ax = 0, az = 0;
    for (let j = -rad; j <= rad; j++) {
      const idx = (i + j + M) % M;
      const w = kernel[j + rad];
      ax += ux[idx] * w;
      az += uz[idx] * w;
    }
    sx[i] = ax; sz[i] = az;
  }
  sx[M] = sx[0]; sz[M] = sz[0];

  // 2. Arc-length LUT (4000 pts)
  const sCum = new Float64Array(M + 1);
  for (let i = 1; i <= M; i++) {
    sCum[i] = sCum[i - 1] + Math.hypot(sx[i] - sx[i - 1], sz[i] - sz[i - 1]);
  }
  const totalCurveLen = sCum[M];
  const lutSize = 4000;
  const ds = totalCurveLen / lutSize;

  const lutPos = new Array(lutSize);
  let ptr = 0;
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity, minZ = Infinity, maxZ = -Infinity;
  for (let k = 0; k < lutSize; k++) {
    const targetD = (k / lutSize) * totalCurveLen;
    while (ptr < M - 1 && sCum[ptr + 1] < targetD) ptr++;
    const seg = sCum[ptr + 1] - sCum[ptr] || 1e-6;
    const f = (targetD - sCum[ptr]) / seg;
    const x = sx[ptr] + (sx[ptr + 1] - sx[ptr]) * f;
    const y = getElevation(k / lutSize);
    const z = sz[ptr] + (sz[ptr + 1] - sz[ptr]) * f;
    lutPos[k] = new THREE.Vector3(x, y, z);
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
    if (z < minZ) minZ = z; if (z > maxZ) maxZ = z;
  }

  const bounds = {
    minX, maxX, minY, maxY, minZ, maxZ,
    centerX: (minX + maxX) * 0.5,
    centerY: (minY + maxY) * 0.5,
    centerZ: (minZ + maxZ) * 0.5,
    span: Math.max(maxX - minX, maxZ - minZ)
  };

  const lutTan = new Array(lutSize);
  const lutRight = new Array(lutSize);
  const upVec = new THREE.Vector3(0, 1, 0);
  for (let k = 0; k < lutSize; k++) {
    const prev = lutPos[(k - 1 + lutSize) % lutSize];
    const next = lutPos[(k + 1) % lutSize];
    const tan = new THREE.Vector3().subVectors(next, prev).normalize();
    lutTan[k] = tan;
    lutRight[k] = new THREE.Vector3().crossVectors(tan, upVec).normalize();
  }

  const lutSignedKappa = new Float32Array(lutSize);
  const win = 9;
  for (let k = 0; k < lutSize; k++) {
    const tA = lutTan[(k - win + lutSize) % lutSize];
    const tB = lutTan[(k + win) % lutSize];
    const rK = lutRight[k];
    const lenA = Math.hypot(tA.x, tA.z) || 1;
    const lenB = Math.hypot(tB.x, tB.z) || 1;
    const nax = tA.x / lenA, naz = tA.z / lenA;
    const nbx = tB.x / lenB, nbz = tB.z / lenB;
    const dot = Math.max(-1, Math.min(1, nax * nbx + naz * nbz));
    const kappa = Math.acos(dot) / (2 * win * ds);
    const turnRight = (nbx - nax) * rK.x + (nbz - naz) * rK.z;
    lutSignedKappa[k] = (turnRight >= 0 ? 1 : -1) * kappa;
  }

  // Monaco tight Armco barriers (5.4m from center — leaves clean 2.9m divider wall at 13.7m Mirabeau/Hairpin pinch!)
  const baseWall = 5.4;
  const rawLeftWall = new Float32Array(lutSize).fill(baseWall);
  const rawRightWall = new Float32Array(lutSize).fill(baseWall);
  const lutLeftSurf = new Uint8Array(lutSize).fill(1);
  const lutRightSurf = new Uint8Array(lutSize).fill(1);

  for (let k = 0; k < lutSize; k++) {
    const t = k / lutSize;
    for (const [t0, t1, lW, rW, lS, rS] of runoffZones) {
      if (t >= t0 && t <= t1) {
        rawLeftWall[k] = Math.max(rawLeftWall[k], lW);
        rawRightWall[k] = Math.max(rawRightWall[k], rW);
        lutLeftSurf[k] = lS;
        lutRightSurf[k] = rS;
      }
    }
  }

  const lutLeftWall = new Float32Array(lutSize);
  const lutRightWall = new Float32Array(lutSize);
  const smR = 10;
  for (let k = 0; k < lutSize; k++) {
    let sumL = 0, sumR = 0;
    for (let j = -smR; j <= smR; j++) {
      const idx = (k + j + lutSize) % lutSize;
      sumL += rawLeftWall[idx]; sumR += rawRightWall[idx];
    }
    lutLeftWall[k] = sumL / (smR * 2 + 1);
    lutRightWall[k] = sumR / (smR * 2 + 1);
  }

  const adaptiveIndices = [0];
  let lastIdx = 0, accumAngle = 0;
  for (let k = 1; k < lutSize; k++) {
    const tk = k / lutSize;
    const inPitSeam = (tk >= 0.868 && tk <= 0.890) || (tk >= 0.020 && tk <= 0.048) || (tk >= 0.610 && tk <= 0.640);
    accumAngle += Math.acos(Math.max(-1, Math.min(1, lutTan[k - 1].dot(lutTan[k]))));
    const distSince = (k - lastIdx) * ds;
    if (inPitSeam || distSince >= 10 || (accumAngle >= 0.020 && distSince >= 2.0)) {
      adaptiveIndices.push(k); lastIdx = k; accumAngle = 0;
    }
  }
  adaptiveIndices.push(0);

  // Independent Monaco Pit Lane LUT (Rascasse exit -> straight north behind S/F trees -> T1 Sainte-Devote merge)
  function buildIndependentPitLut() {
    const tPt = (t, off) => {
      const idx = Math.floor((((t % 1) + 1) % 1) * lutSize) % lutSize;
      const p = lutPos[idx], r = lutRight[idx];
      return new THREE.Vector3(p.x + r.x * off, p.y, p.z + r.z * off);
    };
    const v3 = (x, y, z) => new THREE.Vector3(x, y, z);

    // [pos3D, leftHalfW (garage/working lane), rightHalfW (fast lane facing Piscine)]
    const ctrlSpec = [
      [tPt(0.873,  4.0), 1.4, 0.2],
      [tPt(0.880,  7.2), 2.8, 2.8],
      [v3(-258.0, 3.10, 444.0), 3.5, 3.5],
      [v3(-286.0, 3.15, 404.0), 4.2, 4.0],
      // Collinear Main Pit Straight beside Monaco Pit Building (zero gap/floating corner!)
      [v3(-302.0, 3.15, 360.0), 6.0, 4.0],
      [v3(-312.5, 3.175, 310.0), 6.0, 4.0],
      [v3(-323.0, 3.20, 260.0), 6.0, 4.0],
      [v3(-333.5, 3.225, 210.0), 6.0, 4.0],
      [v3(-344.0, 3.25, 160.0), 5.2, 4.0],
      [v3(-349.5, 3.40, 110.0), 4.0, 3.6],
      // Pit Exit merging onto right side of Boulevard Albert 1er approaching T1
      [tPt(0.025, 11.5), 3.4, 3.2],
      [tPt(0.032,  7.6), 2.6, 2.6],
      [tPt(0.039,  4.2), 1.6, 0.2]
    ];

    const ctrlPos = ctrlSpec.map(c => c[0]);
    const pCurve = new THREE.CatmullRomCurve3(ctrlPos, false, 'centripetal');
    const denseN = 1200;
    const densePts = pCurve.getPoints(denseN);
    const pCum = new Float64Array(denseN + 1);
    for (let i = 1; i <= denseN; i++) pCum[i] = pCum[i - 1] + densePts[i].distanceTo(densePts[i - 1]);
    const pitLen = pCum[denseN];

    const N = 240;
    const pitPos = new Array(N);
    let ptrP = 0;
    for (let i = 0; i < N; i++) {
      const td = (i / (N - 1)) * pitLen;
      while (ptrP < denseN - 1 && pCum[ptrP + 1] < td) ptrP++;
      const seg = pCum[ptrP + 1] - pCum[ptrP] || 1e-6;
      const frac = (td - pCum[ptrP]) / seg;
      pitPos[i] = new THREE.Vector3().lerpVectors(densePts[ptrP], densePts[ptrP + 1], frac);
    }

    const pitTan = new Array(N);
    const pitRight = new Array(N);
    for (let i = 0; i < N; i++) {
      const pA = pitPos[Math.max(0, i - 1)];
      const pB = pitPos[Math.min(N - 1, i + 1)];
      const t = new THREE.Vector3().subVectors(pB, pA).normalize();
      pitTan[i] = t;
      pitRight[i] = new THREE.Vector3().crossVectors(t, upVec).normalize();
    }

    const ancS = ctrlPos.map((cp) => {
      let bestI = 0, bestD2 = Infinity;
      for (let i = 0; i < N; i++) {
        const d2 = pitPos[i].distanceToSquared(cp);
        if (d2 < bestD2) { bestD2 = d2; bestI = i; }
      }
      return bestI / (N - 1);
    });

    const pitLeftW = new Float32Array(N);
    const pitRightW = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      const s = i / (N - 1);
      let seg = 0;
      while (seg < ancS.length - 2 && ancS[seg + 1] < s) seg++;
      const span = Math.max(1e-5, ancS[seg + 1] - ancS[seg]);
      const u = Math.max(0, Math.min(1, (s - ancS[seg]) / span));
      const sm = u * u * (3 - 2 * u);
      pitLeftW[i] = ctrlSpec[seg][1] + (ctrlSpec[seg + 1][1] - ctrlSpec[seg][1]) * sm;
      pitRightW[i] = ctrlSpec[seg][2] + (ctrlSpec[seg + 1][2] - ctrlSpec[seg][2]) * sm;
    }

    function samplePit(s, outPos, outTan, outRight) {
      const w = Math.max(0, Math.min(1, s));
      const f = w * (N - 1);
      const i0 = Math.min(N - 2, Math.floor(f));
      const i1 = i0 + 1;
      const frac = f - i0;
      if (outPos) outPos.lerpVectors(pitPos[i0], pitPos[i1], frac);
      if (outTan) outTan.lerpVectors(pitTan[i0], pitTan[i1], frac).normalize();
      if (outRight) outRight.lerpVectors(pitRight[i0], pitRight[i1], frac).normalize();
      return {
        leftW: pitLeftW[i0] + (pitLeftW[i1] - pitLeftW[i0]) * frac,
        rightW: pitRightW[i0] + (pitRightW[i1] - pitRightW[i0]) * frac
      };
    }

    return { size: N, length: pitLen, pos: pitPos, tan: pitTan, right: pitRight, leftW: pitLeftW, rightW: pitRightW, samplePit };
  }

  const pitLut = buildIndependentPitLut();
  const pitLanePts = pitLut.pos;

  function sampleTrack(t, outPos, outTan, outRight) {
    const w = ((t % 1) + 1) % 1;
    const fIdx = w * lutSize;
    const i0 = Math.floor(fIdx) % lutSize;
    const i1 = (i0 + 1) % lutSize;
    const frac = fIdx - Math.floor(fIdx);
    outPos.lerpVectors(lutPos[i0], lutPos[i1], frac);
    if (outTan) outTan.lerpVectors(lutTan[i0], lutTan[i1], frac).normalize();
    if (outRight) outRight.lerpVectors(lutRight[i0], lutRight[i1], frac).normalize();
  }

  function sampleSignedKappa(t) {
    const w = ((t % 1) + 1) % 1;
    const fIdx = w * lutSize;
    const i0 = Math.floor(fIdx) % lutSize;
    const i1 = (i0 + 1) % lutSize;
    return lutSignedKappa[i0] + (lutSignedKappa[i1] - lutSignedKappa[i0]) * (fIdx - Math.floor(fIdx));
  }

  function sampleWall(t, sideSign) {
    const w = ((t % 1) + 1) % 1;
    const idx = Math.floor(w * lutSize) % lutSize;
    const arr = sideSign < 0 ? lutLeftWall : lutRightWall;
    const surf = sideSign < 0 ? lutLeftSurf[idx] : lutRightSurf[idx];
    return { limit: arr[idx] - 1.0, surface: surf };
  }

  // =========================================================================
  // High-Detail Monaco Landmarks, Louis II Tunnel, Port Hercule & 45 Superyachts
  // =========================================================================
  let fountainJet = null;

  function createFacadeTex(bgHex, winHex, balconyHex, rows = 10, cols = 8) {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = bgHex; ctx.fillRect(0, 0, 256, 256);
    const cw = 256 / cols, rh = 256 / rows;
    for (let r = 0; r < rows; r++) {
      for (let col = 0; col < cols; col++) {
        ctx.fillStyle = winHex;
        ctx.fillRect(col * cw + 4, r * rh + 4, cw - 8, rh * 0.56);
        if (balconyHex) {
          ctx.fillStyle = balconyHex;
          ctx.fillRect(col * cw + 2, r * rh + rh * 0.62, cw - 4, rh * 0.24);
        }
      }
      ctx.fillStyle = 'rgba(0,0,0,0.08)';
      ctx.fillRect(0, (r + 1) * rh - 2, 256, 2);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.RepeatWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function createBannerTex(text, bgHex, fgHex, accHex = null) {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = bgHex; ctx.fillRect(0, 0, 512, 128);
    if (accHex) {
      ctx.fillStyle = accHex;
      ctx.fillRect(0, 0, 512, 10);
      ctx.fillRect(0, 118, 512, 10);
    }
    ctx.fillStyle = fgHex;
    ctx.font = '900 46px -apple-system, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text, 256, 66);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function createTunnelWallTex() {
    // Authentic Monaco Louis II Tunnel grey tiled concrete panels
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#9ca3af'; ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = '#6b7280'; ctx.lineWidth = 2;
    for (let x = 0; x <= 256; x += 32) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 256); ctx.stroke(); }
    for (let y = 0; y <= 256; y += 24) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(256, y); ctx.stroke(); }
    // Dark lower concrete skirt
    ctx.fillStyle = '#4b5563'; ctx.fillRect(0, 210, 256, 46);
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  // Exact shared coastline polyline (South breakwater -> Port Hercule -> Tunnel sea wall -> Larvotto)
  // Sea exists STRICTLY on the east/south side of this line; paved city exists STRICTLY on the west/north side!
  const monacoShoreline = [
    [  85,  720],
    [  70,  470],
    [ -75,  425],
    [-195,  400],
    [-228,  375],
    [-242,  325],
    [-230,  235],
    [-282,  145],
    [-284,   54],
    [-266,   14],
    [-142,   -4],
    [ -18,  -26],
    [  78,  -52],
    [ 178,  -94],
    [ 306, -188],
    [ 374, -345],
    [ 485, -355],
    [ 535, -455],
    [ 545, -595],
    [ 520, -700],
    [ 650, -900]
  ];
  const seaPoly = monacoShoreline.concat([[2200, -900], [2200, 1800], [80, 1800]]);
  const urbanDeckPoly = monacoShoreline.concat([[-900, -900], [-900, 720]]);

  function pointInPoly(x, z, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const xi = poly[i][0], zi = poly[i][1];
      const xj = poly[j][0], zj = poly[j][1];
      if (((zi > z) !== (zj > z)) && (x < (xj - xi) * (z - zi) / (zj - zi + 1e-12) + xi)) {
        inside = !inside;
      }
    }
    return inside;
  }

  function createSeaTex() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 512;
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 512, 512);
    g.addColorStop(0.0, '#0284c7');
    g.addColorStop(0.5, '#0369a1');
    g.addColorStop(1.0, '#0c4a6e');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 512, 512);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
    for (let i = 0; i < 240; i++) {
      const x = (i * 97) % 512, y = (i * 53) % 512;
      ctx.fillRect(x, y, 16 + (i % 12), 2);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.RepeatWrapping;
    // ShapeGeometry uses world meters as UVs -> repeat 0.014 tiles one 512px water patch every ~71m
    tex.repeat.set(0.014, 0.014);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function createUrbanPavingTex(baseHex = '#67707a', tileRep = 0.045) {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = baseHex; ctx.fillRect(0, 0, 256, 256);
    // Subtle checkerboard concrete harbor slabs + expansion joints
    for (let gx = 0; gx < 4; gx++) {
      for (let gy = 0; gy < 4; gy++) {
        ctx.fillStyle = ((gx + gy) % 2 === 0) ? 'rgba(255,255,255,0.035)' : 'rgba(15,23,42,0.045)';
        ctx.fillRect(gx * 64, gy * 64, 64, 64);
      }
    }
    ctx.strokeStyle = 'rgba(30, 41, 59, 0.28)'; ctx.lineWidth = 2;
    for (let x = 0; x <= 256; x += 64) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 256); ctx.stroke(); }
    for (let y = 0; y <= 256; y += 64) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(256, y); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)'; ctx.lineWidth = 1;
    for (let x = 32; x < 256; x += 64) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 256); ctx.stroke(); }
    for (let y = 32; y < 256; y += 64) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(256, y); ctx.stroke(); }
    for (let i = 0; i < 420; i++) {
      ctx.fillStyle = (i % 2 === 0) ? 'rgba(255,255,255,0.045)' : 'rgba(15,23,42,0.05)';
      ctx.fillRect((i * 59) % 256, (i * 97) % 256, 3, 3);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(tileRep, tileRep);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function createPaddockApronTex() {
    // Dark cool concrete/asphalt F1 Paddock compound with subtle painted parking bays & safety lines
    const c = document.createElement('canvas');
    c.width = 512; c.height = 512;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#4e5662'; ctx.fillRect(0, 0, 512, 512);
    // Expansion seams
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.30)'; ctx.lineWidth = 2;
    for (let x = 0; x <= 512; x += 64) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 512); ctx.stroke(); }
    for (let y = 0; y <= 512; y += 64) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(512, y); ctx.stroke(); }
    // Subtle white paddock compound lane markings & crosswalk dashes
    ctx.fillStyle = 'rgba(241, 245, 249, 0.34)';
    ctx.fillRect(0, 12, 512, 5);
    ctx.fillRect(0, 252, 512, 4);
    for (let x = 16; x < 512; x += 64) {
      ctx.fillRect(x, 120, 32, 3);
      ctx.fillRect(x, 384, 32, 3);
    }
    // Fine asphalt aggregate speckle
    for (let i = 0; i < 650; i++) {
      ctx.fillStyle = (i % 2 === 0) ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.06)';
      ctx.fillRect((i * 73) % 512, (i * 131) % 512, 3, 3);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(0.032, 0.032);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function createPaddockFenceTex() {
    // Authentic F1 Paddock compound privacy scrim fence (charcoal panels + Monaco GP red stripe + top mesh)
    const c = document.createElement('canvas');
    c.width = 512; c.height = 128;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, 512, 128);
    // Upper galvanized steel mesh (top 36px)
    ctx.fillStyle = 'rgba(148, 163, 184, 0.32)';
    ctx.fillRect(0, 4, 512, 32);
    ctx.strokeStyle = 'rgba(203, 213, 225, 0.72)'; ctx.lineWidth = 2;
    for (let x = 0; x <= 512; x += 16) { ctx.beginPath(); ctx.moveTo(x, 4); ctx.lineTo(x, 36); ctx.stroke(); }
    for (let y = 4; y <= 36; y += 10) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(512, y); ctx.stroke(); }
    // Lower dark charcoal privacy scrim panel (bottom 92px)
    ctx.fillStyle = '#1e293b'; ctx.fillRect(0, 36, 512, 92);
    ctx.fillStyle = '#dc2626'; ctx.fillRect(0, 36, 512, 7);
    ctx.fillStyle = '#f8fafc'; ctx.fillRect(0, 121, 512, 7);
    // Vertical steel stanchions every 128px
    ctx.fillStyle = '#475569';
    for (let x = 0; x < 512; x += 128) ctx.fillRect(x, 0, 8, 128);
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '800 22px -apple-system, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('F1 PADDOCK  ·  MONACO GP', 256, 82);
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function createRetainingWallTex() {
    // Authentic Monaco Mediterranean limestone retaining wall with stone arches (supports Beau Rivage & Mirabeau!)
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#c2b8a3'; ctx.fillRect(0, 0, 256, 256);
    // Stone course lines
    ctx.strokeStyle = 'rgba(87, 83, 78, 0.28)'; ctx.lineWidth = 2;
    for (let y = 0; y <= 256; y += 22) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(256, y); ctx.stroke(); }
    // Subtle recessed blind arches (like real Beau Rivage / Fairmont retaining walls)
    ctx.fillStyle = 'rgba(68, 64, 60, 0.24)';
    for (let col = 0; col < 2; col++) {
      const cx = col * 128 + 64;
      ctx.beginPath();
      ctx.arc(cx, 108, 42, Math.PI, 0);
      ctx.lineTo(cx + 42, 240);
      ctx.lineTo(cx - 42, 240);
      ctx.closePath();
      ctx.fill();
    }
    // Top concrete coping cornice
    ctx.fillStyle = '#d6d3d1'; ctx.fillRect(0, 0, 256, 18);
    ctx.fillStyle = '#78716c'; ctx.fillRect(0, 18, 256, 5);
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function createPoolTex() {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 512;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#38bdf8'; ctx.fillRect(0, 0, 256, 512);
    ctx.fillStyle = '#0ea5e9';
    for (let y = 0; y < 512; y += 32) ctx.fillRect(0, y, 256, 14);
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    for (let x = 28; x < 240; x += 28) ctx.fillRect(x, 12, 3, 488);
    ctx.strokeStyle = '#f8fafc'; ctx.lineWidth = 10; ctx.strokeRect(5, 5, 246, 502);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function buildLandmarks(scene) {
    const grp = new THREE.Group();
    const dm = new THREE.Object3D();

    // =========================================================================
    // 1. EXACT COASTLINE SEA POLYGON + SOLID URBAN PAVED HARBOR DECK + RETAINING WALL SKIRTS
    // =========================================================================
    // A. Sea Mesh clipped strictly to Port Hercule + Open Mediterranean (ZERO inland water!)
    const seaShape = new THREE.Shape();
    seaPoly.forEach(([x, z], idx) => {
      // Shape(x, -z) rotated -PI/2 around X maps cleanly to world (x, 0, z)
      if (idx === 0) seaShape.moveTo(x, -z);
      else seaShape.lineTo(x, -z);
    });
    seaShape.closePath();
    const seaMesh = new THREE.Mesh(
      new THREE.ShapeGeometry(seaShape),
      new THREE.MeshLambertMaterial({ map: createSeaTex(), side: THREE.DoubleSide })
    );
    seaMesh.rotation.x = -Math.PI / 2;
    seaMesh.position.y = 0.0;
    grp.add(seaMesh);

    // B. Solid Paved Urban Promenade Deck at y = 1.65m covering ALL low-lying La Condamine / Harbor land (strictly outside sea!)
    const landShape = new THREE.Shape();
    urbanDeckPoly.forEach(([x, z], idx) => {
      if (idx === 0) landShape.moveTo(x, -z);
      else landShape.lineTo(x, -z);
    });
    landShape.closePath();
    const landDeck = new THREE.Mesh(
      new THREE.ShapeGeometry(landShape),
      new THREE.MeshLambertMaterial({ map: createUrbanPavingTex(), side: THREE.DoubleSide })
    );
    landDeck.rotation.x = -Math.PI / 2;
    landDeck.position.y = 1.85;
    grp.add(landDeck);

    // C. Concrete Seawall Ribbon dropping from urban deck (y=1.68m) into the water (y=-2.5m) right along the exact coastline!
    const swPos = [], swUv = [], swIdx = [];
    let swDist = 0;
    for (let i = 0; i < monacoShoreline.length; i++) {
      const [x, z] = monacoShoreline[i];
      if (i > 0) swDist += Math.hypot(x - monacoShoreline[i - 1][0], z - monacoShoreline[i - 1][1]);
      swPos.push(x, -2.5, z, x, 1.88, z);
      swUv.push(swDist / 12, 0, swDist / 12, 1);
      if (i < monacoShoreline.length - 1) {
        const b = i * 2;
        swIdx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
      }
    }
    const swGeo = new THREE.BufferGeometry();
    swGeo.setAttribute('position', new THREE.Float32BufferAttribute(swPos, 3));
    swGeo.setAttribute('uv', new THREE.Float32BufferAttribute(swUv, 2));
    swGeo.setIndex(swIdx); swGeo.computeVertexNormals();
    grp.add(new THREE.Mesh(swGeo, new THREE.MeshLambertMaterial({ color: 0x9ca3af, side: THREE.DoubleSide })));

    // D. Continuous Monumental Stone Retaining Wall Skirts under ALL elevated roads (ZERO rollercoaster floating!)
    const retWallMat = new THREE.MeshLambertMaterial({ map: createRetainingWallTex(), side: THREE.DoubleSide });
    const soffitMat  = new THREE.MeshLambertMaterial({ color: 0x57534e, side: THREE.DoubleSide });
    const buildRoadEmbankment = (sideSign) => {
      const pos = [], uv = [], idx = [];
      let dist = 0;
      const step = 4;
      let segStart = true;
      let prevB = 0;
      for (let k = 0; k <= lutSize; k += step) {
        const ki = k % lutSize;
        const t = ki / lutSize;
        // Skip pit entry/exit openings on RIGHT (+1) side so pit lane merges cleanly
        const skipPit = (sideSign === 1) && ((t >= 0.8745 && t <= 0.8815) || (t >= 0.0295 && t <= 0.0382) || (t >= 0.6135 && t <= 0.6355));
        if (skipPit) { segStart = true; continue; }

        const p = lutPos[ki], r = lutRight[ki];
        const wOff = (sideSign < 0 ? lutLeftWall[ki] : lutRightWall[ki]) * sideSign;
        const wx = p.x + r.x * wOff, wz = p.z + r.z * wOff;
        if (!segStart) {
          const prevK = (k - step + lutSize) % lutSize;
          dist += p.distanceTo(lutPos[prevK]);
        }
        const b = pos.length / 3;
        // Extend wall straight down from road edge to y = -1.5m (embeds cleanly into urban deck / seabed / lower terrace!)
        pos.push(wx, -1.5, wz, wx, p.y - 0.04, wz);
        uv.push(dist / 16, 0, dist / 16, 1);
        if (!segStart) {
          idx.push(prevB, prevB + 1, b, prevB + 1, b + 1, b);
        }
        prevB = b;
        segStart = false;
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      g.setIndex(idx); g.computeVertexNormals();
      grp.add(new THREE.Mesh(g, retWallMat));
    };
    buildRoadEmbankment(-1);
    buildRoadEmbankment(1);

    // Solid underside bridge deck under elevated roads so viewing from lower streets never sees hollow sky underneath
    const botPos = [], botIdx = [];
    for (let k = 0; k <= lutSize; k += 6) {
      const ki = k % lutSize;
      const p = lutPos[ki], r = lutRight[ki];
      const lx = p.x - r.x * lutLeftWall[ki], lz = p.z - r.z * lutLeftWall[ki];
      const rx = p.x + r.x * lutRightWall[ki], rz = p.z + r.z * lutRightWall[ki];
      const b = botPos.length / 3;
      botPos.push(lx, p.y - 0.35, lz, rx, p.y - 0.35, rz);
      if (k > 0) botIdx.push(b - 2, b, b - 1, b - 1, b, b + 1);
    }
    const botGeo = new THREE.BufferGeometry();
    botGeo.setAttribute('position', new THREE.Float32BufferAttribute(botPos, 3));
    botGeo.setIndex(botIdx); botGeo.computeVertexNormals();
    grp.add(new THREE.Mesh(botGeo, soffitMat));

    // E. Iconic Port Hercule Central Superyacht Jetty & Outer Breakwater Mole (inside the harbor!)
    const quayMat = new THREE.MeshLambertMaterial({ color: 0xd6d3d1 });
    function addQuay(x, z, w, d, rotY, h = 1.65) {
      const q = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), quayMat);
      q.position.set(x, h * 0.5, z); q.rotation.y = rotY;
      grp.add(q);
    }
    addQuay( -65, 225, 16, 260,  0.00, 1.6);  // Central T-pier superyacht jetty
    addQuay( 140, 390, 320, 22, -0.35, 2.2);  // Outer harbor breakwater mole

    // =========================================================================
    // 2. 45 MULTI-DECK MONACO SUPERYACHTS (4 InstancedMeshes = ultra-fast 60 FPS!)
    // =========================================================================
    const yachtSpecs = [];
    for (let x = -210; x <= 35; x += 24) {
      yachtSpecs.push([x, 22 + (x + 210) * 0.14, 0.15, 1.0 + ((x * 7) % 3) * 0.12]);
    }
    for (let z = 95; z <= 345; z += 24) {
      yachtSpecs.push([-202 + (z - 95) * 0.12, z, -1.45, 1.05 + ((z * 3) % 3) * 0.12]);
    }
    for (let z = 110; z <= 340; z += 28) {
      yachtSpecs.push([-95, z, -1.55, 1.30]);
      yachtSpecs.push([-35, z,  1.55, 1.25]);
    }
    yachtSpecs.push(
      [65, 120, -1.1, 1.65], [115, 190, -0.9, 1.85], [45, 260, -1.3, 1.55],
      [145, 295, -0.8, 1.95], [-110, 400, 0.3, 1.40]
    );

    const nY = yachtSpecs.length;
    const hullIM  = new THREE.InstancedMesh(new THREE.BoxGeometry(5.6, 2.0, 16.5), new THREE.MeshLambertMaterial({ color: 0xf8fafc }), nY);
    const deckIM  = new THREE.InstancedMesh(new THREE.BoxGeometry(4.4, 1.8, 11.2), new THREE.MeshLambertMaterial({ color: 0xe2e8f0 }), nY);
    const glassIM = new THREE.InstancedMesh(new THREE.BoxGeometry(4.6, 0.9,  8.0), new THREE.MeshLambertMaterial({ color: 0x0f172a }), nY);
    const mastIM  = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.12, 0.20, 4.5, 5), new THREE.MeshLambertMaterial({ color: 0xcbd5e1 }), nY);

    yachtSpecs.forEach(([yx, yz, rot, sc], i) => {
      dm.rotation.set(0, rot, 0); dm.scale.set(sc, sc, sc);
      dm.position.set(yx, 0.95 * sc, yz); dm.updateMatrix(); hullIM.setMatrixAt(i, dm.matrix);
      dm.position.set(yx, 2.60 * sc, yz); dm.updateMatrix(); deckIM.setMatrixAt(i, dm.matrix);
      dm.position.set(yx, 2.65 * sc, yz); dm.updateMatrix(); glassIM.setMatrixAt(i, dm.matrix);
      dm.position.set(yx, 5.10 * sc, yz); dm.updateMatrix(); mastIM.setMatrixAt(i, dm.matrix);
    });
    grp.add(hullIM, deckIM, glassIM, mastIM);

    // =========================================================================
    // 3. LOUIS II TUNNEL (T9: t = 0.456 .. 0.556, 6.0m headroom, sea colonnade, warm ceiling lights)
    // =========================================================================
    const iTunStart = Math.floor(0.448 * lutSize);
    const iTunEnd   = Math.floor(0.556 * lutSize);
    const tunStep = 5;
    const tunH = 6.0; // Generous headroom so T-Cam (2.65m) never clips ceiling!
    const tunWallIn = 5.45; // Matches Armco barrier alignment
    const roofPos = [], roofUv = [], roofIdx = [];
    const rWallPos = [], rWallUv = [], rWallIdx = [];
    const lStripPos = [], lStripIdx = [];
    const lightSpots = [];
    const colSpots = [];
    let tDist = 0;

    for (let k = iTunStart; k <= iTunEnd; k += tunStep) {
      const p = lutPos[k], r = lutRight[k], tan = lutTan[k];
      if (k > iTunStart) tDist += p.distanceTo(lutPos[k - tunStep]);
      const vU = tDist / 10;

      // Ceiling slab (flat reinforced concrete roof spanning left sea-wall to right hill-wall)
      const lx = p.x - r.x * (tunWallIn + 1.2), lz = p.z - r.z * (tunWallIn + 1.2);
      const rx = p.x + r.x * (tunWallIn + 0.6), rz = p.z + r.z * (tunWallIn + 0.6);
      const bR = roofPos.length / 3;
      roofPos.push(lx, p.y + tunH, lz, rx, p.y + tunH, rz);
      roofUv.push(0, vU, 1, vU);
      if (k > iTunStart) {
        roofIdx.push(bR - 2, bR, bR - 1, bR - 1, bR, bR + 1);
      }

      // Right solid tiled wall (inland hill side = +1)
      const bW = rWallPos.length / 3;
      rWallPos.push(rx, p.y - 0.5, rz, rx, p.y + tunH, rz);
      rWallUv.push(vU, 0, vU, 1);
      if (k > iTunStart) {
        rWallIdx.push(bW - 2, bW - 1, bW, bW - 1, bW + 1, bW);
      }

      // Upper roof thickness exterior fascia (left sea-side beam above colonnade)
      const bF = lStripPos.length / 3;
      lStripPos.push(lx, p.y + tunH - 1.1, lz, lx, p.y + tunH + 2.8, lz);
      if (k > iTunStart) {
        lStripIdx.push(bF - 2, bF - 1, bF, bF - 1, bF + 1, bF);
      }

      // Sea-side white round columns (LEFT = -1 side, open Mediterranean sea view between pillars!)
      if ((k - iTunStart) % (tunStep * 2) === 0) {
        const yaw = Math.atan2(tan.x, tan.z);
        colSpots.push({ x: lx, y: p.y, z: lz, yaw });
        // Warm yellow-white recessed ceiling lights along BOTH left & right upper cornices
        lightSpots.push({ x: p.x - r.x * (tunWallIn - 0.5), y: p.y + tunH - 0.25, z: p.z - r.z * (tunWallIn - 0.5), yaw });
        lightSpots.push({ x: p.x + r.x * (tunWallIn - 0.5), y: p.y + tunH - 0.25, z: p.z + r.z * (tunWallIn - 0.5), yaw });
      }
    }

    const mkGeo = (pos, uv, idx) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      if (uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      g.setIndex(idx); g.computeVertexNormals(); return g;
    };
    grp.add(
      new THREE.Mesh(mkGeo(roofPos, roofUv, roofIdx), new THREE.MeshLambertMaterial({ color: 0x3f3f46, side: THREE.DoubleSide })),
      new THREE.Mesh(mkGeo(rWallPos, rWallUv, rWallIdx), new THREE.MeshLambertMaterial({ map: createTunnelWallTex(), side: THREE.DoubleSide })),
      new THREE.Mesh(mkGeo(lStripPos, null, lStripIdx), new THREE.MeshLambertMaterial({ color: 0xd4d4d8, side: THREE.DoubleSide }))
    );

    const colIM = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.68, 0.72, tunH, 10), new THREE.MeshLambertMaterial({ color: 0xe5e7eb }), colSpots.length);
    colSpots.forEach((cs, i) => {
      dm.position.set(cs.x, cs.y + tunH * 0.5, cs.z); dm.rotation.set(0, cs.yaw, 0); dm.scale.set(1, 1, 1); dm.updateMatrix();
      colIM.setMatrixAt(i, dm.matrix);
    });
    const litIM = new THREE.InstancedMesh(new THREE.BoxGeometry(0.65, 0.22, 2.2), new THREE.MeshBasicMaterial({ color: 0xfde047 }), lightSpots.length);
    lightSpots.forEach((ls, i) => {
      dm.position.set(ls.x, ls.y, ls.z); dm.rotation.set(0, ls.yaw, 0); dm.scale.set(1, 1, 1); dm.updateMatrix();
      litIM.setMatrixAt(i, dm.matrix);
    });
    grp.add(colIM, litIM);

    // Tunnel Entrance Red Portal ("MONTE-CARLO SBM") with heavy architectural concrete piers + Exit Portal ("TAG Heuer")
    function addTunnelPortal(kIdx, text, bg, fg, acc, heavyFrame = false) {
      const p = lutPos[kIdx], tan = lutTan[kIdx];
      const pg = new THREE.Group();
      const bMat = new THREE.MeshBasicMaterial({ map: createBannerTex(text, bg, fg, acc) });
      const concM = new THREE.MeshLambertMaterial({ color: 0xd6d3d1 });
      const darkM = new THREE.MeshLambertMaterial({ color: 0x1e293b });
      const beam = new THREE.Mesh(new THREE.BoxGeometry(14.4, 2.3, 1.5), [concM, concM, concM, concM, bMat, bMat]);
      beam.position.set(0, tunH + 0.9, 0);
      pg.add(beam);
      if (heavyFrame) {
        // Thick architectural portal pillars + upper concrete brow connecting seamlessly into Fairmont Hotel above
        const pierL = new THREE.Mesh(new THREE.BoxGeometry(2.4, tunH + 4.5, 4.0), concM); pierL.position.set( 7.6, (tunH + 4.5) * 0.5, 0.8);
        const pierR = new THREE.Mesh(new THREE.BoxGeometry(2.6, tunH + 4.5, 4.0), concM); pierR.position.set(-7.7, (tunH + 4.5) * 0.5, 0.8);
        const brow  = new THREE.Mesh(new THREE.BoxGeometry(18.0, 2.8, 4.2), concM); brow.position.set(0, tunH + 3.4, 0.8);
        const soff  = new THREE.Mesh(new THREE.BoxGeometry(15.2, 0.5, 4.5), darkM); soff.position.set(0, tunH - 0.15, 1.2);
        pg.add(pierL, pierR, brow, soff);
      }
      pg.position.set(p.x, p.y, p.z);
      pg.rotation.y = Math.atan2(tan.x, tan.z);
      grp.add(pg);
    }
    addTunnelPortal(iTunStart, 'MONTE-CARLO SBM', '#991b1b', '#ffffff', '#f8fafc', true);
    addTunnelPortal(iTunEnd,   'TAG Heuer · MONACO', '#0f172a', '#ffffff', '#ef4444', false);

    // =========================================================================
    // 4. CASINO SQUARE (T4): Belle Époque Casino de Monte-Carlo + Hôtel de Paris + Fountain Garden
    // =========================================================================
    const casY = getElevation(0.260) - 0.5;
    function createArchedPalaceTex(bgHex, archHex, trimHex) {
      const c = document.createElement('canvas');
      c.width = 256; c.height = 256;
      const ctx = c.getContext('2d');
      ctx.fillStyle = bgHex; ctx.fillRect(0, 0, 256, 256);
      ctx.fillStyle = trimHex;
      ctx.fillRect(0, 0, 256, 14); ctx.fillRect(0, 122, 256, 10); ctx.fillRect(0, 240, 256, 16);
      for (let row = 0; row < 2; row++) {
        const y0 = row === 0 ? 28 : 146;
        for (let col = 0; col < 6; col++) {
          const x0 = col * 42 + 8;
          ctx.fillStyle = archHex;
          ctx.beginPath();
          ctx.arc(x0 + 13, y0 + 16, 13, Math.PI, 0);
          ctx.lineTo(x0 + 26, y0 + 74);
          ctx.lineTo(x0, y0 + 74);
          ctx.closePath(); ctx.fill();
          ctx.strokeStyle = trimHex; ctx.lineWidth = 2; ctx.stroke();
        }
      }
      const tex = new THREE.CanvasTexture(c);
      tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.ClampToEdgeWrapping;
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    }

    const creamMat      = new THREE.MeshLambertMaterial({ map: createArchedPalaceTex('#ede0c4', '#293548', '#c8b288') });
    const sandstoneMat  = new THREE.MeshLambertMaterial({ color: 0xe8d9b8 });
    const parisMat      = new THREE.MeshLambertMaterial({ map: createArchedPalaceTex('#f5f0e6', '#1e293b', '#94a3b8') });
    const copperDomeMat = new THREE.MeshLambertMaterial({ color: 0x3b8a75 });
    const slateDomeMat  = new THREE.MeshLambertMaterial({ color: 0x1e293b });
    const goldTrimMat   = new THREE.MeshLambertMaterial({ color: 0xeab308 });
    const whiteMat      = new THREE.MeshLambertMaterial({ color: 0xf8fafc });

    // 4A. Crown REAL OSM Casino de Monte-Carlo (way/161769674, yTop=64.5) with its iconic copper domes, twin towers & facade sign!
    const casCrown = new THREE.Group();
    const casCenterDome = new THREE.Mesh(new THREE.SphereGeometry(12.5, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.56), copperDomeMat);
    casCenterDome.position.set(0, 0, 0);
    const casFinial = new THREE.Mesh(new THREE.ConeGeometry(1.4, 6.0, 8), goldTrimMat); casFinial.position.set(0, 14.5, 0);
    // Twin Belle Époque corner towers facing Place du Casino & Massenet
    [[-22, 18], [22, 18], [-22, -22], [22, -22]].forEach(([tx, tz]) => {
      const tw = new THREE.Mesh(new THREE.BoxGeometry(9.0, 7.5, 9.0), creamMat); tw.position.set(tx, 3.5, tz);
      const dmCap = new THREE.Mesh(new THREE.SphereGeometry(5.0, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.58), copperDomeMat);
      dmCap.position.set(tx, 7.2, tz);
      const spire = new THREE.Mesh(new THREE.ConeGeometry(0.9, 6.5, 6), goldTrimMat); spire.position.set(tx, 14.5, tz);
      casCrown.add(tw, dmCap, spire);
    });
    casCrown.position.set(215, 64.5, -284);
    casCrown.rotation.y = -0.62;
    grp.add(casCrown);

    // Grand CASINO DE MONTE-CARLO facade banner facing Place du Casino roundabout (clearly visible rounding T4!)
    const casBanner = new THREE.Mesh(
      new THREE.BoxGeometry(30, 3.4, 0.8),
      new THREE.MeshBasicMaterial({ map: createBannerTex('CASINO DE MONTE-CARLO', '#1c1917', '#fde047', '#b45309') })
    );
    casBanner.position.set(174, casY + 13.5, -280);
    casBanner.rotation.y = -1.25;
    grp.add(casBanner);

    // 4B. Crown REAL OSM Hôtel de Paris (relation/8280869, yTop=72.0) with ornate Parisian slate mansard domes!
    const parisCrown = new THREE.Group();
    [[-16, 0], [0, -8], [16, 4]].forEach(([dx, dz]) => {
      const pd = new THREE.Mesh(new THREE.SphereGeometry(6.8, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.62), slateDomeMat);
      pd.position.set(dx, 0, dz);
      const pf = new THREE.Mesh(new THREE.ConeGeometry(0.75, 4.5, 6), goldTrimMat);
      pf.position.set(dx, 8.2, dz);
      parisCrown.add(pd, pf);
    });
    parisCrown.position.set(112, 72.0, -232);
    grp.add(parisCrown);

    // 4C. Café de Paris Monte-Carlo red-and-white brasserie awning & banner facing Grandstand B across Casino Square!
    const cafeGrp = new THREE.Group();
    const cafeBanner = new THREE.Mesh(
      new THREE.BoxGeometry(24, 2.8, 0.7),
      new THREE.MeshBasicMaterial({ map: createBannerTex('CAFÉ DE PARIS · MONTE-CARLO', '#991b1b', '#fef08a', '#f8fafc') })
    );
    cafeBanner.position.set(0, 11.5, 0);
    const cafeAwning = new THREE.Mesh(new THREE.BoxGeometry(28, 0.7, 5.0), new THREE.MeshLambertMaterial({ color: 0xb91c1c }));
    cafeAwning.position.set(0, 5.2, 2.5); cafeAwning.rotation.x = 0.25;
    cafeGrp.add(cafeBanner, cafeAwning);
    cafeGrp.position.set(152, casY, -338);
    cafeGrp.rotation.y = -1.22;
    grp.add(cafeGrp);

    // 4D. Place du Casino Roundabout Fountain Garden (+150, -312) — elevated marble plinth + taller fountain jet + hedges!
    const lawn = new THREE.Mesh(new THREE.CylinderGeometry(16.0, 17.5, 1.8, 28), new THREE.MeshLambertMaterial({ color: 0x228b22 }));
    lawn.position.set(150, casY + 0.9, -312);
    const fRim = new THREE.Mesh(new THREE.TorusGeometry(6.6, 0.65, 8, 24), whiteMat);
    fRim.rotation.x = Math.PI / 2; fRim.position.set(150, casY + 2.0, -312);
    const fPool = new THREE.Mesh(new THREE.CylinderGeometry(6.5, 6.5, 1.4, 20), new THREE.MeshLambertMaterial({ color: 0x38bdf8 }));
    fPool.position.set(150, casY + 1.3, -312);
    fountainJet = new THREE.Mesh(new THREE.ConeGeometry(1.7, 7.6, 8), new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.88 }));
    fountainJet.position.set(150, casY + 5.2, -312);
    grp.add(lawn, fRim, fPool, fountainJet);

    // 4E. Jardins des Boulingrins (Lush green terraced garden beds & trimmed hedges right beside & behind Grandstand B!)
    const hedgeMat = new THREE.MeshLambertMaterial({ color: 0x1e6b2e });
    const gsbLawn = new THREE.Mesh(new THREE.BoxGeometry(46, 1.2, 82), new THREE.MeshLambertMaterial({ color: 0x2f853a }));
    gsbLawn.position.set(82, casY - 0.1, -342);
    gsbLawn.rotation.y = -0.55;
    grp.add(gsbLawn);
    [
      [ 92, casY + 1.2, -320,  8, 2.2, 22, -0.55],
      [ 85, casY + 1.4, -356, 12, 2.4, 24, -0.55],
      [106, casY + 1.4, -384, 14, 2.4, 18, -0.65],
      [148, casY + 1.4, -292,  8, 1.8,  8,  0.0],
      [162, casY + 1.4, -314,  8, 1.8,  8,  0.0]
    ].forEach(([hx, hy, hz, hw, hh, hd, hrot]) => {
      const hm = new THREE.Mesh(new THREE.BoxGeometry(hw, hh, hd), hedgeMat);
      hm.position.set(hx, hy, hz); hm.rotation.y = hrot;
      grp.add(hm);
    });

    // =========================================================================
    // 5. FAIRMONT HOTEL (Stepped Cruise-Ship Resort + Rooftop Pool), T6 HAIRPIN PLANTER & T7 PINK APT
    // =========================================================================
    // Fairmont Monte Carlo Hotel — perched DIRECTLY ON TOP of the Louis II Tunnel entrance (solid 6-sided boxes, zero floating walls!)
    function createSlattedWhiteTex() {
      const c = document.createElement('canvas');
      c.width = 256; c.height = 256;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#f1f5f9'; ctx.fillRect(0, 0, 256, 256);
      for (let y = 0; y < 256; y += 16) {
        ctx.fillStyle = '#64748b'; ctx.fillRect(0, y, 256, 6);
        ctx.fillStyle = '#e2e8f0'; ctx.fillRect(0, y + 6, 256, 10);
      }
      const tex = new THREE.CanvasTexture(c);
      tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(3, 2);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    }

    const kFm = Math.floor(0.464 * lutSize);
    const pFm = lutPos[kFm], tanFm = lutTan[kFm];
    const fmGrp = new THREE.Group();
    const fmMat = new THREE.MeshLambertMaterial({ map: createFacadeTex('#ddd6ca', '#293548', '#f1ece3', 6, 12) });
    const fmStoneMat = new THREE.MeshLambertMaterial({ color: 0xcfc8bc });
    // Solid concrete podium resting flush on top of the 6.0m tunnel roof (local y = 6.1..10.5 -> world y = 14.6..19.0)
    const fmPodium = new THREE.Mesh(new THREE.BoxGeometry(36, 4.6, 56), fmStoneMat); fmPodium.position.set(-4.0, 8.3, 4.0);
    // 3 stepped cruise-ship hotel tiers facing oncoming drivers (-Z) above the MONTE-CARLO SBM portal
    const fmTier1 = new THREE.Mesh(new THREE.BoxGeometry(34, 8.5, 52), fmMat); fmTier1.position.set(-4.0, 14.8, 5.0);
    const fmTier2 = new THREE.Mesh(new THREE.BoxGeometry(28, 7.5, 44), fmMat); fmTier2.position.set(-3.0, 22.8, 7.0);
    const fmTier3 = new THREE.Mesh(new THREE.BoxGeometry(22, 6.0, 34), fmMat); fmTier3.position.set(-2.5, 29.5, 9.0);
    // Rooftop parasols & Fairmont flags along the front brow
    [-8, -2.5, 3].forEach((px) => {
      const umb = new THREE.Mesh(new THREE.ConeGeometry(2.2, 0.9, 8), whiteMat);
      umb.position.set(px, 33.1, -6.5);
      fmGrp.add(umb);
    });
    const fmSign = new THREE.Mesh(
      new THREE.BoxGeometry(20, 3.0, 0.6),
      new THREE.MeshBasicMaterial({ map: createBannerTex('FAIRMONT MONTE CARLO', '#1c1917', '#f8fafc', '#d6d3d1') })
    );
    // Local -Z faces oncoming cars approaching tunnel!
    fmSign.position.set(-2.5, 29.8, -8.3);
    fmSign.rotation.y = Math.PI;
    fmGrp.add(fmPodium, fmTier1, fmTier2, fmTier3, fmSign);
    fmGrp.position.set(pFm.x, pFm.y, pFm.z);
    fmGrp.rotation.y = Math.atan2(tanFm.x, tanFm.z);
    grp.add(fmGrp);

    // Iconic Curved White Slatted Modern Facade & Sweeping White Staircase Wall on the RIGHT side of Tunnel Approach (t=0.431..0.447)
    const kApp = Math.floor(0.439 * lutSize);
    const pApp = lutPos[kApp], tanApp = lutTan[kApp];
    const appGrp = new THREE.Group();
    const slatMat = new THREE.MeshLambertMaterial({ map: createSlattedWhiteTex() });
    const pureWhiteMat = new THREE.MeshLambertMaterial({ color: 0xf1f5f9 });
    // Main white louvered building hugging right barrier (local -X = RIGHT side; center at x=-15, width=14 -> inner face at x=-8.0, 2.6m clear of barrier!)
    const slatBldg = new THREE.Mesh(new THREE.BoxGeometry(14, 22, 40), slatMat);
    slatBldg.position.set(-15.0, 10.5, -4.0);
    // Sweeping white curved stair/wing wall right in front of tunnel entrance
    const stairArch = new THREE.Mesh(new THREE.CylinderGeometry(14, 14, 5.0, 16, 1, false, 0, Math.PI * 0.5), pureWhiteMat);
    stairArch.rotation.z = Math.PI / 2;
    stairArch.position.set(-9.2, 0.0, 17.5);
    const stairBackdrop = new THREE.Mesh(new THREE.BoxGeometry(10, 16, 16), fmStoneMat);
    stairBackdrop.position.set(-14.5, 7.5, 21.0);
    appGrp.add(slatBldg, stairArch, stairBackdrop);
    appGrp.position.set(pApp.x, pApp.y, pApp.z);
    appGrp.rotation.y = Math.atan2(tanApp.x, tanApp.z);
    grp.add(appGrp);

    // F1 Paddock Hospitality Pavilions (neatly placed on the paved paddock strip between Tabac/Pool & Pit Exit — zero overlap!)
    const padWallMat = new THREE.MeshLambertMaterial({ map: createFacadeTex('#f8fafc', '#1e293b', '#e2e8f0', 2, 8) });
    const padRoofMat = new THREE.MeshLambertMaterial({ color: 0xdc2626 });
    const padWhiteMat = new THREE.MeshLambertMaterial({ color: 0xe2e8f0 });
    [
      [-330, 80, 12, 22, -0.10],
      [-332, 115, 11, 24, -0.10],
      [-318, 185, 12, 26, -0.14]
    ].forEach(([px, pz, pw, pd, rot]) => {
      const pg = new THREE.Group();
      const body = new THREE.Mesh(new THREE.BoxGeometry(pw, 6.2, pd), padWallMat); body.position.y = 3.1;
      const cap  = new THREE.Mesh(new THREE.BoxGeometry(pw + 0.8, 0.5, pd + 0.8), padRoofMat); cap.position.y = 6.45;
      const deck = new THREE.Mesh(new THREE.BoxGeometry(pw + 1.2, 0.4, pd + 1.2), padWhiteMat); deck.position.y = 3.2;
      pg.add(body, cap, deck);
      pg.position.set(px, 2.2, pz);
      pg.rotation.y = rot;
      grp.add(pg);
    });

    // T6 Fairmont Hairpin Stone Planter + Palm Tree (+308, -424)
    const hpY = getElevation(0.366);
    const planterBase = new THREE.Mesh(new THREE.CylinderGeometry(3.0, 3.4, 1.4, 16), new THREE.MeshLambertMaterial({ color: 0xd6b892 }));
    planterBase.position.set(308, hpY + 0.6, -424);
    const planterBush = new THREE.Mesh(new THREE.DodecahedronGeometry(2.4, 0), new THREE.MeshLambertMaterial({ color: 0x166534 }));
    planterBush.position.set(308, hpY + 1.8, -424);
    const hpTrunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.34, 6.2, 6), new THREE.MeshLambertMaterial({ color: 0x785a3a }));
    hpTrunk.position.set(308, hpY + 3.8, -424);
    const hpCrown = new THREE.Mesh(new THREE.ConeGeometry(2.8, 2.4, 7), new THREE.MeshLambertMaterial({ color: 0x22c55e }));
    hpCrown.position.set(308, hpY + 7.2, -424);
    grp.add(planterBase, planterBush, hpTrunk, hpCrown);

    // T7 Mirabeau Bas real Sardanapale building is now rendered directly from OSM footprint!

    // =========================================================================
    // 6. T1 SAINTE-DÉVOTE CHURCH (Gable Cross + Belfry + Flag Flowerbeds) + CANYON VIADUCT
    // =========================================================================
    const sdY = getElevation(0.052) - 0.5;
    const chGrp = new THREE.Group();
    const chWall = new THREE.MeshLambertMaterial({ color: 0xfef3c7 });
    const chRoofMat = new THREE.MeshLambertMaterial({ color: 0xb45309 });
    const chPlinth = new THREE.Mesh(new THREE.BoxGeometry(18, 10, 20), chWall); chPlinth.position.y = -4;
    const chBody = new THREE.Mesh(new THREE.BoxGeometry(16, 13, 18), chWall); chBody.position.y = 6.5;
    const chGable = new THREE.Mesh(new THREE.ConeGeometry(11.5, 6.5, 4), chRoofMat); chGable.position.set(0, 16, 0); chGable.rotation.y = Math.PI / 4;
    const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.4, 3.2, 0.4), goldTrimMat); crossV.position.set(0, 19.8, 7.5);
    const crossH = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.4, 0.4), goldTrimMat); crossH.position.set(0, 20.5, 7.5);
    const roseWin = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 0.4, 14), new THREE.MeshLambertMaterial({ color: 0x1e3a8a }));
    roseWin.rotation.x = Math.PI / 2; roseWin.position.set(0, 9.5, 9.1);
    const chTower = new THREE.Mesh(new THREE.BoxGeometry(4.4, 21, 4.4), chWall); chTower.position.set(7.6, 10.5, 6);
    const chDome = new THREE.Mesh(new THREE.SphereGeometry(2.4, 12, 8), whiteMat); chDome.position.set(7.6, 21.4, 6);
    const chDoor = new THREE.Mesh(new THREE.BoxGeometry(3.2, 5.4, 0.4), new THREE.MeshLambertMaterial({ color: 0x78350f })); chDoor.position.set(0, 2.7, 9.1);
    const flwRed = new THREE.Mesh(new THREE.BoxGeometry(4.8, 1.0, 2.4), new THREE.MeshLambertMaterial({ color: 0xdc2626 })); flwRed.position.set(-4.8, 0.5, 10.4);
    const flwWht = new THREE.Mesh(new THREE.BoxGeometry(4.8, 1.0, 2.4), whiteMat); flwWht.position.set( 4.8, 0.5, 10.4);
    chGrp.add(chPlinth, chBody, chGable, crossV, crossH, roseWin, chTower, chDome, chDoor, flwRed, flwWht);
    chGrp.position.set(-386, sdY, -72);
    chGrp.rotation.y = 0.65;
    grp.add(chGrp);

    // Viaduct Stone Arch Bridge spanning behind T1 canyon
    const viaBridge = new THREE.Mesh(new THREE.BoxGeometry(88, 5.5, 11), new THREE.MeshLambertMaterial({ color: 0xd6d3d1 }));
    viaBridge.position.set(-385, sdY + 18, -32); viaBridge.rotation.y = 0.72;
    grp.add(viaBridge);

    // =========================================================================
    // 7. RAINIER III SWIMMING POOL + LA RASCASSE TERRACE + PRINCE'S PALACE FORTRESS
    // =========================================================================
    const poolY = getElevation(0.765);
    const poolDeck = new THREE.Mesh(new THREE.BoxGeometry(28, 3.0, 54), new THREE.MeshLambertMaterial({ color: 0xe2e8f0 }));
    poolDeck.position.set(-252, poolY - 1.3, 235); poolDeck.rotation.y = -0.14;
    const poolWater = new THREE.Mesh(new THREE.PlaneGeometry(21, 46), new THREE.MeshBasicMaterial({ map: createPoolTex() }));
    poolWater.rotation.x = -Math.PI / 2; poolWater.rotation.z = 0.14;
    poolWater.position.set(-252, poolY + 0.26, 235);
    // 3-tier Olympic Diving Tower (3m / 5m / 10m platforms)
    const diveStem = new THREE.Mesh(new THREE.BoxGeometry(3.2, 10.5, 3.2), whiteMat); diveStem.position.set(-254, poolY + 5.2, 260);
    const plat3 = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.35, 5.0), whiteMat); plat3.position.set(-254, poolY + 3.6, 258.5);
    const plat5 = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.35, 5.5), whiteMat); plat5.position.set(-254, poolY + 6.4, 258.2);
    const plat10 = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.40, 6.2), whiteMat); plat10.position.set(-254, poolY + 10.2, 257.8);
    grp.add(poolDeck, poolWater, diveStem, plat3, plat5, plat10);

    // La Rascasse Corner Restaurant (-225, +456) — ochre walls, red CASINO DE MONTE-CARLO balcony, white rooftop parasols!
    const rasY = getElevation(0.865);
    const rasGrp = new THREE.Group();
    const rasBase = new THREE.Mesh(new THREE.BoxGeometry(19, 9.5, 16), new THREE.MeshLambertMaterial({ color: 0xd6c7b2 })); rasBase.position.y = 3.8;
    const rasRedBand = new THREE.Mesh(
      new THREE.BoxGeometry(20.6, 2.5, 17.6),
      new THREE.MeshBasicMaterial({ map: createBannerTex('CASINO DE MONTE-CARLO', '#b91c1c', '#ffffff', '#7f1d1d') })
    );
    rasRedBand.position.y = 5.5;
    const rasRoof = new THREE.Mesh(new THREE.ConeGeometry(13.5, 3.8, 4), new THREE.MeshLambertMaterial({ color: 0xb45309 }));
    rasRoof.position.y = 10.4; rasRoof.rotation.y = Math.PI / 4;
    // White terrace parasols on 2nd-floor deck
    [-5.5, 0, 5.5].forEach((px) => {
      const umb = new THREE.Mesh(new THREE.ConeGeometry(2.4, 1.0, 8), whiteMat);
      umb.position.set(px, 8.6, 7.6);
      rasGrp.add(umb);
    });
    rasGrp.add(rasBase, rasRedBand, rasRoof);
    rasGrp.position.set(-225, rasY, 456);
    rasGrp.rotation.y = -0.35;
    grp.add(rasGrp);

    // Le Rocher Cliff & Prince's Palace Fortress (-275, +615) + Monaco Red/White Flag
    const cliff = new THREE.Mesh(new THREE.CylinderGeometry(72, 96, 56, 12), new THREE.MeshLambertMaterial({ color: 0x6b7280, flatShading: true }));
    cliff.position.set(-275, 24, 615);
    const fortWall = new THREE.Mesh(new THREE.BoxGeometry(74, 14, 44), new THREE.MeshLambertMaterial({ color: 0x9ca3af }));
    fortWall.position.set(-275, 52, 615); fortWall.rotation.y = 0.2;
    const palace = new THREE.Mesh(new THREE.BoxGeometry(58, 16, 30), creamMat);
    palace.position.set(-275, 62, 615); palace.rotation.y = 0.2;
    const palaceTower = new THREE.Mesh(new THREE.BoxGeometry(11, 26, 11), new THREE.MeshLambertMaterial({ color: 0xd6d3d1 }));
    palaceTower.position.set(-250, 66, 608);
    const flagPole = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 12, 6), whiteMat); flagPole.position.set(-250, 84, 608);
    const flagRed = new THREE.Mesh(new THREE.BoxGeometry(5.5, 1.8, 0.2), new THREE.MeshBasicMaterial({ color: 0xdc2626 })); flagRed.position.set(-247.2, 88.8, 608);
    const flagWht = new THREE.Mesh(new THREE.BoxGeometry(5.5, 1.8, 0.2), new THREE.MeshBasicMaterial({ color: 0xffffff })); flagWht.position.set(-247.2, 87.0, 608);
    grp.add(cliff, fortWall, palace, palaceTower, flagPole, flagRed, flagWht);

    // =========================================================================
    // 8. ICONIC OVERHEAD SPONSOR GANTRIES (ROLEX, PIRELLI, CASINO DE MONTE-CARLO)
    // =========================================================================
    const gantriesSpec = [
      { t: 0.960, text: 'ROLEX · MONACO', bg: '#065f46', fg: '#facc15', acc: '#047857' },
      { t: 0.025, text: 'ROLEX',          bg: '#065f46', fg: '#facc15', acc: '#047857' },
      { t: 0.068, text: 'PIRELLI P ZERO', bg: '#facc15', fg: '#dc2626', acc: '#111827' },
      { t: 0.748, text: 'CASINO DE MONTE-CARLO', bg: '#b91c1c', fg: '#ffffff', acc: '#facc15' },
      { t: 0.855, text: 'P ZERO · PIRELLI', bg: '#facc15', fg: '#dc2626', acc: '#111827' },
      { t: 0.871, text: 'PIT ENTRY  ↘  60 KM/H', bg: '#0f172a', fg: '#38bdf8', acc: '#ef4444' }
    ];
    const gPillarMat = new THREE.MeshLambertMaterial({ color: 0x334155 });
    gantriesSpec.forEach((gs) => {
      const idx = Math.floor(gs.t * lutSize) % lutSize;
      const p = lutPos[idx], tan = lutTan[idx];
      const lOut = lutLeftWall[idx] + 1.0;
      const rOut = lutRightWall[idx] + 1.0;
      const span = lOut + rOut;
      const midX = (rOut - lOut) * 0.5;
      const h = 7.6;
      const bg = new THREE.Group();
      const pGeo = new THREE.BoxGeometry(0.8, h, 0.8);
      const pL = new THREE.Mesh(pGeo, gPillarMat); pL.position.set(lOut, h * 0.5, 0);
      const pR = new THREE.Mesh(pGeo, gPillarMat); pR.position.set(-rOut, h * 0.5, 0);
      const bMat = new THREE.MeshBasicMaterial({ map: createBannerTex(gs.text, gs.bg, gs.fg, gs.acc) });
      const beam = new THREE.Mesh(new THREE.BoxGeometry(span + 1.4, 2.0, 1.1), [gPillarMat, gPillarMat, gPillarMat, gPillarMat, bMat, bMat]);
      beam.position.set(-midX, h - 0.6, 0);
      bg.add(pL, pR, beam);
      bg.position.set(p.x, p.y, p.z);
      bg.rotation.y = Math.atan2(tan.x, tan.z);
      grp.add(bg);
    });

    // =========================================================================
    // 9. REAL OPENSTREETMAP MONACO BUILDINGS (332 exact street-hugging footprints, 8 Draw Calls = 60 FPS!)
    //    + LUSH MEDITERRANEAN HILLSIDE GREENERY & STONE SIDEWALK STRIPS (Zero bare sandy hills!)
    // =========================================================================
    // A. Continuous Mediterranean Stone Sidewalk Shelf right outside barriers (bridges gap to street-facing walls)
    const swalkMat = new THREE.MeshLambertMaterial({ map: createUrbanPavingTex('#8a929c', 0.16), side: THREE.DoubleSide });
    const buildSidewalkRibbon = (sideSign) => {
      const pos = [], uv = [], idx = [];
      let dist = 0, segStart = true, prevB = 0;
      const step = 4;
      for (let k = 0; k <= lutSize; k += step) {
        const ki = k % lutSize, t = ki / lutSize;
        // Skip seaward harbor side (left = -1 along Port Hercule) and pit lane openings on right
        const isSeaSide = (sideSign === -1) && (t >= 0.450 && t <= 0.865);
        const isPitGap = (sideSign === 1) && ((t >= 0.8745 && t <= 0.8815) || (t >= 0.0295 && t <= 0.0382) || (t >= 0.6135 && t <= 0.6355));
        if (isSeaSide || isPitGap) { segStart = true; continue; }
        const p = lutPos[ki], r = lutRight[ki];
        const inOff = (sideSign < 0 ? lutLeftWall[ki] : lutRightWall[ki]) * sideSign;
        const outOff = inOff + sideSign * 4.2;
        if (!segStart) dist += p.distanceTo(lutPos[(k - step + lutSize) % lutSize]);
        const b = pos.length / 3;
        pos.push(
          p.x + r.x * inOff,  p.y - 0.06, p.z + r.z * inOff,
          p.x + r.x * outOff, p.y - 0.10, p.z + r.z * outOff
        );
        uv.push(0, dist / 6, 1, dist / 6);
        if (!segStart) idx.push(prevB, prevB + 1, b, prevB + 1, b + 1, b);
        prevB = b; segStart = false;
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      g.setIndex(idx); g.computeVertexNormals();
      grp.add(new THREE.Mesh(g, swalkMat));
    };
    buildSidewalkRibbon(-1);
    buildSidewalkRibbon(1);

    // B. 6 Distinct Authentic Monaco Architectural Facade Materials
    function createMonacoFacade(styleId) {
      const c = document.createElement('canvas');
      c.width = 256; c.height = 256;
      const ctx = c.getContext('2d');
      if (styleId === 0) {
        // 0: Classic Belle Époque Cream Plaster + Tall French Windows + Stone Cornices
        ctx.fillStyle = '#efe2c8'; ctx.fillRect(0, 0, 256, 256);
        for (let r = 0; r < 5; r++) {
          const y0 = r * 51;
          ctx.fillStyle = '#d4c19e'; ctx.fillRect(0, y0, 256, 5);
          for (let col = 0; col < 5; col++) {
            const x0 = col * 51 + 10;
            ctx.fillStyle = '#334155'; ctx.fillRect(x0, y0 + 10, 28, 30);
            ctx.fillStyle = '#a89068'; ctx.fillRect(x0 - 3, y0 + 38, 34, 6);
          }
        }
      } else if (styleId === 1) {
        // 1: Riviera Rose / Salmon Plaster + Blue-Teal Balconies (like Sardanapale at T7!)
        ctx.fillStyle = '#e8c4be'; ctx.fillRect(0, 0, 256, 256);
        for (let r = 0; r < 6; r++) {
          const y0 = r * 42.6;
          for (let col = 0; col < 5; col++) {
            const x0 = col * 51 + 7;
            ctx.fillStyle = '#1e293b'; ctx.fillRect(x0, y0 + 5, 36, 20);
            ctx.fillStyle = '#0369a1'; ctx.fillRect(x0 - 2, y0 + 26, 40, 10);
          }
        }
      } else if (styleId === 2) {
        // 2: Modern Monte Carlo White Concrete & Reflective Glass High-Rise (Le Mirabeau / Sun Tower)
        ctx.fillStyle = '#e5e7eb'; ctx.fillRect(0, 0, 256, 256);
        for (let r = 0; r < 8; r++) {
          const y0 = r * 32;
          ctx.fillStyle = '#334155'; ctx.fillRect(4, y0 + 4, 248, 17);
          ctx.fillStyle = '#64748b';
          for (let col = 0; col < 8; col++) ctx.fillRect(col * 32 + 2, y0 + 4, 3, 17);
          ctx.fillStyle = '#f8fafc'; ctx.fillRect(0, y0 + 21, 256, 9);
          ctx.fillStyle = 'rgba(0,0,0,0.14)'; ctx.fillRect(0, y0 + 30, 256, 2);
        }
      } else if (styleId === 3) {
        // 3: Warm Terracotta / Provençal Peach Apartment + Dark Iron Railings
        ctx.fillStyle = '#e6b89c'; ctx.fillRect(0, 0, 256, 256);
        for (let r = 0; r < 5; r++) {
          const y0 = r * 51;
          ctx.fillStyle = '#c27b57'; ctx.fillRect(0, y0 + 46, 256, 4);
          for (let col = 0; col < 6; col++) {
            const x0 = col * 42 + 8;
            ctx.fillStyle = '#1e293b'; ctx.fillRect(x0, y0 + 9, 24, 28);
            ctx.fillStyle = '#475569'; ctx.fillRect(x0 - 2, y0 + 28, 28, 10);
          }
        }
      } else if (styleId === 4) {
        // 4: Pale Limestone Luxury Residence + Warm Awning Trim
        ctx.fillStyle = '#e2e0d8'; ctx.fillRect(0, 0, 256, 256);
        for (let r = 0; r < 6; r++) {
          const y0 = r * 42.6;
          ctx.fillStyle = '#cbd5e1'; ctx.fillRect(0, y0 + 38, 256, 4);
          for (let col = 0; col < 6; col++) {
            const x0 = col * 42 + 6;
            ctx.fillStyle = '#293548'; ctx.fillRect(x0, y0 + 6, 28, 26);
            ctx.fillStyle = '#94a3b8'; ctx.fillRect(x0 - 2, y0 + 28, 32, 6);
          }
        }
      } else {
        // 5: Sunlit Yellow Ochre + Provençal Green Shutters (like Le Beau Rivage!)
        ctx.fillStyle = '#efd28d'; ctx.fillRect(0, 0, 256, 256);
        for (let r = 0; r < 5; r++) {
          const y0 = r * 51;
          ctx.fillStyle = '#d4b263'; ctx.fillRect(0, y0, 256, 4);
          for (let col = 0; col < 5; col++) {
            const x0 = col * 51 + 12;
            ctx.fillStyle = '#3f6240'; ctx.fillRect(x0 - 6, y0 + 10, 6, 28); ctx.fillRect(x0 + 24, y0 + 10, 6, 28);
            ctx.fillStyle = '#1e293b'; ctx.fillRect(x0, y0 + 10, 24, 28);
          }
        }
      }
      const tex = new THREE.CanvasTexture(c);
      tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.RepeatWrapping;
      tex.colorSpace = THREE.SRGBColorSpace;
      return new THREE.MeshLambertMaterial({ map: tex });
    }

    const osmMaterials = [0, 1, 2, 3, 4, 5].map(createMonacoFacade);
    const roofTileMat = new THREE.MeshLambertMaterial({ color: 0xb45c38 });
    const roofFlatMat = new THREE.MeshLambertMaterial({ color: 0xcbd5e1 });

    // Real OpenStreetMap Monaco building footprints: [styleId, yBot, yTop, [x0,z0,x1,z1,...]]
    const osmBuildings = [[1,-1.1,33.3,[-128.4,600.9,-82.6,581.9,-100.2,541.1,-132.0,548.9,-134.4,542.4,-144.5,545.0]],[3,71.5,96.6,[-216.3,-506.7,-199.1,-520.1,-220.6,-537.6,-234.7,-524.5,-231.1,-520.1,-228.0,-516.2,-226.1,-517.5,-223.6,-514.7]],[4,20.5,59.9,[-311.3,-345.2,-272.1,-306.4,-241.7,-321.1,-254.5,-388.2]],[5,51.8,76.9,[-146.2,-423.6,-158.0,-404.6,-159.6,-402.0,-159.1,-399.3,-161.1,-400.1,-164.7,-394.3,-167.2,-388.1,-167.9,-382.4,-167.6,-377.9,-166.8,-373.2,-164.1,-369.5,-160.3,-366.7,-146.6,-389.4,-143.2,-391.7,-131.3,-409.0,-128.4,-413.2,-130.9,-415.6,-130.2,-416.7,-123.4,-427.6,-126.3,-429.6,-108.2,-457.7,-117.8,-463.3,-132.0,-440.3,-134.7,-439.6,-135.9,-437.5,-135.2,-434.9,-140.7,-425.2,-143.9,-424.3]],[0,75.5,104.0,[-285.8,-518.0,-291.7,-509.6,-293.3,-510.8,-299.4,-503.1,-289.0,-494.9,-286.7,-499.4,-277.6,-498.8,-268.8,-504.2,-274.7,-512.6,-275.7,-513.0]],[1,16.2,45.8,[-589.8,-159.3,-587.7,-131.9,-569.1,-133.8,-571.8,-161.3]],[3,4.8,26.5,[-76.4,607.4,-70.2,621.7,-69.4,625.2,-75.0,627.3,-75.4,634.2,-104.9,647.2,-98.2,661.5,-94.4,667.0,-88.9,679.1,-69.9,666.2,-63.1,654.8,-58.5,644.1,-52.7,639.2,-34.4,630.7,-19.3,628.3,-17.4,627.0,-16.2,625.4,-9.0,620.6,-25.8,583.8]],[5,-1.0,43.6,[-193.2,580.7,-184.5,600.4,-148.1,590.6,-151.5,578.0,-149.2,577.2,-152.6,564.5,-154.7,565.1,-158.4,552.2,-183.1,559.1,-182.5,561.9,-188.4,563.3,-188.9,564.4,-187.7,569.2,-194.8,570.9,-194.3,573.0,-195.4,573.3,-196.2,574.9,-195.6,576.4,-194.0,577.0,-192.9,578.0,-179.2,574.6,-176.5,585.8,-180.7,587.1,-183.3,579.2,-187.8,580.3]],[2,-13.5,17.5,[234.5,-107.2,202.2,-97.6,201.3,-100.9,98.7,-73.2,95.2,-72.0,92.9,-70.0,90.6,-66.8,89.8,-62.1,91.1,-58.2,93.3,-55.1,97.3,-52.7,102.4,-52.1,255.7,-96.3,253.5,-103.0,248.7,-101.7,247.9,-104.7,242.7,-103.5,241.7,-105.7,235.4,-104.0]],[0,25.4,72.0,[152.8,-205.2,153.0,-208.0,152.8,-210.9,152.3,-213.7,151.3,-216.3,150.1,-218.9,148.5,-221.3,146.7,-223.4,144.6,-225.4,142.7,-226.8,152.3,-239.6,145.8,-244.5,147.7,-247.0,136.7,-255.3,133.9,-257.4,135.9,-260.2,123.8,-270.0,121.9,-267.5,119.3,-269.5,121.2,-272.0,121.0,-273.9,100.9,-288.4,99.6,-288.6,98.0,-288.3,96.6,-285.8,94.5,-287.2,94.5,-288.6,93.4,-289.8,91.5,-290.0,89.8,-289.0,89.2,-287.3,89.5,-285.5,87.2,-282.0,70.1,-259.3,48.5,-230.7,46.4,-227.8,99.9,-187.5,98.2,-185.2,106.6,-178.9,107.4,-179.9,116.4,-191.9,118.0,-190.7,120.0,-189.5,123.0,-188.0,125.7,-187.1,128.5,-186.6,131.3,-186.4,134.1,-186.6,136.9,-187.1,139.6,-188.0,141.3,-188.8,142.2,-189.3,144.5,-190.8,146.7,-192.7,148.5,-194.9,150.1,-197.2,151.3,-199.8,152.3,-202.4]],[3,-13.5,40.5,[103.4,581.2,97.3,581.4,31.6,632.4,36.6,639.6,37.6,643.9,37.7,652.2,33.0,657.2,47.6,672.0,53.1,674.2,58.2,672.9,62.4,669.0,74.8,679.7,137.0,610.8]],[4,-0.2,28.9,[-408.4,479.4,-365.2,479.2,-365.3,460.2,-408.5,460.4]],[0,-7.5,15.5,[-390.7,124.1,-390.5,130.1,-393.5,130.3,-392.7,139.4,-382.9,139.4,-380.7,138.4,-379.7,135.0,-380.7,123.2,-382.3,123.4]],[1,37.9,77.9,[19.8,-339.3,16.5,-332.8,13.4,-327.1,6.8,-322.1,6.6,-320.6,7.0,-319.3,9.5,-316.6,12.0,-314.5,15.2,-312.8,17.6,-312.2,18.8,-312.7,19.9,-314.6,20.8,-316.2,20.3,-317.9,21.5,-320.8,25.0,-325.6,26.9,-327.5,29.0,-327.1,31.4,-329.2,32.1,-330.6,32.2,-331.7,31.3,-333.4,29.7,-335.2,28.1,-336.7,25.9,-338.2,23.3,-339.3,21.3,-339.8]],[3,35.3,76.3,[35.9,-327.4,32.6,-320.9,29.5,-315.1,22.8,-310.1,22.6,-308.7,23.0,-307.4,25.5,-304.6,28.1,-302.5,31.2,-300.8,33.7,-300.3,34.8,-300.8,35.9,-302.6,36.8,-304.2,36.3,-305.9,37.5,-308.8,41.1,-313.7,43.0,-315.6,45.1,-315.2,47.4,-317.3,48.1,-318.7,48.2,-319.8,47.3,-321.4,45.8,-323.3,44.2,-324.7,41.9,-326.2,39.3,-327.3,37.4,-327.8]],[4,33.5,75.5,[51.6,-315.4,48.3,-308.9,45.1,-303.2,38.5,-298.2,38.3,-296.8,38.7,-295.4,41.2,-292.7,43.7,-290.6,46.9,-288.9,49.4,-288.3,50.5,-288.8,51.6,-290.7,52.5,-292.3,52.0,-294.0,53.2,-296.9,56.7,-301.7,58.7,-303.6,60.8,-303.2,63.1,-305.3,63.8,-306.7,63.9,-307.8,63.1,-309.5,61.5,-311.3,59.9,-312.8,57.6,-314.3,55.0,-315.4,53.1,-315.9]],[5,32.4,74.4,[67.6,-303.5,64.3,-297.0,61.2,-291.2,54.5,-286.2,54.3,-284.8,54.7,-283.5,57.2,-280.7,59.8,-278.7,62.9,-276.9,65.4,-276.4,66.5,-276.9,67.7,-278.7,68.5,-280.3,68.0,-282.0,69.2,-285.0,72.9,-289.8,74.7,-291.7,76.8,-291.3,79.1,-293.4,79.9,-294.8,79.9,-295.9,79.1,-297.5,77.5,-299.4,75.9,-300.8,73.6,-302.3,71.0,-303.5,69.1,-303.9]],[2,37.2,100.2,[25.5,-281.2,22.2,-274.7,19.1,-268.9,12.5,-264.0,12.3,-262.5,12.7,-261.2,15.2,-258.4,17.7,-256.4,20.9,-254.6,23.3,-254.1,24.5,-254.6,25.6,-256.4,26.4,-258.1,26.0,-259.7,27.2,-262.7,30.7,-267.4,32.6,-269.4,34.7,-269.0,37.1,-271.1,37.8,-272.5,37.9,-273.6,37.0,-275.2,35.4,-277.1,33.8,-278.6,31.6,-280.0,29.0,-281.2,27.0,-281.7]],[2,35.8,84.8,[41.6,-269.2,38.3,-262.7,35.1,-257.0,28.5,-252.0,28.3,-250.6,28.7,-249.2,31.2,-246.5,33.7,-244.4,36.9,-242.7,39.4,-242.1,40.5,-242.6,41.6,-244.5,42.5,-246.1,42.0,-247.8,43.2,-250.7,46.8,-255.5,48.7,-257.4,50.8,-257.0,53.1,-259.1,53.8,-260.5,53.9,-261.6,53.1,-263.3,51.5,-265.1,49.9,-266.6,47.6,-268.1,45.0,-269.2,43.1,-269.7]],[3,4.2,40.2,[-77.7,579.5,-67.4,574.9,-70.1,568.7,-49.1,559.4,-45.8,566.7,-34.7,561.8,-38.9,552.6,-43.0,543.0,-85.5,561.9]],[4,11.5,28.0,[-603.5,574.7,-600.6,582.4,-585.6,576.8,-588.4,569.2]],[5,12.3,28.8,[-598.3,585.9,-596.1,592.2,-583.0,587.5,-585.2,581.2]],[0,14.0,30.5,[-590.4,601.8,-592.0,607.4,-580.1,610.9,-578.5,605.2]],[1,6.9,32.0,[-635.1,488.5,-596.8,509.6,-576.5,491.0,-565.7,478.6,-565.9,476.2,-576.3,471.8,-584.9,469.1,-605.2,461.4,-619.1,456.3,-623.9,465.4]],[3,6.7,43.5,[-200.0,670.7,-208.1,670.8,-201.5,686.1,-186.9,680.3,-183.8,687.3,-179.3,685.1,-176.7,684.0,-170.8,681.7,-173.4,676.2,-163.4,672.7,-154.7,668.8,-153.0,665.7,-137.7,653.8,-135.4,655.1,-129.6,652.1,-79.1,623.6,-79.7,620.7,-77.5,619.6,-77.9,617.2,-70.2,621.7,-76.4,607.4,-180.7,662.8]],[4,3.6,43.1,[-34.6,534.3,-32.7,538.6,-28.6,548.2,13.4,529.7,7.4,515.9,-28.9,531.9]],[5,2.6,19.1,[40.7,523.6,31.6,535.2,37.2,539.6,46.3,528.0]],[0,-13.5,15.8,[78.5,481.7,52.5,492.9,64.6,520.9,78.4,515.0,71.6,499.1,83.8,493.9]],[1,6.4,38.9,[-178.1,629.8,-172.3,641.3,-170.3,640.4,-165.7,650.4,-113.1,621.0,-75.2,601.8,-78.5,592.1,-94.2,595.5,-120.1,605.5,-124.1,607.0,-151.9,618.1]],[4,3.2,30.2,[-195.2,581.0,-208.3,586.6,-216.2,591.2,-216.3,592.3,-231.4,601.6,-229.0,606.5,-225.4,607.5,-210.4,605.2,-187.2,600.9]],[5,7.2,33.9,[-193.3,627.7,-189.2,627.0,-185.1,626.3,-185.6,623.5,-189.1,604.3,-197.3,605.8,-196.9,608.0]],[0,4.9,33.9,[-172.3,601.1,-167.3,617.8,-138.5,606.1,-138.3,604.7,-141.4,593.2,-151.6,596.7,-152.0,595.3]],[1,6.2,24.5,[-572.7,112.8,-582.5,121.5,-572.3,131.4,-563.1,123.3]],[3,5.0,41.0,[-82.8,-132.3,-85.7,-124.2,-85.7,-119.7,-85.4,-104.0,-96.9,-104.2,-96.5,-99.2,-96.9,-82.6,-71.7,-87.4,-55.8,-92.4,-56.8,-121.9]],[2,5.8,58.1,[-597.1,188.8,-600.9,193.3,-603.7,200.4,-600.9,203.7,-603.5,206.8,-601.5,208.5,-606.7,216.8,-605.5,231.2,-597.3,230.3,-597.3,222.9,-591.7,213.3,-580.8,198.9,-591.3,191.3,-592.3,192.6]],[0,12.5,61.0,[-3.9,-201.1,-25.2,-145.9,-41.2,-135.7,-80.7,-154.6,-87.4,-140.6,-80.8,-137.4,-79.3,-140.4,-45.0,-123.2,-27.7,-131.2,-17.2,-136.0,-8.4,-158.0,1.4,-184.0,16.0,-178.9,6.8,-154.4,10.2,-152.7,11.8,-157.2,15.0,-156.2,18.7,-158.5,22.5,-166.4,23.7,-170.3,30.0,-186.1,29.3,-188.3,14.6,-193.9]],[0,5.1,30.2,[-597.6,413.2,-595.7,419.3,-592.8,425.3,-584.9,423.0,-583.9,422.8,-584.8,419.4,-585.7,419.6,-587.8,411.1]],[2,6.1,61.8,[-524.6,56.2,-539.3,42.4,-561.4,66.1,-553.2,74.5,-549.2,78.6]],[3,4.3,29.4,[-606.5,347.1,-604.0,365.0,-594.7,363.5,-592.3,363.1,-595.2,345.2,-596.3,345.4]],[2,5.0,70.9,[-529.1,75.7,-551.1,94.6,-544.1,102.6,-532.3,91.7,-510.8,60.0,-513.1,56.8]],[0,8.1,34.6,[-93.6,-159.7,-101.8,-144.1,-104.2,-137.6,-108.1,-130.6,-110.3,-122.9,-95.6,-119.7,-93.7,-124.5,-85.7,-124.2,-82.8,-132.3,-80.8,-137.4,-87.4,-140.6,-80.7,-154.6,-88.0,-157.5]],[2,4.9,53.8,[-605.8,239.4,-600.8,276.5,-594.9,275.6,-581.9,255.3,-599.7,238.6]],[2,7.5,70.0,[-582.1,76.3,-602.2,82.2,-599.1,96.0,-608.0,101.0,-595.9,113.5,-567.7,95.7]],[3,4.6,29.7,[-590.0,387.5,-600.8,389.2,-600.2,395.6,-589.0,393.5]],[4,6.5,24.8,[-582.5,121.5,-592.7,130.1,-585.0,139.4,-582.8,141.9,-572.3,131.4]],[5,4.8,29.9,[-613.3,299.3,-610.0,320.0,-600.8,318.5,-604.2,297.8]],[0,6.7,31.8,[-156.7,-136.3,-151.9,-129.6,-145.8,-128.7,-146.8,-122.9,-130.5,-120.3,-127.6,-137.6,-120.2,-150.7,-109.3,-147.9,-102.9,-163.5,-118.9,-171.8,-123.7,-169.9,-143.9,-145.3]],[1,5.5,27.2,[-592.8,425.3,-587.2,432.2,-583.5,435.3,-581.0,434.7,-582.0,431.9,-584.9,423.0]],[3,4.4,29.5,[-604.0,365.0,-602.1,380.5,-591.8,378.7,-594.7,363.5]],[4,5.9,24.2,[-557.6,100.0,-567.4,108.3,-572.7,112.8,-563.1,123.3,-549.3,109.6]],[5,5.7,30.8,[-603.2,419.9,-608.2,417.6,-616.0,415.1,-619.3,413.9,-627.1,434.1,-563.3,457.1,-562.3,460.0,-558.3,457.8,-560.3,456.1,-560.6,454.5,-561.7,452.9,-586.6,441.0,-593.1,434.7]],[0,3.6,32.6,[-96.9,-104.2,-96.3,-114.6,-97.4,-114.9,-95.6,-119.7,-110.3,-122.9,-110.0,-116.5,-130.5,-120.3,-146.8,-122.9,-147.1,-108.5]],[1,8.8,41.3,[-603.0,18.8,-650.3,20.1,-650.0,36.1,-647.0,36.1,-647.1,40.5,-640.4,40.2,-640.3,46.5,-615.3,46.8,-615.8,40.5,-602.0,41.2,-602.5,30.0]],[3,4.7,29.8,[-600.2,395.6,-597.6,413.2,-587.8,411.1,-589.9,397.5,-585.0,396.6,-585.7,392.9,-589.0,393.5]],[4,6.9,35.4,[-603.0,140.6,-595.0,149.0,-585.0,139.4,-592.7,130.1]],[5,4.3,29.4,[-609.6,321.1,-606.5,347.1,-596.3,345.4,-597.1,335.5,-594.7,335.3,-595.7,330.9,-600.5,332.2,-601.7,328.9]],[0,5.3,47.4,[-579.7,162.9,-591.0,180.5,-584.1,185.5,-586.1,188.0,-578.5,193.7,-575.0,189.1,-572.9,190.9,-559.2,172.4,-570.0,162.8,-573.2,166.9]],[0,10.2,35.3,[-102.9,-163.5,-109.3,-147.9,-101.8,-144.1,-93.6,-159.7]],[3,5.9,31.0,[-579.7,437.5,-564.4,445.3,-563.2,445.4,-562.2,444.7,-562.0,443.5,-569.6,418.4,-580.5,421.8,-582.1,422.2,-579.3,431.2,-582.0,431.9,-581.0,434.7]],[5,4.1,29.2,[-587.8,315.8,-598.4,317.4,-595.7,330.9,-585.3,328.7]],[0,7.7,36.7,[-586.8,-30.6,-600.4,-20.5,-594.7,-13.3,-589.5,-6.7,-575.5,-16.9,-584.0,-27.3]],[1,10.6,44.5,[-592.3,-70.3,-583.8,-82.3,-594.8,-89.8,-600.8,-91.4,-606.8,-91.6,-612.8,-87.5,-615.4,-84.3,-630.5,-62.6,-630.5,-57.6,-618.6,-41.2,-606.9,-49.1,-614.1,-59.4,-604.9,-76.2,-602.7,-75.0,-601.2,-77.0]],[3,-2.7,23.3,[-471.6,122.4,-485.8,140.8,-483.8,144.8,-468.6,144.1,-469.6,130.5,-470.1,122.9]],[4,-6.9,18.2,[-428.6,123.4,-428.4,126.3,-428.6,140.7,-418.3,141.0,-418.6,123.2]],[5,19.5,42.5,[-488.0,-253.9,-493.8,-241.5,-491.8,-239.9,-484.5,-240.1,-475.5,-239.1,-470.6,-247.4]],[0,10.1,31.8,[-317.3,-219.9,-317.0,-214.4,-318.6,-214.3,-318.1,-207.2,-315.6,-207.4,-315.3,-202.2,-296.1,-203.5,-297.5,-225.2,-305.3,-224.7,-304.8,-217.8,-307.3,-217.6,-307.5,-220.6]],[1,48.1,81.8,[53.7,-589.5,47.4,-589.9,45.8,-586.9,27.5,-604.9,24.3,-598.6,21.8,-591.1,19.0,-583.6,15.5,-577.6,12.7,-572.9,3.1,-562.0,-5.6,-554.7,-4.2,-553.3,-1.5,-554.5,6.0,-556.5,16.9,-557.4,35.9,-555.1,37.3,-562.6,32.3,-567.2,24.1,-568.2,30.3,-574.3,33.2,-578.6,46.1,-569.1,53.8,-580.6,56.0,-578.2,52.2,-573.1,59.0,-567.0,55.7,-563.8,52.2,-565.2,43.6,-565.2,39.5,-559.5,39.2,-554.7,65.3,-552.1,67.5,-551.3,70.0,-551.4,71.8,-552.2,73.0,-554.0,73.4,-555.9,72.4,-558.7,69.9,-575.5]],[3,3.3,35.2,[-550.2,270.3,-551.6,258.7,-558.3,259.3,-558.5,254.5,-563.1,253.4,-573.6,269.6,-572.4,273.3]],[4,-0.1,39.8,[-451.1,-46.6,-476.8,-18.7,-480.3,-14.8,-470.2,-5.2,-440.4,-38.0]],[5,3.5,28.6,[-538.3,345.3,-558.1,350.4,-556.4,359.4,-536.2,355.5]],[0,11.4,41.6,[-590.0,-129.5,-595.0,-101.3,-582.7,-95.5,-579.2,-111.3,-571.3,-110.2,-564.5,-100.3,-554.6,-107.8,-566.9,-125.0]],[1,2.9,28.0,[-542.9,298.9,-553.7,300.2,-552.6,309.4,-552.2,312.5,-541.4,311.2]],[3,53.3,71.6,[-158.5,-417.1,-150.5,-428.0,-168.3,-439.5,-175.1,-430.0]],[2,6.2,103.7,[-258.8,-172.6,-258.7,-145.1,-257.9,-142.3,-254.3,-140.5,-254.7,-137.6,-231.7,-128.9,-230.4,-133.0,-228.4,-129.7,-225.4,-129.7,-222.7,-130.9,-220.9,-133.2,-220.0,-137.6,-220.6,-142.1,-211.0,-152.6,-210.2,-154.8,-217.2,-168.0,-220.2,-169.0,-222.2,-168.0,-224.1,-165.0,-234.0,-151.1,-241.7,-153.9,-243.1,-171.2,-246.1,-174.1,-248.6,-173.9]],[5,46.6,89.6,[-49.5,-324.6,-63.0,-293.2,-51.4,-288.4,-37.6,-319.6]],[0,1.2,26.3,[-509.4,200.3,-520.4,201.6,-518.9,213.8,-507.9,212.5]],[1,35.3,60.4,[-259.2,-455.6,-265.4,-449.4,-279.7,-433.9,-287.5,-425.3,-277.9,-419.8,-250.9,-447.9]],[3,35.5,60.5,[-330.8,-450.1,-336.2,-440.9,-326.1,-433.0,-313.9,-424.5,-307.5,-433.4,-316.6,-440.0,-318.4,-441.2]],[4,28.4,55.4,[-293.8,-409.1,-316.8,-385.2,-303.6,-372.5,-292.5,-384.5,-295.4,-387.4,-291.8,-392.8,-287.7,-391.0,-285.2,-392.0,-282.0,-389.0,-272.3,-398.7]],[5,71.8,96.9,[-225.4,-513.1,-231.8,-519.2,-231.1,-520.1,-234.7,-524.5,-264.6,-500.8,-255.3,-490.4,-239.1,-505.5,-236.9,-502.7]],[0,-2.6,36.1,[-459.1,29.7,-471.0,41.8,-455.9,56.7,-443.9,44.6]],[1,4.4,29.5,[-533.5,381.9,-536.2,381.3,-536.7,378.1,-548.8,380.0,-547.9,381.9,-544.5,397.3,-531.1,394.4,-531.6,393.4]],[3,-7.2,17.9,[-418.6,120.8,-418.6,123.2,-418.3,141.0,-413.5,140.9,-413.6,131.0,-413.8,120.6]],[4,3.0,28.1,[-522.1,336.6,-524.0,327.0,-524.6,323.8,-546.7,329.9,-546.1,333.2,-544.1,342.0]],[5,-7.2,14.5,[-304.1,-65.6,-304.1,-62.7,-304.0,-49.2,-288.7,-49.3,-288.7,-65.7]],[0,5.0,30.1,[-571.6,407.6,-582.7,410.2,-584.0,410.5,-580.5,421.8,-569.6,418.4]],[1,48.2,74.2,[18.6,-458.2,8.2,-439.3,20.0,-432.8,30.5,-451.7]],[3,3.5,28.6,[-568.2,302.7,-577.3,304.5,-575.9,314.0,-566.7,311.8]],[4,52.4,75.4,[-80.9,-490.7,-86.7,-483.0,-86.3,-479.0,-72.3,-468.0,-64.7,-478.0]],[5,20.6,37.1,[-125.5,-258.5,-126.0,-261.6,-130.0,-264.2,-139.7,-245.4,-136.8,-243.6,-132.5,-244.0,-127.1,-255.1]],[0,44.8,74.9,[69.4,-642.2,38.4,-612.6,50.6,-599.9,97.9,-645.0,86.4,-657.0,83.0,-660.6,66.6,-645.0]],[1,-1.7,30.8,[-484.6,274.4,-482.2,293.6,-449.7,289.6,-452.1,270.4]],[3,51.2,72.9,[-69.6,-424.9,-51.5,-416.7,-46.0,-429.0,-49.9,-430.1,-57.2,-431.4,-62.7,-430.1,-66.6,-428.7]],[4,20.1,49.1,[-473.6,-272.5,-473.6,-259.8,-470.2,-259.6,-470.4,-258.4,-464.1,-257.6,-463.8,-258.8,-460.1,-258.2,-458.5,-258.3,-457.1,-259.2,-456.3,-260.0,-455.8,-261.4,-455.8,-262.6,-460.2,-272.1,-469.6,-271.4,-469.8,-272.6]],[5,35.9,61.0,[-297.5,-441.6,-310.4,-425.0,-307.3,-422.1,-303.6,-420.0,-301.2,-419.6,-299.1,-420.4,-295.4,-424.7,-293.0,-427.1,-290.4,-429.7,-286.7,-433.4]],[0,31.5,73.9,[-54.5,-276.6,-58.0,-267.8,-56.1,-267.0,-34.7,-258.3,-32.5,-263.7,-29.4,-271.4,-32.4,-272.6,-27.1,-284.7,-40.5,-290.5,-47.4,-273.7]],[1,54.4,94.4,[-137.4,-476.1,-139.8,-472.5,-141.9,-473.9,-155.4,-454.0,-152.7,-452.1,-155.5,-448.0,-141.7,-438.7,-123.0,-466.3]],[3,51.7,87.7,[-32.8,-482.2,-33.1,-483.8,-36.6,-484.8,-39.5,-483.4,-46.3,-464.1,-44.2,-462.4,-40.6,-461.4,-32.2,-456.1,-24.6,-468.7,-33.2,-474.7,-34.0,-477.5]],[4,4.2,29.3,[-507.1,369.9,-516.5,371.4,-515.2,379.0,-505.9,377.5]],[5,-5.5,16.2,[-453.3,127.9,-452.4,142.9,-440.4,142.5,-440.6,132.1,-445.4,132.1,-445.4,127.3]],[0,8.8,40.7,[-178.1,-174.9,-170.2,-164.0,-167.7,-165.8,-158.8,-153.5,-146.3,-162.6,-163.1,-185.7]],[0,27.1,62.1,[203.1,-455.1,198.9,-458.0,184.4,-469.3,181.8,-466.1,169.3,-450.0,171.1,-448.7,142.4,-411.7,159.8,-398.4]],[3,0.1,32.0,[-486.3,121.9,-496.1,114.2,-505.9,126.5,-496.0,134.4]],[4,20.7,60.9,[-587.9,-187.2,-586.3,-168.0,-571.0,-170.6,-572.6,-186.8,-578.9,-196.1]],[5,3.8,28.9,[-536.9,359.7,-555.1,363.2,-553.9,369.4,-552.4,369.5,-549.4,368.9,-549.0,371.0,-539.7,369.3,-540.3,366.1,-536.3,365.4,-537.0,361.3]],[0,3.2,28.3,[-557.5,311.2,-556.8,316.3,-566.0,317.5,-565.3,322.8,-562.1,322.2,-551.0,321.3,-552.2,312.5,-552.6,309.4]],[1,-7.3,21.2,[-315.8,-72.3,-315.8,-55.9,-306.3,-55.9,-306.3,-62.7,-304.1,-62.7,-304.1,-65.6,-304.0,-72.3]],[3,31.3,74.0,[117.2,-556.6,101.9,-541.5,117.3,-525.9,122.2,-530.7,139.3,-513.5,140.9,-515.1,150.0,-506.0,157.2,-513.2,152.4,-518.0,173.8,-539.3,162.4,-550.7,145.0,-533.4,129.7,-548.9,127.3,-546.5]],[4,22.7,58.0,[-178.9,-367.7,-197.7,-358.3,-190.2,-343.2,-166.9,-354.5]],[5,17.9,60.9,[-412.9,-295.7,-404.7,-276.1,-386.1,-283.9,-394.4,-303.5]],[0,6.7,31.8,[-518.9,-107.8,-521.1,-104.3,-525.0,-106.8,-526.6,-104.1,-522.7,-101.7,-526.0,-96.5,-510.3,-86.6,-503.2,-98.0]],[1,2.1,27.2,[-475.6,351.5,-474.1,360.2,-462.0,357.9,-463.6,349.4]],[3,21.5,57.5,[-205.8,-323.6,-185.4,-306.9,-174.9,-316.0,-187.9,-332.5]],[4,2.0,33.6,[-302.1,-158.1,-322.4,-157.2,-321.5,-134.8,-267.5,-137.1,-269.3,-180.5,-303.2,-176.7]],[5,44.6,79.9,[89.3,-583.2,86.0,-578.0,83.3,-570.7,83.6,-561.8,85.5,-557.0,89.9,-555.9,103.2,-569.2]],[0,69.8,101.7,[-231.1,-493.1,-228.2,-496.5,-229.8,-499.9,-223.9,-506.2,-220.6,-502.9,-217.8,-504.2,-216.3,-506.7,-223.6,-514.7,-225.4,-513.1,-236.9,-502.7,-239.1,-500.3]],[1,-4.2,21.8,[-447.7,272.8,-446.4,285.1,-432.5,283.6,-433.8,271.3]],[2,4.3,112.2,[266.2,-547.0,265.3,-516.6,265.2,-511.3,276.6,-501.5,278.2,-481.3,292.5,-487.3,295.5,-485.9,295.2,-513.7,285.9,-513.7,287.2,-516.7,287.2,-546.7,279.6,-546.7]],[4,3.8,28.9,[-505.0,357.6,-503.6,373.6,-485.0,372.0,-486.3,357.1,-491.2,356.3]],[5,22.5,48.5,[-610.5,-168.6,-610.2,-164.3,-589.4,-167.8,-590.7,-183.4,-594.7,-183.0]],[0,-3.6,18.1,[-465.9,116.6,-470.5,121.4,-468.6,123.1,-468.0,128.2,-463.7,128.0,-463.9,125.7,-459.6,120.7]],[5,-7.5,31.2,[-259.4,-73.5,-259.4,-55.0,-256.0,-55.1,-255.8,-50.6,-257.2,-50.1,-255.9,-45.6,-238.7,-49.0,-239.2,-50.7,-233.9,-51.7,-233.1,-49.7,-182.7,-64.4,-184.4,-69.1,-218.0,-70.5,-245.3,-65.0,-245.8,-67.6,-242.5,-68.3,-242.5,-73.3]],[3,-4.7,20.4,[-465.9,116.6,-459.6,120.7,-456.7,122.6,-448.2,111.5,-446.7,112.9,-444.8,109.1,-454.2,101.4]],[4,18.0,47.0,[-390.7,-304.6,-385.4,-293.0,-370.6,-299.7,-375.9,-311.4]],[5,2.2,27.3,[-527.4,201.5,-534.7,211.5,-527.9,216.3,-522.9,216.6,-522.8,204.3]],[0,15.7,44.2,[-569.9,-162.6,-568.0,-146.9,-550.8,-147.7,-550.8,-149.1,-549.4,-149.1,-549.2,-160.8,-550.5,-160.6,-550.5,-164.0]],[1,4.1,29.2,[-565.4,371.2,-563.2,385.4,-550.1,383.2,-552.4,369.5,-553.9,369.4]],[3,3.5,28.6,[-565.8,332.9,-563.6,345.5,-557.9,344.2,-560.3,336.4,-560.7,332.1]],[4,31.8,79.4,[161.2,-604.5,152.8,-596.3,167.7,-580.8,171.2,-578.4,190.2,-562.0,199.1,-574.0,185.3,-585.5,181.0,-586.7]],[5,43.9,72.4,[-311.2,-483.2,-302.2,-476.7,-301.3,-475.8,-298.9,-479.0,-299.7,-480.1,-294.9,-487.0,-293.8,-485.9,-291.8,-489.5,-300.6,-496.2]],[0,23.9,60.2,[-317.5,-355.0,-314.1,-354.4,-301.7,-367.0,-317.7,-383.2,-318.8,-381.6,-320.1,-382.9,-323.4,-379.2,-323.0,-377.2,-330.1,-371.1,-329.7,-367.2]],[1,74.7,99.8,[-236.7,-542.2,-230.0,-534.5,-226.2,-539.4,-222.7,-539.4,-218.0,-543.8,-225.8,-550.2]],[3,16.3,58.0,[-127.9,-273.0,-160.8,-288.2,-186.0,-303.0,-208.5,-322.0,-213.5,-316.7,-232.2,-298.9,-243.6,-291.2,-231.6,-271.2,-221.5,-255.6,-206.7,-206.1,-193.9,-213.0,-207.9,-258.4,-212.9,-270.3,-224.6,-288.8,-216.2,-294.5,-207.8,-302.5,-192.2,-291.2,-194.2,-287.4,-143.1,-263.0,-138.1,-261.0,-134.6,-261.6]],[4,2.4,30.9,[-520.1,266.3,-521.0,259.7,-525.4,260.3,-526.0,256.6,-538.4,258.3,-539.1,252.8,-545.9,253.7,-544.8,261.6,-546.2,261.8,-545.4,267.4,-545.8,269.8]],[5,51.7,73.4,[-118.3,-422.0,-128.3,-407.0,-115.0,-398.1,-105.0,-413.1]],[0,4.1,29.2,[-585.3,328.7,-595.7,330.9,-594.7,335.3,-592.6,344.8,-582.6,342.6]],[1,-4.0,17.7,[-409.3,-70.6,-410.4,-68.2,-407.2,-65.6,-408.1,-63.8,-410.7,-65.4,-414.0,-61.1,-402.2,-51.2,-393.0,-58.7]],[3,4.6,29.7,[-500.0,386.4,-500.9,379.0,-505.5,380.0,-505.9,377.5,-515.2,379.0,-513.5,388.7]],[4,2.8,27.9,[-560.9,251.2,-551.2,253.2,-541.1,252.5,-537.3,242.3,-539.4,241.7,-552.3,238.2]],[5,26.5,69.5,[-337.6,-401.2,-353.1,-384.8,-343.0,-375.1,-327.4,-391.5]],[2,-5.9,60.0,[-412.5,-18.2,-424.8,5.0,-421.9,6.8,-425.9,13.9,-414.0,19.9,-402.5,9.4,-395.4,-6.0,-382.4,-17.5,-377.9,-30.8,-386.8,-38.0,-391.2,-34.2,-393.7,-36.8]],[1,3.7,28.8,[-558.1,350.4,-568.4,353.5,-566.6,361.4,-556.4,359.4]],[3,3.3,28.4,[-557.9,344.2,-544.1,342.0,-546.1,333.2,-560.3,336.4]],[4,39.7,58.0,[-307.5,-433.4,-292.3,-453.1,-293.1,-453.8,-305.3,-464.2,-313.2,-454.3,-309.1,-450.6,-316.6,-440.0]],[5,23.7,40.2,[-458.6,-299.8,-466.8,-295.2,-462.0,-286.2,-453.4,-290.6]],[0,19.2,49.7,[-622.5,-154.3,-622.6,-138.8,-613.5,-138.6,-613.8,-146.1,-611.1,-146.3,-611.3,-150.3,-600.6,-150.8,-600.1,-140.9,-589.0,-141.4,-589.8,-159.3,-618.0,-158.0,-617.9,-154.7]],[1,4.2,29.3,[-576.2,216.0,-579.0,220.0,-575.0,222.2,-577.4,226.1,-565.6,234.6,-561.1,226.8]],[3,-7.5,34.6,[-401.1,139.7,-392.7,139.4,-393.5,130.3,-390.5,130.1,-390.7,124.1,-382.3,123.4,-382.4,118.2,-401.5,119.0,-401.4,122.5]],[4,4.0,29.1,[-592.6,344.8,-589.3,362.1,-579.5,360.8,-582.6,342.6]],[2,14.0,87.8,[-498.6,-211.6,-481.0,-191.8,-466.2,-204.9,-478.0,-218.2,-481.5,-215.1,-487.3,-221.6]],[0,50.2,75.3,[-56.0,-396.0,-36.1,-388.7,-33.8,-390.6,-25.6,-410.1,-33.0,-413.2,-31.6,-416.5,-34.0,-418.9,-39.1,-420.8,-40.0,-418.4,-46.8,-420.9]],[1,-4.2,34.5,[-444.7,15.6,-457.7,27.9,-443.4,43.1,-440.2,42.8,-437.9,40.7,-439.1,39.4,-433.8,34.7,-433.1,36.3,-428.9,32.4]],[3,4.5,29.6,[-520.2,379.6,-533.5,381.9,-531.6,393.4,-518.5,391.2,-519.6,384.5,-520.9,384.0]],[4,2.2,27.3,[-496.7,312.8,-510.8,314.5,-510.5,316.9,-507.3,316.6,-506.5,323.5,-495.6,322.2]],[5,2.5,31.0,[-552.3,238.2,-539.4,241.7,-538.3,238.2,-535.6,238.5,-533.8,235.3,-534.8,234.0,-532.6,231.2,-534.2,230.4,-544.0,225.5]],[0,5.6,37.5,[-418.1,-149.9,-386.2,-148.4,-385.4,-165.2,-417.2,-166.8]],[1,4.2,29.3,[-579.5,360.8,-589.3,362.1,-591.5,362.4,-588.7,378.1,-576.5,376.3]],[3,3.5,28.6,[-566.7,311.8,-575.9,314.0,-573.8,324.5,-567.3,323.2,-565.3,322.8,-566.0,317.5]],[4,21.6,46.7,[-214.8,-381.6,-235.6,-353.0,-231.7,-326.2,-229.2,-325.1,-193.9,-340.3,-199.9,-356.3,-215.7,-349.4,-212.9,-339.6,-215.1,-339.1,-219.3,-346.9,-223.7,-345.6,-223.7,-351.0,-205.4,-359.6,-203.0,-364.6,-212.0,-382.1]],[5,-1.2,17.1,[-439.3,-72.9,-440.2,-56.7,-433.7,-50.6,-429.3,-55.2,-429.9,-72.9]],[0,22.4,45.4,[-412.3,-324.1,-409.8,-317.5,-407.7,-318.5,-405.5,-314.2,-400.1,-317.0,-396.8,-315.7,-395.3,-319.3,-397.7,-323.9,-396.6,-327.1,-402.6,-331.9,-405.0,-327.4]],[1,-6.6,18.5,[-423.2,63.5,-441.2,86.4,-430.9,93.3,-425.6,94.1,-422.9,96.3,-414.8,95.9,-405.0,71.0,-407.8,69.8,-421.1,64.3]],[3,3.7,39.0,[-552.9,209.7,-537.0,187.9,-549.7,178.7,-565.6,200.5]],[4,50.3,89.8,[24.3,-528.0,26.6,-525.9,13.4,-504.7,11.3,-506.0,-2.8,-490.1,-16.3,-487.0,-14.0,-472.7,-12.9,-470.9,-9.7,-471.5,-9.0,-467.7,-5.6,-468.1,-4.1,-465.0,2.9,-465.5,2.9,-469.3,6.4,-470.6,5.6,-473.8,9.2,-474.5,8.7,-477.8,10.2,-480.2,12.6,-479.0,37.6,-514.7,49.2,-518.3,52.2,-523.9,51.1,-534.2,39.5,-534.0,25.3,-531.0]],[5,4.3,29.4,[-591.0,296.0,-602.0,298.1,-598.4,317.4,-587.8,315.8]],[2,24.9,111.1,[-136.0,-304.7,-126.0,-294.2,-127.4,-292.2,-117.6,-281.3,-116.2,-282.5,-112.0,-277.6,-110.7,-278.6,-103.4,-270.8,-102.2,-272.8,-98.0,-267.5,-79.7,-284.1,-84.8,-289.0,-86.9,-286.3,-93.8,-293.8,-95.5,-292.6,-111.0,-309.0,-109.3,-310.4,-121.3,-324.8,-134.7,-312.7]],[1,7.8,40.3,[-596.6,-52.9,-617.4,-35.9,-609.6,-26.8,-588.2,-43.8]],[3,9.6,31.3,[-460.9,-195.2,-467.7,-189.5,-457.5,-177.5,-450.8,-183.2]],[4,2.2,23.9,[-521.1,149.0,-528.6,158.9,-519.5,165.7,-512.0,155.8]],[5,31.7,74.7,[168.8,-575.6,159.6,-564.5,177.6,-549.5,186.9,-560.5]],[0,19.4,35.9,[-440.6,-282.2,-435.6,-271.6,-426.1,-276.1,-431.0,-286.7]],[1,52.9,71.2,[-158.5,-417.1,-175.1,-430.0,-181.2,-421.5,-182.3,-416.8,-166.9,-405.6]],[3,3.6,28.7,[-579.7,291.3,-577.3,304.5,-568.2,302.7,-570.1,289.9]],[4,-7.5,17.6,[-401.4,122.5,-407.1,122.6,-406.6,130.5,-413.6,131.0,-413.5,140.9,-401.1,139.7]],[2,44.5,94.0,[54.3,-503.8,38.0,-486.8,61.3,-465.3,65.4,-462.9,69.1,-463.3,71.4,-465.9,73.3,-485.6]],[0,2.3,31.3,[-543.2,286.5,-538.5,313.5,-513.6,310.0,-514.6,302.5,-522.1,303.5,-523.4,296.4,-525.1,284.1]],[1,34.9,61.1,[137.6,-581.2,123.8,-567.6,145.9,-545.2,159.7,-558.7]],[3,44.1,72.6,[-302.2,-476.7,-311.2,-483.2,-315.3,-486.2,-319.4,-476.7,-307.1,-467.3]],[4,1.6,18.1,[-445.5,362.7,-454.5,363.7,-458.0,364.3,-456.7,374.7,-443.7,372.3]],[2,-7.5,58.4,[-391.6,49.9,-398.4,82.3,-380.6,86.1,-373.8,53.7]],[0,6.8,28.5,[-445.4,-181.9,-449.8,-174.8,-440.2,-168.9,-435.9,-176.0]],[1,17.7,39.4,[77.1,-188.6,57.8,-204.4,51.5,-196.0,52.4,-193.8,46.2,-188.6,42.8,-182.9,42.1,-174.9,40.0,-173.6,39.4,-171.3,39.5,-168.1,35.6,-168.2,36.7,-171.4,30.8,-172.1,29.9,-169.4,25.9,-170.0,23.7,-170.3,22.5,-166.4,28.2,-165.2,37.0,-164.4,37.6,-161.3,40.0,-161.3,39.3,-155.5,41.1,-152.7,42.6,-146.0,46.3,-134.1,69.8,-142.7,66.5,-153.5,62.0,-151.2,59.4,-158.6,61.5,-165.0,61.5,-176.5,66.3,-184.5,71.4,-180.5]],[3,67.4,92.5,[-210.4,-503.7,-220.0,-495.3,-221.5,-496.7,-230.8,-488.5,-229.8,-487.1,-244.4,-473.1,-247.8,-469.9,-249.7,-467.1,-249.9,-464.8,-249.2,-463.0,-246.6,-460.8,-244.5,-462.2,-203.9,-495.2]],[4,50.5,79.5,[-28.2,-444.9,-32.9,-435.0,-29.8,-430.7,-26.8,-430.9,-25.6,-428.7,-22.1,-427.1,-19.9,-425.9,-16.8,-426.1,-13.3,-430.3,-11.4,-437.4]],[5,19.6,42.6,[-455.1,-274.6,-449.5,-262.7,-447.3,-263.7,-439.2,-267.5,-444.8,-279.5,-453.3,-275.5]],[0,52.2,73.9,[-102.8,-458.2,-96.9,-454.6,-104.6,-442.7,-91.6,-433.8,-83.9,-444.4,-81.7,-449.2,-82.1,-453.6,-93.7,-463.4,-98.4,-463.2,-100.5,-461.6]],[1,51.0,72.7,[-158.0,-368.3,-151.9,-364.2,-148.3,-365.2,-132.5,-378.9,-144.3,-385.4]],[3,22.1,45.1,[-504.0,-260.9,-510.1,-248.7,-496.9,-242.1,-490.8,-254.3]],[2,4.8,53.7,[-555.4,133.7,-575.5,154.8,-568.8,160.4,-570.0,162.8,-559.2,172.4,-532.4,136.3,-543.3,129.8,-549.9,138.9]],[5,13.5,57.2,[-118.9,-202.2,-130.9,-210.9,-136.8,-203.4,-155.0,-218.2,-164.4,-208.1,-145.4,-187.5,-133.8,-180.2]],[0,17.5,47.1,[-331.2,-333.7,-323.0,-312.0,-306.2,-319.3,-311.2,-331.7,-318.8,-339.0]],[1,4.4,29.5,[-550.1,383.2,-563.2,385.4,-560.5,400.8,-544.5,397.3,-547.9,381.9]],[3,37.0,58.7,[-291.5,-450.6,-297.5,-441.6,-286.7,-433.4,-284.2,-437.0,-282.4,-438.6,-280.1,-441.7]],[4,1.7,26.8,[-525.1,284.1,-523.4,296.4,-509.8,294.6,-509.3,298.3,-499.1,296.4,-499.2,295.4,-501.1,281.8,-519.5,283.6]],[5,7.8,49.9,[-204.7,-151.2,-192.2,-154.6,-186.5,-158.5,-185.5,-156.3,-175.8,-162.3,-189.2,-181.8,-210.4,-166.8,-208.2,-164.2,-209.2,-161.3,-206.4,-157.7,-207.2,-155.0,-206.6,-153.2]],[0,24.0,53.0,[-398.4,-339.0,-397.4,-335.9,-399.7,-333.8,-391.0,-324.6,-369.6,-345.0,-372.3,-347.8,-378.0,-353.3,-382.6,-348.4,-385.4,-347.4,-389.0,-348.5]],[1,4.5,36.4,[-360.5,-148.5,-330.7,-149.4,-331.5,-173.8,-361.2,-172.8]],[0,25.4,62.4,[145.5,-476.7,150.1,-473.4,146.4,-468.2,151.4,-464.6,153.7,-467.9,159.8,-464.1,168.2,-475.7,188.4,-504.1,201.1,-495.2,182.3,-470.7,184.4,-469.3,198.9,-458.0,203.3,-464.0,216.0,-481.5,228.6,-498.7,227.4,-505.0,188.4,-529.5,181.9,-527.9]],[4,38.0,65.8,[-330.8,-450.1,-318.4,-441.2,-315.0,-447.2,-317.7,-449.8,-315.7,-454.8,-325.2,-459.9]],[5,23.5,40.0,[-458.6,-299.8,-453.4,-290.6,-445.5,-295.0,-450.7,-304.2]],[0,-3.1,25.9,[-410.5,330.6,-443.4,336.3,-438.0,368.2,-405.1,362.6,-405.8,358.0,-407.1,352.4,-408.7,345.6]],[1,5.3,50.8,[-495.3,-91.2,-504.7,-77.2,-484.5,-64.5,-481.0,-63.7,-478.9,-66.1,-477.0,-69.1,-476.9,-74.2,-477.3,-77.8]],[3,42.7,71.2,[-325.2,-459.9,-315.7,-454.8,-307.1,-467.3,-319.4,-476.7,-321.5,-468.8]],[4,51.0,76.1,[-82.8,-407.8,-61.0,-397.5,-52.7,-414.9,-74.5,-425.2]],[5,11.3,33.0,[-454.6,-216.1,-454.6,-209.0,-450.7,-204.1,-438.5,-205.3,-435.3,-206.1,-439.9,-217.9]],[0,1.1,26.2,[-508.1,212.6,-521.9,214.4,-520.0,228.4,-506.3,226.6]],[1,51.4,83.3,[-139.8,-391.1,-126.6,-380.7,-115.5,-394.8,-128.7,-405.2]],[3,71.6,96.7,[-264.6,-500.8,-281.3,-488.0,-274.8,-483.8,-271.5,-481.6,-267.7,-478.4,-255.3,-490.4]],[4,4.6,29.7,[-485.0,372.0,-501.5,374.0,-500.9,379.0,-500.0,386.4,-483.5,384.3]],[5,36.1,57.8,[150.1,-596.6,140.2,-587.1,156.3,-570.5,161.5,-575.5,160.0,-577.1,164.6,-581.6]],[0,50.9,79.9,[-21.2,-465.5,-23.6,-457.8,-25.7,-458.6,-29.4,-450.3,-8.6,-440.9,-3.1,-453.1]],[1,68.5,93.6,[-272.5,-476.8,-278.3,-467.6,-264.0,-458.0,-259.6,-463.8,-258.3,-466.3,-259.9,-467.3]],[2,24.6,103.5,[-193.5,-411.0,-205.6,-392.7,-206.5,-383.9,-201.8,-371.5,-187.3,-378.0,-189.5,-385.6,-181.1,-401.6]],[2,3.8,52.7,[-529.3,105.9,-543.3,129.8,-532.4,136.3,-528.6,138.5,-514.6,114.6]],[5,8.4,33.5,[-414.0,-227.4,-407.4,-213.3,-390.6,-221.2,-373.2,-229.2,-379.8,-243.3]],[0,3.8,28.9,[-524.6,355.7,-531.7,357.1,-530.3,360.2,-537.0,361.3,-536.3,365.4,-533.5,381.9,-520.2,379.6]],[2,25.8,113.0,[-22.8,-259.8,-35.9,-223.3,-16.1,-216.3,-3.0,-252.8]],[0,26.8,60.8,[197.7,-550.7,189.2,-537.8,202.5,-529.0,211.0,-541.9]],[4,13.5,42.0,[-567.4,-144.6,-565.7,-130.1,-550.6,-128.7,-545.4,-131.1,-548.4,-145.9]],[5,3.2,28.3,[-562.1,322.2,-560.7,332.1,-546.7,329.9,-548.2,320.6,-551.0,321.3]],[0,22.1,51.1,[-172.9,-323.1,-164.7,-311.5,-167.6,-306.4,-165.2,-301.3,-158.2,-300.1,-148.5,-316.3,-144.8,-324.3,-154.5,-337.9,-156.3,-337.9,-163.9,-337.8,-168.2,-331.5]],[1,0.7,26.7,[-445.5,362.7,-447.9,345.8,-457.3,348.3,-454.5,363.7]],[3,27.6,54.8,[-234.3,-442.9,-261.8,-404.2,-259.8,-402.8,-237.6,-387.0,-217.1,-415.9,-218.3,-417.6,-211.8,-426.9]],[4,16.4,39.4,[-467.4,-246.8,-468.1,-233.6,-447.2,-232.5,-446.5,-245.6]],[5,4.4,29.5,[-586.6,229.4,-575.7,246.7,-565.6,234.6,-577.4,226.1,-581.6,223.9]],[0,42.6,71.6,[104.6,-639.2,79.1,-613.8,91.6,-601.3,98.6,-608.3,99.8,-606.3,118.7,-625.2]],[1,13.5,39.4,[-440.7,-248.6,-433.7,-233.1,-431.8,-233.8,-404.8,-243.9,-413.7,-260.3,-438.9,-249.4]],[3,0.8,25.9,[-494.1,75.9,-503.9,86.1,-498.6,92.1,-504.1,98.9,-503.5,106.7,-499.1,110.5,-488.5,98.1,-494.1,93.6,-484.1,84.0,-491.1,77.9]],[4,47.6,76.6,[36.6,-482.7,28.2,-472.4,42.6,-459.1,51.3,-469.8]],[5,7.0,52.5,[-560.3,-95.1,-567.6,-86.6,-534.7,-57.9,-523.0,-71.3,-527.2,-75.0,-525.8,-76.6,-538.3,-87.5,-544.0,-81.0]],[0,2.4,27.5,[-495.6,322.2,-506.5,323.5,-506.5,324.6,-509.1,325.1,-507.5,333.0,-494.5,330.4]],[1,2.4,27.5,[-535.8,213.5,-544.0,225.5,-534.2,230.4,-528.3,222.5,-530.3,220.6,-528.8,218.0]],[3,-1.1,15.4,[-425.2,-88.8,-425.7,-77.5,-424.9,-73.5,-422.2,-75.9,-418.6,-79.5]],[4,-5.1,16.6,[-424.1,40.9,-457.1,75.2,-451.4,81.0,-418.3,46.5]],[5,4.4,29.5,[-576.5,376.3,-588.7,378.1,-585.7,392.9,-574.2,390.7]],[0,2.9,28.0,[-555.5,288.0,-553.7,300.2,-542.9,298.9,-545.1,286.5]],[2,-7.5,51.6,[-388.1,330.3,-360.7,324.7,-352.5,323.0,-364.6,263.7,-400.2,270.9]],[3,32.6,65.8,[174.4,-619.2,163.0,-606.7,183.6,-588.5,199.1,-576.4,204.6,-580.3,204.7,-587.0,202.8,-592.9,193.2,-611.4]],[4,41.1,83.2,[98.1,-586.4,98.7,-582.8,105.5,-574.6,108.5,-574.3,144.5,-609.3,144.5,-612.5,140.5,-616.4,138.0,-616.4,134.8,-620.1,132.4,-620.0]],[5,7.9,33.0,[-390.6,-221.2,-383.3,-205.2,-377.8,-207.9,-363.3,-214.9,-366.2,-222.4,-369.4,-220.9,-373.2,-229.2]],[0,1.5,23.2,[-515.5,183.2,-526.5,198.9,-522.6,201.4,-509.5,199.8,-511.4,184.3]],[1,-6.3,15.4,[-431.6,102.4,-443.2,117.2,-440.7,119.0,-426.2,119.6,-426.1,106.4]],[3,8.5,33.6,[-434.7,-209.0,-428.4,-195.8,-426.5,-191.8,-405.4,-201.8,-411.8,-215.2,-418.1,-212.3,-418.9,-214.0,-428.6,-209.4,-429.6,-211.4]],[4,43.9,83.4,[76.2,-604.3,60.9,-590.5,73.2,-579.4,87.4,-593.8]],[5,1.2,29.7,[-507.2,128.3,-518.8,144.4,-508.3,151.9,-496.7,135.8]],[0,3.2,28.3,[-570.1,289.9,-568.2,302.7,-553.7,300.2,-555.5,288.0]],[1,69.7,94.8,[-245.2,-479.2,-254.2,-487.8,-255.6,-489.1,-264.0,-480.9,-263.5,-480.0,-266.7,-477.5,-255.5,-468.1]],[3,-7.1,26.2,[-281.3,-82.6,-281.4,-70.3,-279.7,-70.3,-279.7,-68.3,-271.2,-68.3,-271.2,-62.7,-281.9,-62.7,-281.9,-44.0,-261.0,-44.0,-261.0,-62.7,-264.2,-62.7,-264.2,-68.3,-262.3,-67.7,-262.2,-69.6,-259.9,-69.7,-260.0,-77.9,-264.9,-78.0,-264.8,-81.1,-268.6,-84.6,-274.5,-84.6,-274.5,-82.6]],[4,2.8,27.9,[-507.5,333.0,-509.1,325.1,-516.8,326.4,-517.0,324.8,-524.0,327.0,-522.1,336.6]],[5,36.2,80.0,[142.7,-500.5,125.3,-513.1,89.4,-463.3,92.2,-461.4,90.5,-459.1,93.5,-456.9,91.6,-454.2,103.3,-445.8]],[0,29.4,52.4,[-332.6,-413.1,-339.1,-405.5,-322.8,-391.5,-316.3,-399.1]],[1,9.8,34.9,[-544.2,-128.8,-551.2,-122.4,-538.8,-108.9,-531.9,-115.3]],[3,4.6,29.7,[-574.2,390.7,-585.7,392.9,-585.0,396.6,-582.7,410.2,-571.6,407.6]],[2,60.5,182.1,[-182.3,-456.4,-176.5,-455.1,-163.3,-464.6,-169.5,-474.0,-165.0,-488.2,-170.4,-494.5,-180.8,-495.2,-190.7,-493.5,-194.3,-483.0,-207.5,-480.9,-209.3,-471.0,-194.6,-467.1,-195.0,-463.6,-187.3,-463.7]],[5,1.3,27.3,[-477.6,339.7,-475.6,351.5,-463.6,349.4,-457.3,348.3,-459.4,336.5]],[0,12.7,31.0,[-292.4,-223.4,-290.5,-208.0,-288.0,-208.3,-287.5,-204.2,-277.7,-205.4,-278.2,-209.0,-272.1,-209.8,-273.2,-219.3,-277.6,-218.8,-278.4,-225.1]],[1,-3.5,29.6,[-341.2,-112.6,-346.3,-111.4,-346.2,-100.8,-356.9,-99.2,-354.3,-86.2,-335.2,-89.1,-336.5,-98.4,-335.2,-99.0,-334.3,-101.6,-340.8,-102.8,-340.8,-109.3,-331.6,-109.9,-331.1,-107.3,-319.6,-109.9,-320.3,-112.8,-311.7,-113.8,-308.7,-94.1,-289.6,-99.6,-288.4,-103.4,-302.3,-109.9,-308.9,-113.0,-310.6,-121.5,-317.7,-125.9,-322.6,-129.6,-328.6,-131.8,-334.3,-130.6,-338.6,-127.4,-341.8,-121.5]],[3,74.9,100.0,[-248.1,-534.2,-240.8,-524.7,-230.0,-534.5,-236.7,-542.2]],[4,-0.3,39.2,[-479.2,306.2,-475.9,331.2,-454.2,328.3,-457.6,303.3]],[5,-5.4,16.3,[-452.6,99.5,-441.4,108.9,-433.0,98.7,-444.4,89.6]],[0,-2.2,23.8,[-418.6,-79.5,-422.2,-75.9,-424.9,-73.5,-425.5,-68.4,-424.1,-67.0,-423.8,-64.4,-417.0,-59.5,-412.2,-66.4,-412.3,-72.9]],[1,31.1,63.6,[-63.0,-293.2,-77.2,-262.6,-60.7,-255.6,-56.7,-265.0,-63.0,-267.7,-58.0,-279.4,-56.3,-278.7,-51.4,-288.4]],[3,4.0,29.1,[-558.8,224.2,-553.1,214.1,-567.7,204.0,-574.3,212.8]],[4,44.6,84.1,[-40.5,-290.5,-27.1,-284.7,-16.9,-308.3,-32.8,-315.1,-43.0,-291.6]],[5,30.8,59.8,[-330.9,-415.8,-314.8,-401.4,-309.7,-408.0,-310.8,-412.7,-323.9,-418.4,-329.4,-419.2]],[0,10.1,40.1,[-351.1,-251.4,-337.8,-224.1,-320.4,-232.5,-326.2,-244.3,-269.9,-271.8,-277.5,-287.4]],[1,-3.9,17.8,[-468.6,144.1,-454.6,143.0,-455.1,126.2,-462.8,126.4,-462.8,130.0,-468.2,130.3,-469.6,130.5]],[3,-1.5,33.8,[-477.9,91.3,-493.9,111.6,-484.0,119.4,-468.0,99.1]],[4,0.9,23.9,[-438.7,-96.4,-438.8,-94.1,-439.0,-85.4,-435.8,-85.4,-436.1,-76.5,-427.7,-75.9,-427.1,-92.9,-433.1,-93.2,-433.0,-96.1]],[5,52.4,78.4,[-79.0,-493.7,-62.5,-482.0,-57.0,-489.8,-73.5,-501.5]],[2,16.7,45.7,[-372.2,-315.8,-362.5,-293.5,-325.3,-309.8,-335.1,-332.0]],[1,3.9,29.0,[-566.6,361.4,-565.4,371.2,-553.9,369.4,-555.1,363.2,-556.4,359.4]],[1,27.3,64.3,[210.6,-567.4,197.7,-550.7,211.0,-541.9,222.8,-559.5]],[4,1.8,26.9,[-499.1,296.4,-509.3,298.3,-512.5,298.7,-510.8,314.5,-496.7,312.8]],[5,15.4,57.5,[-243.4,-253.7,-279.8,-240.3,-275.7,-229.1,-271.9,-218.0,-269.6,-210.5,-266.4,-199.3,-263.2,-196.2,-248.9,-198.2,-246.7,-200.5,-257.4,-231.1,-237.7,-238.1]],[0,-6.4,18.7,[-440.4,127.3,-440.6,132.1,-440.4,142.5,-428.6,142.9,-428.6,140.7,-428.4,126.3]],[1,4.4,36.3,[-382.0,-167.8,-382.4,-145.3,-363.5,-145.0,-363.2,-167.4]],[3,6.3,41.6,[-498.2,-66.5,-504.7,-60.8,-505.1,-63.9,-509.8,-62.0,-509.4,-59.2,-517.3,-60.2,-522.4,-49.7,-522.1,-46.6,-516.8,-44.2,-504.8,-44.0,-497.1,-47.5,-488.0,-53.7,-486.7,-55.3,-486.7,-58.6,-488.7,-60.4,-492.1,-62.6]],[4,23.6,63.1,[-356.8,-375.4,-378.0,-353.3,-372.3,-347.8,-370.6,-349.7,-362.0,-341.5,-354.5,-349.4,-342.6,-361.8]],[5,-7.4,24.5,[-334.6,-67.8,-334.5,-56.8,-333.4,-56.8,-333.4,-48.3,-323.7,-48.4,-323.8,-57.1,-319.2,-57.1,-319.4,-69.5,-329.5,-69.4]],[0,1.5,18.0,[-463.6,349.4,-462.0,357.9,-461.6,360.4,-458.8,359.9,-458.0,364.3,-454.5,363.7,-457.3,348.3]],[1,74.9,91.4,[-253.1,-531.0,-245.1,-522.2,-240.8,-524.7,-248.1,-534.2]],[3,1.4,29.9,[-508.5,228.0,-525.7,230.5,-525.4,232.9,-521.3,232.3,-519.8,242.5,-513.6,241.6,-513.3,243.7,-506.3,242.7]],[4,74.9,100.0,[-268.8,-504.2,-256.9,-512.8,-263.7,-522.6,-275.7,-513.0,-274.7,-512.6]],[5,18.5,61.5,[-104.8,-231.7,-110.4,-234.2,-115.0,-234.4,-119.9,-223.7,-123.1,-225.1,-127.0,-216.6,-125.5,-215.9,-127.9,-210.9,-116.8,-205.8]],[0,-3.0,28.9,[-426.0,-64.0,-426.4,-58.5,-423.6,-48.6,-414.4,-50.4,-415.4,-56.5,-417.0,-59.5,-423.8,-64.4]],[1,52.0,73.7,[-106.2,-440.5,-115.0,-425.9,-102.5,-417.3,-92.8,-431.5]],[3,3.3,35.2,[-491.2,356.3,-492.5,348.1,-490.1,347.7,-491.3,340.4,-514.4,344.0,-512.0,359.6,-505.0,357.6]],[4,41.4,66.5,[-287.1,-488.1,-305.3,-464.2,-293.1,-453.8,-275.4,-479.0]],[5,45.7,84.4,[57.4,-505.6,74.3,-487.0,77.9,-487.6,93.4,-514.1,93.9,-520.1,83.4,-531.7,79.7,-528.0]],[0,2.9,34.8,[-535.1,159.1,-540.9,166.9,-526.5,174.6,-521.6,168.0,-524.1,166.8]],[1,67.5,92.6,[-181.6,-512.5,-188.2,-521.0,-210.4,-503.7,-203.9,-495.2]],[3,19.1,35.6,[-427.6,-287.9,-423.2,-278.5,-411.8,-283.8,-416.2,-293.2]],[4,4.6,30.6,[-218.3,-135.5,-212.3,-121.0,-196.3,-127.7,-202.3,-142.2]],[5,3.4,28.5,[-524.6,355.7,-527.1,343.0,-538.3,345.3,-536.2,355.5,-536.9,359.7,-531.7,357.1]],[0,3.5,28.6,[-573.8,324.5,-569.8,346.7,-563.6,345.5,-565.8,332.9,-567.3,323.2]],[1,74.8,99.9,[-263.7,-522.6,-256.9,-512.8,-245.1,-522.2,-253.1,-531.0]],[3,2.4,31.4,[-456.7,374.7,-458.0,364.3,-458.8,359.9,-461.6,360.4,-473.1,362.3,-470.9,377.0]],[4,-7.5,9.0,[-390.0,43.1,-391.6,49.9,-373.8,53.7,-372.0,55.3,-370.2,47.7]],[5,51.4,77.4,[-49.3,-457.5,-49.3,-450.2,-47.6,-444.9,-44.9,-440.5,-36.6,-433.6,-29.0,-445.9,-45.8,-457.5]],[0,23.4,39.9,[-448.2,-305.8,-443.9,-297.4,-435.9,-301.5,-440.2,-309.9]],[1,6.7,28.4,[-434.6,-175.7,-440.7,-165.4,-435.1,-164.6,-430.0,-161.5,-428.0,-158.7,-425.3,-157.3,-423.0,-157.7,-421.7,-159.1,-420.9,-163.0,-420.9,-171.1]],[3,69.5,94.6,[-231.1,-493.1,-239.1,-500.3,-241.2,-502.1,-254.2,-487.8,-245.2,-479.2,-243.8,-478.3]],[4,1.3,29.8,[-506.5,243.6,-514.6,244.6,-512.9,258.2,-520.4,259.1,-519.6,265.4,-504.1,263.5]],[5,13.1,36.1,[-382.5,-276.0,-378.8,-268.5,-375.9,-269.9,-373.5,-265.3,-356.5,-273.9,-362.6,-286.0]],[2,6.9,59.2,[-510.8,-25.3,-515.1,-25.3,-521.2,-27.7,-527.8,-19.7,-534.7,-11.4,-532.2,-2.9,-526.6,-1.6,-510.8,-18.6]],[1,8.5,25.0,[-349.3,-231.0,-354.1,-228.6,-350.9,-221.1,-345.8,-223.7]],[3,7.8,36.3,[-338.0,-210.2,-344.9,-206.5,-342.6,-202.2,-347.1,-199.8,-345.8,-197.3,-343.1,-198.8,-339.5,-192.1,-340.3,-189.8,-338.6,-189.1,-339.6,-186.4,-337.4,-185.6,-335.6,-186.7,-336.2,-189.0,-328.8,-193.0]],[4,-0.5,21.2,[-361.2,-131.9,-359.9,-117.4,-347.9,-118.4,-349.1,-132.9]],[5,11.9,40.9,[-346.1,-290.0,-340.4,-277.9,-327.6,-284.0,-330.2,-289.4,-328.4,-290.2,-331.6,-296.9]],[0,8.4,30.1,[-376.3,-243.5,-368.4,-228.0,-361.3,-231.6,-358.6,-226.3,-354.1,-228.6,-349.3,-231.0,-359.9,-251.8]],[1,8.3,50.4,[-345.0,-224.2,-345.8,-223.7,-350.9,-221.1,-363.3,-214.9,-356.2,-201.0,-344.9,-206.5,-338.0,-210.2]],[3,13.9,49.9,[-317.8,-304.7,-311.5,-290.9,-289.8,-300.8,-296.1,-314.6]],[4,8.4,33.5,[-615.2,56.4,-615.2,68.3,-612.9,73.2,-599.3,68.3,-603.9,53.4,-609.5,54.9]],[2,7.9,56.8,[-586.4,34.4,-580.1,28.9,-578.9,29.0,-587.6,17.3,-590.3,13.4,-597.1,14.2,-597.9,17.9]],[0,5.0,40.3,[-503.9,7.0,-528.8,33.1,-531.7,41.4,-525.9,46.4,-520.5,48.6,-496.0,19.5,-496.0,13.1]],[1,16.0,54.1,[-108.0,-190.5,-96.3,-180.9,-46.3,-161.2,-48.5,-155.4,-39.4,-151.8,-35.4,-153.4,-33.8,-160.3,-30.4,-161.4,-18.3,-196.5,-17.0,-198.3,-16.8,-200.3,-17.4,-201.9,-18.6,-203.3,-20.4,-204.0,-22.9,-204.0,-24.6,-203.4,-82.5,-224.6,-83.7,-227.2,-86.3,-228.8,-90.0,-228.8,-93.0,-227.3,-94.4,-224.7,-94.1,-221.6]],[3,13.7,39.7,[-407.5,-264.0,-402.6,-252.6,-384.0,-260.6,-388.9,-272.0]],[2,7.3,59.6,[-578.3,8.8,-571.5,21.1,-565.2,16.3,-553.6,12.0,-550.7,15.2,-541.7,8.5,-533.2,2.2,-548.6,-18.9,-562.9,-8.2,-561.1,-5.3,-567.5,-2.4,-566.9,0.6,-572.1,2.4]],[5,8.3,50.4,[-610.2,111.2,-613.0,115.0,-614.4,113.7,-625.6,127.2,-625.8,129.5,-629.0,132.3,-628.9,135.1,-635.5,134.4,-638.9,153.2,-629.8,156.0,-630.3,158.5,-622.4,160.5,-618.5,141.3,-600.1,122.3,-606.1,115.0]],[0,12.6,29.1,[-360.0,-285.3,-354.9,-274.3,-344.7,-279.0,-349.6,-289.5]],[1,4.6,38.0,[289.5,-549.3,290.3,-532.4,298.4,-532.8,299.1,-516.3,309.8,-516.7,308.5,-545.1,308.3,-550.2]],[3,22.0,47.1,[-576.2,-197.4,-570.9,-188.1,-561.9,-191.5,-569.1,-203.8]],[4,18.6,44.3,[-569.9,-185.8,-568.4,-172.7,-565.8,-171.0,-548.6,-172.6,-549.2,-175.7,-547.1,-176.5,-557.5,-193.8,-559.5,-189.4,-562.3,-187.1,-565.9,-186.3]],[5,10.7,73.7,[273.4,-596.5,300.5,-595.3,300.9,-604.6,301.4,-617.7,301.6,-622.8,274.5,-623.9]],[0,29.7,58.7,[235.1,-576.3,239.4,-575.5,242.7,-579.0,245.4,-582.4,247.8,-597.3,242.2,-602.1,227.7,-603.1,223.4,-599.8,221.4,-586.1,227.7,-580.1,231.7,-584.2,237.7,-582.4]],[1,7.7,59.3,[272.7,-578.4,271.2,-556.6,305.8,-554.3,307.3,-576.0]],[3,-0.3,28.7,[-394.9,-99.8,-399.7,-103.8,-398.4,-105.3,-404.4,-110.0,-413.2,-116.5,-419.5,-119.8,-422.3,-116.8,-418.7,-113.8,-413.8,-106.9,-406.9,-91.1,-404.5,-89.3,-402.8,-91.5,-405.7,-93.7,-406.7,-96.7,-405.3,-98.5,-403.1,-99.6,-398.1,-95.7]],[4,4.0,20.5,[-43.0,543.0,-38.9,552.6,-34.1,550.5,-28.6,548.2,-32.7,538.6,-38.5,541.1]],[5,3.3,46.3,[-20.2,579.9,-11.3,598.6,-2.9,616.3,14.5,601.1,4.3,589.5,28.8,567.4,23.1,561.2]],[0,15.7,46.7,[-400.0,577.1,-403.1,583.3,-399.6,584.9,-398.5,585.4,-385.7,591.4,-381.2,593.5,-381.8,595.6,-380.2,596.1,-375.3,597.4,-369.8,598.9,-365.0,587.3,-367.8,586.0,-364.8,580.8,-372.6,578.6,-373.2,580.3,-374.2,584.0,-375.4,586.4,-386.3,581.8,-389.6,580.5]],[3,8.0,33.1,[-600.8,53.1,-597.1,66.9,-583.1,61.7,-592.0,48.6,-596.5,50.9]],[4,-2.8,35.9,[-452.5,237.5,-487.9,241.6,-486.0,260.9,-450.8,257.9,-451.8,245.2]],[5,6.9,38.8,[-563.7,27.8,-554.6,35.6,-544.3,23.7,-545.0,23.1,-545.7,22.5]],[0,7.4,35.9,[-566.5,48.9,-556.8,37.6,-568.0,27.9,-573.4,34.1,-577.8,39.3]],[1,7.6,29.3,[-588.9,47.3,-580.5,59.6,-569.5,50.9,-579.7,41.4]],[4,63.0,102.5,[-76.8,-562.2,-60.7,-580.6,-59.9,-581.4,-68.9,-594.2,-73.4,-590.4,-82.9,-579.6,-85.0,-577.3,-84.9,-574.7,-82.4,-572.3,-84.8,-569.3]],[0,49.1,65.6,[-570.6,-393.1,-570.4,-389.5,-570.7,-389.5,-570.4,-386.2,-567.4,-386.4,-567.3,-385.7,-558.6,-386.5,-559.0,-390.6,-557.8,-390.7,-558.2,-394.3]],[3,84.8,110.8,[-256.9,-593.0,-263.5,-596.7,-266.3,-598.3,-272.6,-587.3,-268.0,-584.9,-266.8,-584.3,-265.8,-583.5,-264.7,-582.4,-255.2,-588.1,-253.4,-591.0]],[4,33.5,50.0,[-413.6,-389.3,-414.2,-389.8,-416.6,-392.2,-421.2,-396.5,-428.4,-389.0,-426.7,-387.3,-424.3,-389.8,-425.0,-390.5,-423.6,-392.0,-417.0,-385.6]],[1,38.3,71.6,[-602.9,-286.4,-603.6,-294.4,-613.0,-295.9,-615.9,-291.3,-621.2,-294.8,-631.0,-279.9,-630.5,-278.2,-619.7,-273.7,-616.8,-278.3,-611.6,-286.3,-602.4,-280.6]],[0,68.7,97.7,[-86.3,-605.9,-86.8,-606.9,-99.1,-619.3,-100.2,-619.8,-101.4,-620.2,-110.9,-609.5,-103.7,-598.6,-103.1,-597.6,-87.6,-602.2,-86.1,-603.4,-86.0,-604.7]],[1,55.6,92.3,[-32.1,-618.4,-33.0,-619.7,-36.8,-617.0,-50.5,-607.4,-62.1,-599.0,-65.9,-596.2,-33.2,-552.5,-29.3,-555.5,-12.5,-568.9,-0.5,-578.5]],[3,31.1,73.6,[-560.5,-351.0,-560.9,-340.8,-551.2,-338.4,-550.4,-339.3,-549.5,-340.0,-548.4,-340.8,-547.3,-341.4,-545.8,-342.1,-544.4,-342.5,-542.4,-343.0,-541.1,-343.1,-540.1,-343.1,-538.8,-343.0,-536.8,-342.5,-535.1,-341.9,-488.7,-318.4,-483.8,-320.7,-490.7,-337.2,-497.8,-340.8,-496.7,-343.0,-498.6,-344.0,-498.0,-345.2,-505.1,-348.9,-505.8,-347.7,-509.2,-349.3,-510.3,-347.1,-515.0,-349.5,-516.2,-347.1,-521.3,-349.8]],[4,41.3,65.0,[-523.8,-390.4,-521.9,-384.4,-520.6,-378.5,-511.2,-381.5,-509.0,-375.9,-504.2,-377.0,-507.2,-382.8,-509.2,-382.2,-510.9,-387.7,-512.1,-387.4,-514.0,-393.5]],[5,35.1,78.8,[-542.2,-335.0,-544.7,-336.0,-552.5,-312.6,-538.4,-309.7,-537.7,-311.0,-531.1,-323.9,-529.7,-326.8,-530.8,-327.8,-532.9,-329.5,-535.1,-331.2,-537.4,-332.5,-539.7,-333.8]],[0,53.9,70.4,[-595.3,-386.5,-594.7,-389.3,-597.7,-390.1,-607.1,-392.5,-607.6,-390.0,-608.7,-389.4,-609.2,-386.7,-608.6,-385.7,-605.3,-384.9,-605.3,-383.9,-597.5,-382.1,-596.3,-386.8]],[1,74.5,97.5,[-193.0,-552.0,-191.0,-560.6,-194.5,-561.4,-199.3,-567.2,-205.0,-572.1,-208.2,-566.3,-212.9,-557.8,-207.4,-554.8,-205.8,-557.3,-199.4,-553.6]],[3,46.0,72.0,[-485.9,-422.2,-492.8,-432.4,-498.8,-428.7,-500.9,-426.4,-500.1,-425.0,-507.6,-420.5,-501.7,-409.5,-493.6,-414.7,-494.2,-415.7,-489.9,-418.6]],[4,56.1,95.6,[-92.4,-516.3,-95.6,-518.6,-107.0,-502.4,-92.1,-490.8,-90.5,-491.1,-86.1,-498.5,-82.2,-505.3,-82.6,-506.8,-81.4,-508.3,-89.7,-514.3,-90.8,-512.9,-93.5,-514.7]],[0,45.5,77.1,[-618.6,-360.2,-622.3,-351.9,-606.3,-348.0,-585.7,-342.1,-585.3,-351.0,-588.6,-351.9,-588.6,-349.9,-608.1,-355.7,-606.8,-361.2,-617.1,-363.7]],[1,29.5,62.0,[-433.2,-348.4,-416.9,-365.7,-421.0,-368.6,-423.4,-366.1,-426.6,-369.1,-428.9,-367.0,-430.0,-368.0,-461.1,-335.3,-456.4,-324.3,-439.5,-341.8,-433.8,-348.9]],[3,55.7,92.7,[-524.9,-459.0,-509.8,-462.3,-503.8,-464.9,-501.0,-466.2,-515.5,-485.8,-531.2,-475.8,-528.4,-468.3]],[4,55.7,72.2,[0.4,-609.1,2.1,-607.8,2.9,-608.9,0.3,-610.9,2.2,-613.8,8.2,-609.6,10.3,-612.5,1.2,-619.1,0.5,-618.3,-1.3,-616.2,-4.2,-612.8,-0.3,-609.7]],[5,72.5,101.5,[-132.1,-599.5,-129.4,-596.6,-122.7,-603.8,-124.0,-606.5,-124.1,-607.8,-123.6,-611.4,-122.9,-612.9,-132.8,-622.6,-138.8,-617.3,-133.1,-611.8,-138.4,-606.3]],[0,25.7,55.3,[-570.0,-213.1,-579.5,-228.0,-581.8,-228.4,-583.8,-229.9,-587.8,-227.1,-586.8,-225.9,-599.6,-214.1,-594.9,-211.3,-593.3,-209.7,-592.2,-207.7,-591.0,-204.3,-590.5,-200.0,-582.8,-204.9,-573.8,-210.7]],[1,47.1,63.6,[-519.3,-419.3,-521.2,-418.5,-519.7,-415.9,-521.1,-415.0,-516.3,-407.4,-508.4,-412.3,-507.8,-411.3,-506.2,-412.2,-507.2,-414.0,-508.6,-413.1,-513.0,-420.1,-510.0,-421.9,-511.3,-424.2]],[3,76.9,105.9,[-185.4,-595.7,-191.4,-599.7,-197.3,-590.0,-199.1,-587.2,-196.5,-585.5,-187.5,-579.1,-180.4,-590.6,-175.9,-587.1,-172.5,-591.8,-182.1,-597.6,-184.1,-594.7]],[4,84.0,107.0,[-235.9,-609.7,-239.2,-594.6,-233.9,-592.0,-230.1,-599.8,-232.0,-600.9,-226.7,-611.8,-223.0,-609.8,-220.2,-615.7,-222.4,-616.9,-228.2,-620.1,-227.7,-621.2,-229.4,-622.5,-231.4,-619.6,-233.1,-616.7]],[1,54.0,77.0,[3.9,-601.0,2.0,-597.5,3.8,-596.6,2.5,-593.9,0.3,-591.1,-2.6,-584.4,4.5,-576.4,9.3,-583.7,13.3,-590.2,16.0,-598.7,6.8,-604.6]],[3,38.1,75.0,[-569.7,-335.9,-584.5,-336.2,-587.4,-319.0,-560.5,-314.3,-556.3,-317.0,-552.2,-329.3,-552.1,-331.0,-552.8,-332.5,-554.0,-333.7,-555.2,-334.4,-560.4,-335.2]],[0,47.3,73.3,[-577.4,-366.7,-584.6,-367.0,-584.7,-364.9,-595.5,-365.5,-595.7,-362.0,-598.6,-362.2,-598.9,-358.1,-596.0,-357.9,-596.1,-356.0,-588.4,-355.3,-588.6,-351.9,-585.3,-351.0,-584.9,-357.4,-577.6,-357.0]],[0,29.0,58.0,[-585.7,-232.3,-611.8,-240.5,-614.7,-231.0,-614.9,-227.3,-614.2,-224.8,-612.4,-221.3,-609.9,-218.3,-607.5,-216.9,-605.7,-216.0,-603.8,-215.2,-601.7,-214.7,-600.3,-215.3,-600.1,-217.9,-591.2,-226.2,-589.9,-225.2,-587.8,-227.1,-584.4,-230.4]],[1,24.8,57.3,[-592.1,-198.9,-596.4,-197.3,-595.6,-195.5,-603.4,-192.6,-604.1,-194.3,-609.0,-192.2,-608.3,-190.6,-620.3,-185.7,-626.1,-167.4,-620.7,-165.6,-614.9,-183.2,-591.2,-191.7,-590.9,-188.7,-579.3,-199.2,-582.8,-204.9,-590.5,-200.0,-590.1,-198.3,-591.5,-197.6]],[4,26.2,67.9,[-516.7,-323.4,-518.3,-320.3,-524.9,-307.1,-516.2,-303.1,-509.3,-299.6,-507.3,-299.3,-506.4,-300.3,-502.1,-299.8,-498.2,-297.8,-495.5,-294.8,-496.5,-293.0,-494.1,-292.4,-481.8,-285.4,-470.3,-296.3,-472.9,-301.6]],[5,57.6,101.5,[-54.5,-571.3,-54.7,-574.1,-57.5,-576.3,-57.4,-578.0,-60.7,-580.6,-76.8,-562.2,-52.5,-540.9,-51.0,-542.6,-46.9,-547.5,-48.6,-549.1,-42.3,-556.4,-45.9,-561.6,-48.1,-563.3,-48.1,-564.7,-49.2,-565.6,-50.2,-566.0,-51.4,-566.0,-53.7,-563.4,-58.0,-567.1]],[0,40.6,72.8,[-461.3,-417.4,-455.4,-408.4,-454.5,-407.0,-434.7,-422.8,-431.4,-425.6,-438.9,-435.1,-429.5,-442.7,-438.8,-454.4,-440.9,-452.7,-454.2,-469.4,-465.7,-460.2,-465.0,-459.2,-472.6,-453.1,-472.3,-450.5,-480.0,-444.5,-468.0,-427.1,-465.1,-423.0,-460.7,-426.6,-465.4,-432.9,-450.5,-444.8,-441.3,-433.5]],[1,71.6,105.3,[-192.7,-539.4,-195.3,-541.6,-196.8,-536.6,-198.0,-535.0,-191.3,-529.9,-189.1,-530.1,-152.9,-578.1,-172.1,-592.3,-175.9,-587.1,-168.8,-582.0,-173.1,-576.0,-179.5,-580.7,-183.4,-575.3,-177.3,-571.0,-182.2,-564.2,-187.3,-567.8,-190.7,-563.1,-185.7,-559.4,-194.2,-547.5,-191.0,-545.2,-191.5,-543.9,-191.5,-542.5,-191.3,-541.1]],[0,26.2,42.7,[-575.5,-233.8,-569.5,-224.8,-560.8,-230.5,-568.0,-232.3]],[4,54.2,100.3,[-654.5,-428.9,-640.5,-426.6,-618.1,-422.7,-618.3,-420.6,-615.2,-420.1,-610.7,-420.7,-609.5,-412.6,-607.9,-412.8,-606.2,-403.5,-595.8,-401.4,-593.5,-401.0,-591.0,-400.8,-588.5,-400.6,-586.0,-400.8,-583.5,-401.1,-578.5,-402.0,-572.6,-404.0,-575.4,-420.9,-577.7,-420.7,-578.7,-427.4,-580.7,-427.0,-582.3,-437.2,-613.2,-431.7,-613.0,-434.5,-615.7,-434.8,-616.1,-431.9,-630.3,-434.5,-630.0,-436.8,-637.0,-438.2,-636.8,-439.4,-642.0,-446.9,-652.3,-440.3]],[5,72.5,115.5,[-136.7,-582.2,-137.6,-585.0,-137.5,-586.4,-137.1,-587.9,-136.4,-589.2,-134.8,-590.1,-132.5,-590.7,-131.4,-591.3,-129.7,-593.2,-129.3,-594.6,-129.4,-596.6,-132.1,-599.5,-137.0,-595.0,-148.9,-607.8,-158.0,-599.3,-156.6,-597.8,-158.1,-596.5,-159.5,-596.1,-160.2,-594.9,-159.5,-593.6,-158.1,-593.3,-156.9,-593.8,-152.2,-590.4,-152.1,-588.8,-150.7,-587.8,-148.9,-588.0,-141.3,-582.2,-140.0,-583.9,-137.1,-581.7]],[1,49.2,65.7,[-421.7,-486.8,-429.1,-494.1,-438.2,-485.2,-430.8,-477.8]],[4,35.6,58.6,[-464.5,-367.0,-470.7,-379.4,-483.8,-373.4,-478.1,-360.7]],[1,77.1,93.6,[-244.2,-542.6,-232.7,-554.0,-236.4,-556.9,-247.7,-545.9]],[4,81.5,98.0,[-221.2,-591.6,-217.0,-600.5,-224.0,-603.9,-228.3,-595.1]],[0,40.4,56.9,[-455.4,-408.4,-461.2,-417.1,-469.9,-411.3,-464.5,-402.5]],[4,51.9,76.2,[-549.3,-441.6,-540.0,-417.9,-530.4,-422.9,-539.4,-445.5]],[5,29.0,55.0,[-477.6,-329.0,-472.7,-317.0,-458.9,-322.8,-465.3,-338.2]],[3,50.6,67.1,[-586.3,-388.3,-584.8,-380.8,-575.1,-382.6,-576.6,-390.4]],[4,36.2,52.7,[-470.3,-383.9,-465.5,-374.4,-457.5,-378.4,-462.2,-388.0]],[1,81.0,97.5,[-259.5,-562.1,-264.1,-566.0,-271.4,-557.7,-266.6,-553.8]],[5,79.1,95.6,[-213.5,-577.8,-210.4,-584.1,-220.5,-588.7,-223.3,-582.3]],[0,64.5,81.0,[-65.8,-607.7,-62.1,-599.0,-50.5,-607.4,-57.2,-617.3]],[0,42.5,71.5,[-560.9,-340.5,-560.9,-340.8,-560.5,-350.4,-582.6,-351.4,-583.1,-341.4]],[3,39.4,75.4,[-343.7,-493.1,-363.9,-466.0,-355.6,-457.6,-334.2,-485.9]],[0,24.0,40.5,[-573.8,-210.7,-582.8,-204.9,-579.3,-199.2,-571.1,-206.5]],[4,29.7,58.7,[-361.1,-390.3,-351.5,-402.1,-359.2,-409.3,-368.5,-397.3]],[0,35.9,64.9,[-555.2,-307.7,-575.0,-311.5,-577.6,-297.7,-561.8,-295.1]],[4,45.2,61.7,[-596.8,-332.8,-595.6,-339.3,-604.1,-342.0,-605.4,-334.4]],[0,43.9,60.4,[-607.5,-323.3,-598.9,-321.5,-596.8,-332.8,-605.4,-334.4]],[1,34.5,51.0,[-421.5,-396.9,-421.2,-396.5,-416.6,-392.2,-406.3,-407.5,-409.3,-410.3]],[3,43.1,79.1,[-400.9,-456.1,-390.8,-464.5,-390.5,-467.8,-400.8,-482.1,-413.5,-471.9]],[0,82.6,99.1,[-265.7,-567.4,-271.0,-572.0,-271.6,-572.4,-279.1,-563.9,-273.1,-559.0]],[3,36.9,65.9,[-498.8,-370.5,-497.6,-367.6,-493.1,-357.2,-481.6,-362.2,-487.2,-375.3]],[1,39.8,56.3,[-525.3,-358.9,-521.1,-358.7,-520.7,-367.4,-527.8,-367.6,-528.2,-359.0]],[3,32.6,58.6,[-414.2,-389.8,-413.6,-389.3,-405.9,-381.9,-395.8,-397.5,-403.9,-405.2]],[1,29.1,62.2,[-392.7,-382.7,-377.7,-373.8,-367.3,-386.4,-379.9,-398.5,-381.9,-398.6]],[5,79.8,96.3,[-205.5,-594.7,-205.3,-595.2,-215.4,-599.7,-217.9,-594.2,-208.2,-588.9]],[0,34.8,65.1,[-417.2,-420.8,-414.3,-418.1,-398.2,-402.4,-377.7,-424.8,-393.8,-440.6]],[1,84.3,100.8,[-287.3,-570.4,-283.5,-567.0,-282.7,-566.2,-274.9,-575.1,-280.3,-579.4]],[3,49.7,66.2,[-429.1,-494.1,-421.7,-486.8,-412.5,-496.0,-416.8,-500.3,-420.9,-502.3]],[5,31.5,57.5,[-532.7,-288.2,-527.8,-297.8,-542.7,-302.3,-547.5,-292.7,-540.4,-290.9]],[0,31.8,60.8,[-340.7,-417.1,-337.7,-420.8,-334.6,-424.4,-347.4,-434.4,-354.3,-428.1]],[4,80.7,97.2,[-232.6,-586.4,-225.9,-583.2,-225.2,-583.0,-221.2,-591.6,-228.3,-595.1]],[5,31.2,74.2,[-354.3,-428.1,-367.2,-416.3,-359.2,-409.3,-351.5,-402.1,-340.7,-417.1]],[1,75.8,92.3,[-152.7,-609.9,-148.8,-613.8,-155.4,-619.3,-159.1,-614.4,-155.2,-611.6]],[3,79.6,96.1,[-295.1,-521.5,-288.9,-528.3,-293.9,-532.4,-295.3,-533.7,-301.4,-527.0]],[0,33.5,56.5,[-547.5,-292.7,-542.7,-302.3,-541.4,-305.0,-555.2,-307.7,-561.8,-295.1]],[1,81.1,97.6,[-305.8,-530.8,-303.7,-529.0,-297.7,-535.6,-301.5,-538.7,-307.3,-532.1]],[4,42.1,66.0,[-584.5,-336.2,-595.6,-339.3,-596.8,-332.8,-598.9,-321.5,-587.4,-319.0]],[5,49.0,92.0,[-318.5,-518.4,-332.6,-502.6,-320.4,-493.3,-307.3,-508.3,-317.7,-517.6]],[0,77.6,94.1,[-254.0,-539.1,-262.1,-547.0,-270.0,-538.5,-264.0,-532.9,-261.5,-530.7]],[1,25.3,48.3,[-549.5,-226.2,-540.7,-234.1,-548.0,-241.1,-555.4,-246.8,-562.1,-240.8]],[5,55.1,71.6,[-560.9,-433.6,-569.5,-430.0,-565.4,-419.8,-560.2,-421.9,-560.6,-422.9,-557.1,-424.4]],[1,85.0,101.5,[-288.4,-561.3,-299.1,-570.2,-300.4,-568.6,-299.6,-568.0,-302.8,-564.3,-293.4,-555.7]],[3,37.9,73.9,[-383.6,-433.5,-361.3,-453.9,-368.6,-462.0,-388.3,-445.1,-386.0,-442.3,-389.3,-439.2]],[5,33.7,62.7,[-531.1,-323.9,-537.7,-311.0,-524.9,-307.1,-518.3,-320.3,-528.4,-324.3,-529.2,-322.8]],[1,73.2,99.2,[-133.1,-611.8,-138.8,-617.3,-148.9,-607.8,-137.0,-595.0,-132.1,-599.5,-138.4,-606.3]],[3,34.2,72.0,[-602.9,-286.4,-602.4,-280.6,-590.3,-277.7,-575.3,-274.0,-572.0,-288.8,-601.3,-293.9,-601.0,-286.5]],[5,77.2,93.7,[-277.7,-530.3,-287.0,-520.2,-280.0,-516.1,-275.0,-521.3,-276.4,-522.5,-273.1,-526.0]],[4,47.7,76.7,[-543.4,-406.7,-539.8,-399.6,-538.7,-400.2,-537.6,-398.0,-521.2,-402.5,-528.2,-413.9]],[5,80.2,96.7,[-210.7,-610.3,-215.4,-599.7,-205.3,-595.2,-205.1,-595.6,-205.8,-596.0,-200.4,-605.4]],[5,76.0,92.5,[-165.7,-598.2,-161.1,-604.8,-165.8,-608.3,-169.1,-603.2,-170.2,-601.6,-170.3,-601.2]],[5,51.1,67.6,[-512.1,-433.4,-516.9,-440.6,-525.2,-435.0,-523.7,-432.9,-527.8,-430.6,-525.5,-425.0]],[0,25.4,41.9,[-551.5,-250.4,-555.4,-246.8,-548.0,-241.1,-540.7,-234.1,-537.3,-237.2,-543.8,-243.9]],[1,51.2,74.8,[-438.9,-488.6,-443.3,-492.0,-450.0,-497.3,-450.5,-497.6,-459.0,-484.1,-450.1,-475.9]],[4,54.6,71.1,[-560.9,-433.6,-557.1,-424.4,-553.6,-425.8,-553.2,-424.9,-548.1,-427.0,-552.3,-437.2]],[0,86.1,102.6,[-251.1,-603.6,-260.4,-608.8,-262.1,-605.9,-259.3,-604.5,-263.5,-596.7,-256.9,-593.0]],[1,78.6,95.1,[-200.0,-594.7,-201.4,-592.3,-197.3,-590.0,-191.4,-599.7,-195.3,-602.2,-197.4,-598.8]],[3,24.8,41.3,[-504.3,-271.5,-500.8,-269.4,-489.4,-279.2,-487.4,-281.1,-490.8,-282.9,-496.5,-278.1]],[4,82.7,99.2,[-213.9,-607.0,-212.1,-611.3,-220.2,-615.7,-223.0,-609.8,-219.3,-608.5,-218.9,-609.3]],[5,28.1,57.7,[-394.7,-379.7,-398.8,-373.7,-401.8,-369.4,-389.2,-360.0,-377.7,-373.8,-392.7,-382.7]],[3,37.8,68.1,[-594.7,-315.4,-595.2,-313.7,-596.6,-305.7,-597.5,-301.0,-577.6,-297.7,-575.0,-311.5]],[4,77.5,94.0,[-270.0,-538.5,-277.7,-530.3,-273.1,-526.0,-269.2,-530.1,-267.9,-528.8,-264.0,-532.9]],[5,35.5,62.2,[-422.7,-398.0,-433.4,-408.4,-436.8,-405.5,-436.9,-405.9,-445.9,-398.9,-435.5,-384.6]],[0,45.5,62.0,[-563.1,-374.0,-563.1,-368.7,-554.2,-368.8,-553.8,-373.1,-556.5,-373.6,-559.1,-373.9,-561.8,-374.0]],[3,76.6,102.6,[-230.8,-566.5,-236.4,-556.9,-232.7,-554.0,-232.2,-553.6,-230.0,-555.7,-219.0,-546.7,-214.0,-553.1]],[4,78.8,95.3,[-175.1,-617.2,-173.3,-619.1,-177.3,-622.3,-178.8,-620.8,-183.3,-614.7,-178.9,-611.6,-177.2,-614.5]],[5,27.3,43.8,[-507.8,-282.1,-507.5,-282.8,-508.7,-283.3,-505.2,-290.3,-512.7,-294.1,-518.3,-283.4,-509.2,-279.2]],[4,26.2,42.7,[-490.8,-282.9,-504.1,-289.8,-507.5,-282.8,-507.8,-282.1,-504.0,-280.3,-503.1,-282.1,-496.5,-278.1]],[5,76.3,92.8,[-164.2,-610.7,-165.8,-608.3,-161.1,-604.8,-155.2,-611.6,-159.1,-614.4,-160.9,-615.7,-162.6,-613.0]],[5,78.9,95.4,[-245.8,-563.7,-248.4,-560.2,-241.1,-555.0,-237.6,-558.6,-234.5,-563.6,-242.6,-569.1,-243.4,-567.6]],[0,54.7,83.7,[-42.0,-531.6,-37.1,-532.2,-32.6,-543.1,-42.3,-556.4,-48.6,-549.1,-46.9,-547.5,-51.0,-542.6]],[3,36.3,62.3,[-409.3,-410.3,-418.8,-419.5,-429.6,-410.5,-430.1,-411.1,-433.4,-408.4,-422.7,-398.0,-421.5,-396.9]],[5,53.8,70.3,[4.5,-606.0,6.8,-604.6,16.0,-598.7,18.4,-606.4,11.5,-611.6,7.6,-606.1,5.5,-607.6]],[0,66.2,92.2,[-87.6,-602.2,-103.1,-597.6,-97.8,-585.0,-94.9,-578.3,-92.3,-575.9,-86.7,-582.9,-86.1,-603.4]],[3,56.6,73.1,[-0.3,-609.7,-4.2,-612.8,-4.5,-612.6,-15.3,-600.2,-4.1,-586.3,-1.6,-590.6,-9.0,-599.7]],[4,79.8,105.8,[-302.4,-527.9,-303.7,-529.0,-305.8,-530.8,-317.7,-517.6,-307.3,-508.3,-295.1,-521.5,-301.4,-527.0]],[0,26.0,42.5,[-507.8,-282.1,-509.2,-279.2,-510.9,-275.5,-504.3,-271.5,-496.5,-278.1,-503.1,-282.1,-504.0,-280.3]],[1,78.2,94.7,[-244.6,-551.8,-247.8,-554.9,-250.3,-552.6,-252.8,-554.9,-258.8,-548.0,-254.0,-543.6,-253.2,-543.6]],[4,79.7,102.7,[-225.9,-583.2,-232.6,-586.4,-233.9,-587.0,-241.7,-569.2,-236.7,-566.3,-236.8,-565.8,-234.7,-564.6,-230.0,-574.2]],[1,43.6,60.1,[-358.2,-492.4,-369.4,-498.3,-370.9,-495.4,-369.1,-494.4,-371.2,-490.3,-373.0,-491.3,-375.7,-486.0,-366.4,-481.1]],[3,40.3,56.8,[-479.9,-388.3,-475.6,-390.5,-480.1,-399.3,-480.4,-399.2,-483.0,-403.6,-492.9,-397.9,-488.4,-389.6,-482.3,-393.0]],[5,31.6,48.1,[-378.7,-405.9,-374.0,-401.4,-366.9,-407.7,-365.4,-406.3,-362.1,-409.4,-365.7,-412.9,-365.2,-413.4,-367.9,-415.8]],[0,64.1,90.1,[-47.1,-630.2,-56.3,-619.7,-50.0,-610.4,-45.3,-613.4,-40.8,-616.7,-38.2,-618.7,-42.4,-624.2,-43.4,-625.4]],[4,53.8,93.3,[-105.9,-467.7,-104.9,-471.1,-103.8,-470.2,-95.7,-480.9,-97.2,-482.0,-95.0,-484.9,-108.5,-495.1,-121.0,-478.4]],[0,41.7,58.2,[-368.3,-479.0,-376.9,-483.6,-381.8,-474.6,-381.0,-472.7,-380.6,-470.8,-380.2,-468.8,-380.0,-466.8,-379.9,-465.9]],[1,47.0,63.5,[-551.3,-397.0,-552.5,-391.0,-553.6,-391.2,-554.6,-385.3,-542.1,-382.6,-540.0,-391.6,-541.1,-391.8,-540.5,-394.7]],[3,41.2,57.7,[-501.6,-393.7,-505.1,-391.8,-508.0,-390.2,-502.7,-380.8,-498.6,-383.2,-498.8,-383.5,-495.1,-385.6,-500.0,-394.6]],[5,41.3,85.3,[-595.2,-313.7,-598.8,-314.4,-613.7,-317.4,-628.6,-320.0,-629.1,-305.4,-610.0,-303.1,-609.5,-307.8,-596.6,-305.7]],[0,39.9,56.4,[-471.8,-392.3,-467.8,-394.3,-470.5,-399.2,-467.7,-400.6,-473.0,-410.2,-480.1,-406.4,-475.0,-396.6,-474.3,-397.1]],[1,34.2,50.7,[-334.6,-424.4,-331.9,-427.5,-340.6,-434.4,-336.7,-437.7,-338.8,-439.5,-340.6,-439.2,-341.7,-439.9,-347.4,-434.4]],[3,35.5,61.5,[-459.5,-389.3,-452.9,-373.3,-452.1,-373.7,-448.9,-375.8,-439.7,-382.1,-449.2,-396.2,-457.5,-390.8,-457.2,-390.4]],[4,58.9,99.4,[-4.5,-612.6,-16.4,-623.2,-17.3,-623.9,-18.8,-625.3,-21.7,-628.5,-29.7,-620.7,-29.9,-619.5,-15.3,-600.2]],[5,42.5,65.5,[-425.5,-451.8,-422.8,-449.1,-419.9,-451.5,-414.4,-444.9,-402.4,-454.9,-408.6,-462.8,-417.6,-455.3,-419.1,-457.0]],[0,44.7,61.2,[-535.0,-391.7,-537.1,-381.0,-527.3,-379.3,-525.3,-390.1,-528.3,-390.6,-528.2,-391.4,-531.9,-392.1,-532.1,-391.3]],[3,53.3,76.3,[10.3,-612.5,11.5,-611.6,18.4,-606.4,18.8,-606.1,22.0,-611.7,21.8,-613.2,7.4,-626.8,1.2,-619.1]],[4,27.4,67.6,[-544.2,-271.7,-546.7,-267.1,-548.3,-264.1,-543.3,-261.2,-534.9,-255.0,-524.9,-274.3,-537.2,-280.9,-542.5,-270.8]],[5,77.3,93.8,[-165.8,-608.3,-164.2,-610.7,-169.8,-614.9,-169.1,-615.9,-171.4,-617.7,-177.3,-609.8,-176.4,-609.1,-172.5,-605.9,-169.1,-603.2]],[4,81.4,104.4,[-295.3,-533.7,-291.4,-538.1,-280.9,-550.3,-273.1,-559.0,-279.1,-563.9,-290.2,-551.5,-301.5,-538.7,-297.7,-535.6,-296.3,-534.4]],[5,43.8,88.1,[-375.7,-486.0,-373.0,-491.3,-381.6,-495.7,-379.2,-500.7,-390.2,-506.1,-395.6,-495.4,-395.0,-492.6,-381.8,-474.6,-376.9,-483.6]],[0,77.4,106.4,[-213.5,-577.8,-223.3,-582.3,-229.0,-569.5,-222.7,-566.4,-218.8,-574.1,-209.4,-569.4,-210.4,-567.5,-208.2,-566.3,-205.0,-572.1]],[1,25.7,48.7,[-549.2,-252.5,-551.5,-250.4,-543.8,-243.9,-537.3,-237.2,-535.8,-238.5,-533.7,-240.4,-529.9,-243.6,-543.7,-252.9,-544.7,-252.1,-548.6,-256.0,-550.7,-253.9]],[3,25.6,51.6,[-532.3,-253.1,-525.2,-248.2,-507.6,-263.3,-522.0,-271.0,-523.3,-268.4,-522.6,-266.3,-524.9,-265.5,-529.0,-257.4,-529.8,-257.8]],[0,29.5,55.5,[-519.6,-280.9,-518.3,-283.4,-512.7,-294.1,-514.7,-295.1,-520.4,-298.0,-526.0,-301.1,-527.8,-297.8,-532.7,-288.2,-530.6,-287.3]],[1,31.7,60.7,[-416.0,-367.0,-405.9,-381.9,-413.6,-389.3,-417.0,-385.6,-420.9,-381.4,-418.0,-378.8,-421.0,-375.6,-423.8,-378.3,-427.0,-374.7]],[4,87.2,113.2,[-249.8,-628.1,-260.4,-608.8,-251.1,-603.6,-249.5,-606.5,-250.8,-607.4,-240.9,-625.3,-244.5,-627.4,-245.0,-627.5,-245.9,-625.8]],[5,38.5,55.0,[-499.5,-364.8,-501.6,-369.7,-511.3,-366.1,-518.3,-365.7,-518.3,-361.8,-519.0,-361.8,-519.0,-360.2,-513.1,-361.5,-504.9,-363.0,-503.2,-363.6]],[0,81.1,97.6,[-255.5,-565.8,-254.6,-567.2,-257.4,-568.8,-256.8,-570.1,-260.1,-572.1,-264.1,-566.0,-259.5,-562.1,-258.8,-561.4,-257.1,-563.6]],[3,82.4,98.9,[-259.5,-580.4,-271.0,-572.0,-265.7,-567.4,-264.4,-566.3,-259.2,-574.7,-254.0,-572.0,-251.1,-581.1,-254.0,-582.5,-256.5,-578.8]],[4,44.7,61.2,[-351.9,-504.1,-361.3,-509.3,-363.2,-510.3,-364.8,-507.2,-361.5,-505.6,-364.6,-499.4,-368.0,-500.9,-369.4,-498.3,-358.2,-492.4]],[5,51.2,77.2,[-517.9,-442.1,-516.9,-440.6,-512.1,-433.4,-501.2,-442.7,-501.4,-443.2,-497.2,-446.6,-502.3,-452.5,-506.7,-448.8,-508.1,-450.4]],[0,48.1,77.1,[-438.2,-485.2,-438.6,-485.7,-446.8,-476.9,-439.1,-469.9,-437.3,-469.5,-434.4,-472.2,-432.4,-470.4,-427.3,-474.3,-430.8,-477.8]],[1,30.4,64.0,[-571.5,-273.1,-559.6,-270.1,-548.7,-267.5,-539.5,-284.9,-550.4,-287.8,-552.8,-283.3,-557.3,-284.3,-557.2,-285.6,-568.2,-288.2]],[3,47.8,92.8,[-302.5,-499.6,-302.8,-499.9,-301.8,-501.1,-302.4,-502.2,-303.4,-501.2,-304.2,-500.9,-315.2,-488.8,-310.2,-490.7,-305.9,-494.3]],[5,10.4,60.1,[-478.1,-167.0,-484.5,-176.4,-485.6,-178.1,-499.8,-198.6,-507.1,-208.6,-504.7,-212.3,-529.1,-242.1,-546.5,-255.4,-562.5,-240.6,-548.1,-224.2,-535.5,-214.3,-519.8,-197.9,-499.7,-149.0,-488.7,-158.0]],[0,32.0,58.0,[143.6,-350.7,140.7,-345.0,146.7,-340.4,144.1,-337.4,147.3,-334.6,146.6,-333.6,146.3,-331.8,146.7,-330.5,147.9,-329.8,149.4,-329.9,150.2,-330.5,151.1,-331.6,153.0,-330.2,154.9,-328.7,152.7,-326.0,188.0,-300.7,217.3,-338.7,214.6,-341.2,215.5,-346.8,213.9,-354.9,209.0,-360.6,208.0,-365.6,197.5,-374.2,198.2,-375.7,198.7,-377.3,198.8,-380.1,198.4,-381.7,197.6,-383.3,196.3,-384.9,194.3,-386.3,192.2,-387.1,189.9,-387.2,188.1,-386.9,186.4,-386.1,184.9,-385.1,183.7,-383.7,177.9,-388.0,175.6,-384.8,171.5,-388.3]],[1,0.7,41.1,[320.7,-424.6,318.1,-463.5,316.9,-463.4,316.8,-464.5,304.2,-463.6,304.3,-462.5,302.9,-462.4,303.1,-458.3,301.3,-458.2,301.9,-449.9,298.9,-449.7,299.9,-434.5,302.9,-434.7,303.4,-427.6,305.3,-426.9,305.5,-424.8,305.6,-423.5,307.0,-423.6,319.2,-423.6]],[0,3.6,64.5,[257.8,-367.7,254.2,-367.1,191.9,-284.4,187.7,-287.5,179.4,-276.5,178.0,-277.6,165.7,-261.2,167.1,-260.1,160.7,-251.6,162.0,-248.5,169.7,-241.9,166.7,-237.8,172.9,-233.2,172.1,-232.2,172.4,-229.9,175.9,-227.2,178.5,-227.4,179.3,-228.3,185.2,-223.9,189.3,-225.5,202.5,-215.6,208.0,-222.9,209.9,-221.5,229.3,-247.3,227.4,-248.7,232.6,-255.7,229.8,-257.8,232.6,-261.5,232.5,-264.3,230.5,-265.8,239.1,-277.2,242.9,-274.4,247.1,-274.7,264.6,-297.9,263.9,-302.4,260.2,-305.2,268.6,-316.5,268.5,-321.7,281.6,-339.1,280.3,-340.1,283.9,-344.9,283.7,-348.3,279.4,-351.5,280.2,-352.5,263.0,-365.4,262.3,-364.4]],[5,15.0,36.7,[-13.6,-115.0,0.5,-120.3,-5.4,-139.4,1.3,-141.5,0.6,-143.6,4.4,-144.7,3.6,-147.2,2.5,-151.6,-1.4,-150.7,-4.6,-151.7,-7.5,-154.9,-8.4,-158.0,-17.2,-136.0,-27.7,-131.2,-24.1,-125.3,-14.9,-118.9]],[0,9.9,31.6,[-15.0,-113.0,-16.3,-117.8,-27.0,-125.3,-27.9,-127.2,-44.7,-119.7,-44.2,-118.5,-54.2,-113.9,-55.1,-100.2,-53.1,-94.7]],[2,-7.5,65.2,[-376.4,13.3,-385.6,35.2,-368.2,42.4,-367.3,40.4,-363.8,30.3,-361.3,23.4,-360.9,22.2,-360.6,21.1,-360.4,19.9,-360.4,18.7,-360.4,17.6,-360.6,16.5,-360.9,15.4,-361.3,14.4,-361.9,13.4,-362.5,12.6,-363.2,11.8,-364.0,11.1,-364.9,10.5,-365.9,10.0,-366.9,9.7,-367.9,9.5,-369.0,9.4,-370.0,9.5,-371.1,9.7,-372.1,10.0,-373.1,10.4,-374.0,11.0,-374.9,11.7,-375.7,12.5]],[3,-7.5,9.0,[-316.4,2.4,-304.7,-2.0,-306.3,-6.1,-307.0,-7.9,-310.0,-7.3,-313.2,-6.2,-316.3,-4.8,-318.6,-3.5,-317.7,-1.1]],[4,-13.5,15.8,[60.6,432.9,53.5,409.4,52.9,407.5,50.7,408.1,-95.9,450.1,-172.5,472.0,-172.0,473.8,-171.4,475.9,-222.9,490.7,-221.0,497.2,-205.5,492.8,-205.1,494.3,-180.6,489.4,-174.3,487.6,-173.6,490.0,-163.1,489.3,-152.4,486.2,-151.5,489.5,-137.6,490.2,-106.4,482.3,-85.1,476.2,-41.4,464.6,-42.0,462.7]],[0,10.7,28.4,[-367.6,553.6,-368.5,555.6,-370.0,558.9,-371.6,562.3,-365.4,563.7,-364.2,561.7,-363.2,558.4,-357.2,560.4,-356.3,558.0]],[1,-7.5,25.0,[-10.9,-98.2,-13.8,-96.7,-22.4,-92.7,-33.5,-87.1,-41.1,-83.0,-29.9,-81.1,-18.8,-81.2,-4.3,-82.0,11.3,-83.1,25.5,-84.4,37.2,-86.4,49.6,-88.1,53.8,-88.6,55.4,-94.2,51.2,-115.2,30.4,-113.1,26.7,-112.6,21.7,-111.0,16.3,-109.5,9.2,-106.9,7.4,-106.3,4.3,-105.2,-2.2,-102.4,-7.1,-100.1]],[2,15.2,41.5,[269.3,-238.7,241.0,-199.1,230.9,-186.4,218.6,-174.6,200.5,-160.5,185.1,-149.7,171.4,-140.0,175.3,-131.0,177.6,-125.6,172.6,-123.1,172.1,-119.2,179.6,-107.4,181.3,-108.2,209.6,-105.4,217.2,-113.8,252.7,-109.3,259.5,-119.2,278.8,-146.9,261.4,-175.6,269.5,-184.4,282.5,-198.7,289.0,-206.9,293.7,-212.8,282.6,-211.2]],[4,2.9,28.0,[-219.6,-110.7,-219.5,-107.7,-154.5,-105.3,-154.3,-109.3,-151.7,-109.3,-151.3,-121.8,-159.9,-132.8,-169.3,-126.7,-179.4,-121.0,-190.5,-115.7,-199.7,-114.2]],[1,8.3,43.7,[-458.9,427.8,-479.6,433.6,-472.0,460.7,-466.4,481.5,-463.5,491.4,-454.9,489.0,-454.0,492.3,-441.3,494.0]],[3,-7.0,29.0,[-327.4,465.3,-315.1,476.4,-312.9,477.1,-307.3,470.8,-309.1,469.1,-307.9,467.8,-305.7,469.8,-301.9,465.6,-303.2,464.4,-302.0,463.1,-308.9,456.8,-312.9,454.1,-316.2,457.7,-315.3,458.5,-316.5,459.8,-319.7,456.9]],[4,-5.2,37.5,[-393.3,408.8,-394.0,425.8,-393.8,454.6,-365.6,453.8,-367.0,402.4]],[5,7.3,32.4,[-550.1,438.6,-546.7,450.6,-457.7,425.0,-461.1,413.0]],[0,-7.5,17.6,[-392.4,154.8,-387.0,198.6,-375.1,196.7,-379.5,153.1]],[1,-6.4,26.1,[-383.2,236.9,-417.9,242.5,-451.8,245.2,-450.8,257.9,-415.7,253.9,-381.6,249.2]],[3,6.2,22.7,[-164.6,-149.0,-170.3,-157.8,-181.2,-150.6,-175.5,-141.8]],[4,50.0,89.5,[-141.7,-343.3,-127.9,-337.0,-127.0,-338.4,-117.1,-354.0,-127.9,-359.7,-135.0,-355.1]],[0,23.8,40.3,[-481.8,-285.4,-470.5,-279.8,-464.4,-281.7,-469.6,-295.8]],[1,4.9,33.4,[-604.8,401.2,-616.5,402.7,-616.0,406.3,-614.9,413.4,-602.8,417.1]],[3,7.1,45.8,[-605.3,149.8,-612.9,161.4,-609.1,164.4,-612.8,168.9,-609.2,172.2,-611.1,174.2,-604.7,178.6,-591.0,160.3]],[4,-2.3,37.2,[-494.8,190.4,-490.1,227.7,-474.0,225.7,-475.8,211.3,-468.2,210.4,-471.1,187.4]],[5,-5.6,17.4,[-430.9,222.2,-443.2,224.6,-440.9,238.2,-427.5,236.6]],[0,-5.2,21.9,[-443.7,153.7,-478.9,158.4,-499.7,161.2,-496.9,183.6,-476.6,181.0,-477.1,177.7,-475.9,177.5,-457.8,175.2,-441.7,172.0]],[1,5.5,30.6,[-555.3,423.3,-542.6,420.4,-529.7,416.9,-532.7,407.2,-558.5,413.4]],[3,5.9,31.0,[-551.7,433.1,-540.1,429.4,-542.6,420.4,-555.3,423.3]],[4,6.0,31.1,[-524.5,425.1,-527.3,416.2,-529.7,416.9,-542.6,420.4,-540.1,429.4]],[5,6.1,31.2,[-514.8,412.3,-519.0,413.6,-527.3,416.2,-524.5,425.1,-512.0,421.1]],[0,6.3,31.4,[-496.3,406.5,-514.8,412.3,-512.0,421.1,-493.6,415.1]],[1,6.3,31.4,[-480.4,401.8,-493.0,405.5,-496.3,406.5,-493.6,415.1,-477.8,410.2]],[3,5.8,30.9,[-482.2,394.9,-494.9,398.3,-493.0,405.5,-480.4,401.8]],[4,5.8,30.9,[-520.7,406.5,-519.0,413.6,-514.8,412.3,-496.3,406.5,-493.0,405.5,-494.9,398.3]],[5,5.7,30.8,[-532.7,407.2,-529.7,416.9,-527.3,416.2,-519.0,413.6,-520.7,406.5]],[0,-5.3,19.8,[-370.2,393.4,-370.7,378.9,-382.7,379.7,-387.2,380.4,-383.9,394.7]],[1,-4.2,20.9,[-390.2,395.8,-383.9,394.7,-387.2,380.4,-392.2,381.2]],[3,-3.5,21.6,[-398.2,382.2,-396.2,396.3,-390.2,395.8,-392.2,381.2]],[4,-2.3,22.8,[-411.5,384.3,-409.9,398.4,-396.2,396.3,-398.2,382.2,-404.3,383.2]],[5,-0.6,24.5,[-421.3,385.7,-419.8,399.5,-409.9,398.4,-411.5,384.3]],[0,0.7,25.8,[-428.6,400.4,-419.8,399.5,-421.3,385.7,-430.0,387.2,-429.9,390.7]],[1,1.9,27.0,[-438.5,391.9,-437.1,401.7,-428.6,400.4,-429.9,390.7]],[3,3.4,28.5,[-454.4,394.8,-453.0,404.5,-437.1,401.7,-438.5,391.9]],[4,4.9,30.0,[-468.2,398.6,-466.4,406.7,-453.0,404.5,-454.4,394.8]],[5,-5.7,23.3,[-366.6,365.7,-389.8,371.6,-387.2,380.4,-382.7,379.7,-382.8,377.1,-364.2,376.4]],[0,-3.8,21.3,[-405.8,375.9,-404.3,383.2,-398.2,382.2,-392.2,381.2,-387.2,380.4,-389.8,371.6]],[1,-1.7,24.4,[-434.0,383.3,-433.0,387.2,-430.0,387.2,-421.3,385.7,-411.5,384.3,-404.3,383.2,-405.8,375.9]],[3,2.0,28.3,[-475.1,393.5,-473.6,400.1,-468.2,398.6,-454.4,394.8,-438.5,391.9,-429.9,390.7,-430.0,387.2,-433.0,387.2,-434.0,383.3]],[4,-5.7,36.7,[-309.8,482.5,-324.8,502.9,-336.8,491.3,-337.3,464.5,-326.1,454.6,-338.9,442.5,-355.7,456.3,-355.6,459.1,-355.1,497.2,-350.0,502.9,-340.5,513.4,-315.8,512.0,-297.0,492.2]],[5,-7.5,35.5,[-356.6,405.8,-353.9,426.2,-324.1,450.7,-307.2,436.5,-339.6,389.8]],[0,13.1,42.1,[-494.1,504.9,-497.8,514.6,-478.8,521.8,-477.2,517.6,-476.5,515.6,-475.1,512.1]],[3,-5.5,30.5,[-432.9,267.8,-430.6,287.1,-413.7,285.1,-416.1,265.7]],[4,-7.5,21.5,[-361.6,365.2,-359.2,376.6,-351.8,375.0,-343.3,373.2,-345.8,361.8]],[5,-3.5,13.0,[-435.2,310.1,-436.9,312.9,-436.2,316.0,-433.2,317.8,-430.0,316.7,-428.2,313.9,-428.8,312.1,-429.2,310.9,-431.9,309.3]],[1,-7.5,25.0,[-49.8,-75.7,-53.8,-77.4,-70.1,-71.8,-48.6,-67.5,-45.6,-68.4,-43.3,-57.5,16.9,-66.3,15.2,-74.5,-15.5,-73.6]],[3,-7.5,28.5,[-113.6,-64.6,-111.0,-47.8,-84.3,-52.7,-85.6,-66.6,-90.5,-65.8,-91.8,-67.0,-94.3,-66.8,-95.2,-64.9,-104.0,-64.1,-105.3,-64.8,-107.8,-64.5,-108.7,-62.8]],[4,-7.5,32.0,[-81.6,-52.4,-47.1,-55.9,-48.6,-67.5,-70.1,-71.8,-83.6,-70.3]],[5,-7.5,35.5,[-158.2,-39.8,-111.0,-47.8,-113.6,-64.6,-127.1,-63.7,-159.1,-55.9,-158.8,-50.4]],[0,3.1,26.1,[23.8,574.1,6.2,589.5,11.6,595.8,29.3,580.3]],[1,7.4,29.1,[-378.5,-194.9,-372.0,-181.7,-366.3,-184.5,-372.8,-197.7]],[3,0.0,25.1,[-261.2,-105.1,-257.1,-105.3,-249.3,-107.7,-249.8,-109.8,-274.4,-112.3,-274.7,-106.1,-274.8,-104.3,-271.8,-104.0,-261.3,-102.9]],[0,-7.5,15.5,[-253.5,-30.6,-253.5,-25.4,-227.7,-29.6,-221.8,-30.5,-222.9,-38.0,-235.8,-34.3]],[5,-7.5,18.5,[-253.5,-30.6,-296.4,-24.5,-296.3,-21.8,-293.4,-22.0,-291.8,-21.6,-284.8,-22.5,-284.0,-21.9,-253.5,-25.4]],[1,49.5,72.5,[-58.0,-370.9,-48.0,-367.0,-41.5,-381.2,-51.9,-385.5]],[3,50.4,95.9,[-69.7,-370.1,-60.7,-389.0,-80.7,-397.8,-89.9,-378.6]],[2,49.6,112.1,[-98.6,-368.4,-115.0,-341.9,-97.3,-331.6,-82.8,-358.7]],[5,11.8,28.3,[-189.1,-190.0,-185.0,-182.4,-172.8,-190.1,-176.5,-196.4]],[1,4.7,33.7,[-189.0,-144.2,-190.4,-147.6,-199.1,-143.7,-197.3,-140.2,-198.0,-137.9,-198.0,-135.4,-197.1,-133.2,-195.6,-131.3,-193.6,-130.0,-191.2,-129.3,-188.8,-129.5,-186.6,-130.5,-184.7,-132.1,-183.5,-134.4,-183.1,-136.9,-183.5,-139.4,-184.7,-141.6,-186.6,-143.2]],[3,30.3,45.8,[125.6,-373.1,119.9,-365.3,125.3,-361.3,127.5,-359.7,133.2,-367.5,130.5,-369.4]],[4,-5.5,23.5,[-451.2,211.1,-449.7,219.7,-431.1,216.3,-432.7,207.7]],[5,24.3,47.3,[-433.7,-309.0,-412.3,-324.1,-418.4,-332.8,-439.8,-317.7]],[0,-7.1,31.6,[-406.2,192.2,-414.0,155.9,-426.9,158.3,-419.0,195.0]],[2,-7.5,58.4,[-404.9,198.7,-402.7,212.3,-402.2,230.8,-385.8,229.2,-387.5,210.9,-387.8,207.5,-388.7,197.5]],[2,39.3,92.3,[4.1,-303.6,1.4,-301.8,-0.6,-297.6,-2.0,-292.2,-2.4,-287.0,-1.3,-277.3,0.3,-272.5,2.7,-268.4,4.6,-266.3,6.7,-265.4,8.7,-265.7,10.4,-266.3,12.2,-267.6,14.4,-271.7,16.0,-277.5,16.3,-283.0,15.9,-289.0,14.3,-294.4,12.4,-298.7,10.2,-301.9,7.7,-303.6]],[4,-7.0,11.3,[433.1,-533.0,450.1,-526.3,476.7,-593.5,459.8,-600.2]],[2,-7.0,64.0,[449.3,-426.9,474.4,-417.0,499.7,-476.0,497.6,-476.9,501.0,-484.9,480.3,-493.4,476.5,-484.2,472.9,-485.7]],[3,-13.5,38.5,[519.2,-575.4,545.3,-589.6,532.5,-613.2,506.3,-598.9,508.9,-594.3]],[2,-7.0,41.9,[478.9,-570.8,498.7,-552.8,519.2,-575.4,503.1,-590.0,499.3,-593.4]],[2,-7.0,45.3,[458.9,-529.4,484.0,-519.5,496.0,-549.7,470.9,-559.7]],[0,19.0,35.5,[-380.2,596.1,-381.8,595.6,-382.9,597.4,-385.1,600.9,-388.0,603.2,-390.8,604.4,-391.6,603.8,-394.0,602.3,-395.2,603.7,-392.3,605.5,-388.4,606.4,-383.8,603.2,-381.4,599.6]],[1,16.4,50.2,[-392.4,558.6,-414.5,556.7,-421.9,559.6,-422.8,568.5,-411.7,569.8,-412.4,579.7,-402.2,579.2,-402.1,568.1,-391.1,564.7,-390.3,562.5,-390.4,560.0]],[3,22.2,37.7,[-530.6,-231.0,-534.1,-231.7,-537.1,-234.3,-539.9,-233.2,-542.1,-231.3,-541.8,-228.4,-539.9,-225.1,-540.2,-221.1,-538.1,-217.9,-535.1,-217.4,-530.8,-218.9,-526.6,-222.5,-525.6,-226.5,-526.0,-229.5,-528.2,-231.3]],[4,37.7,62.8,[-280.1,-441.7,-275.3,-446.7,-271.1,-451.2,-284.7,-460.1,-291.5,-450.6]],[5,38.2,63.3,[-271.1,-451.2,-267.9,-454.3,-264.0,-458.0,-278.3,-467.6,-284.7,-460.1]],[0,33.8,58.9,[-294.4,-415.6,-281.8,-408.4,-275.5,-418.1,-277.9,-419.8,-287.5,-425.3,-288.2,-424.1]],[1,31.7,56.8,[-281.8,-408.4,-276.9,-404.8,-270.9,-400.3,-264.5,-409.5,-269.5,-413.5,-274.0,-417.2,-275.5,-418.1]],[3,65.9,91.0,[-254.7,-460.2,-257.8,-457.1,-259.2,-455.6,-250.9,-447.9,-246.9,-453.5]],[4,64.3,86.0,[-246.9,-453.5,-250.9,-447.9,-243.2,-440.7,-239.1,-446.6,-245.8,-452.6]],[5,34.8,88.6,[-243.2,-440.7,-250.9,-447.9,-259.3,-437.0,-250.7,-429.9]],[0,32.4,57.5,[-250.7,-429.9,-259.3,-437.0,-274.0,-417.2,-269.5,-413.5,-264.5,-409.5]],[1,36.6,53.1,[25.0,-325.6,21.5,-320.8,29.5,-315.1,32.9,-320.2,30.2,-322.0,31.5,-323.9,28.8,-325.7,27.5,-323.9]],[3,-0.3,41.5,[156.5,-160.2,164.3,-153.9,169.5,-160.7,168.2,-161.7,169.5,-163.4,167.6,-164.8,168.5,-166.1,166.5,-167.6,165.4,-166.3,162.8,-168.2]],[4,24.6,57.6,[202.5,-529.0,235.7,-503.7,238.1,-506.9,243.9,-529.3,243.9,-553.1,234.7,-551.2,222.8,-559.5]],[5,6.6,52.1,[-579.3,75.4,-570.1,88.4,-558.6,79.0,-555.9,76.8,-553.2,74.5,-561.4,66.1]],[0,6.4,31.5,[-565.2,95.2,-554.7,84.3,-558.6,79.0,-570.1,88.4]],[1,6.2,38.1,[-323.3,-174.3,-321.2,-159.9,-304.6,-161.9,-306.5,-176.2,-314.3,-175.3]],[3,6.0,42.0,[339.8,-577.5,360.2,-575.3,366.9,-624.3,345.2,-626.2]],[4,-7.5,21.5,[-421.1,64.3,-407.8,69.8,-395.6,55.4,-406.2,47.6]],[5,10.1,26.6,[-499.7,475.1,-488.7,471.8,-489.8,468.1,-500.8,471.4]],[4,0.7,19.0,[-158.9,-85.2,-170.5,-85.2,-170.2,-78.6,-166.1,-79.0,-150.0,-80.4,-150.0,-84.8]],[5,6.7,34.6,[-410.5,460.1,-439.1,459.5,-442.0,461.3,-431.9,495.7,-430.0,497.3,-406.6,501.9,-406.8,483.2,-406.8,481.3,-421.6,480.7,-421.5,474.7,-415.8,474.7,-415.5,479.3,-411.8,479.3,-411.8,474.7,-410.6,474.7]],[0,2.8,31.4,[-406.6,501.9,-365.9,510.9,-364.3,509.3,-364.8,484.2,-366.2,482.6,-406.8,483.2]],[1,7.9,33.9,[-196.9,608.0,-216.9,611.4,-218.0,626.6,-198.5,626.2,-198.5,627.6,-193.3,627.7]],[3,6.5,42.5,[-185.6,623.5,-167.3,617.8,-172.3,601.1,-183.9,604.4,-184.3,603.3,-189.1,604.3]],[4,5.6,30.7,[-466.4,406.7,-468.2,398.6,-473.6,400.1,-471.7,407.6]],[5,25.9,90.4,[-209.3,-425.9,-232.4,-390.1,-219.1,-382.2,-196.6,-416.8]],[0,23.3,58.6,[-232.4,-390.1,-239.6,-378.8,-238.5,-360.8,-233.4,-360.1,-219.1,-382.2]],[3,29.0,57.5,[-303.6,-372.5,-298.3,-367.3,-269.5,-390.8,-272.3,-398.7,-282.0,-389.0,-292.5,-384.5]],[4,17.8,57.3,[6.8,-154.4,16.0,-178.9,1.4,-184.0,-8.4,-158.0,-7.5,-154.9,-4.6,-151.7,-1.4,-150.7,2.5,-151.6,5.3,-153.0]],[5,16.0,59.0,[3.6,-147.2,4.4,-144.7,0.6,-143.6,1.3,-141.5,-5.4,-139.4,0.5,-120.3,36.3,-131.4,43.9,-134.0,34.8,-163.3,26.6,-159.9,22.7,-154.6,22.9,-153.0]],[0,50.9,79.9,[-14.3,-532.0,-9.9,-526.6,-5.6,-524.2,-9.2,-518.7,-0.3,-511.0,3.1,-508.6,13.0,-525.4,9.5,-527.5,19.6,-541.9,14.7,-544.9,7.2,-543.4,2.4,-542.3,-3.4,-540.3,-6.4,-538.6,-9.9,-536.2]],[1,51.2,83.7,[-14.3,-532.0,-27.5,-511.7,-18.7,-506.8,-19.9,-505.1,-9.1,-497.3,-0.3,-511.0,-9.2,-518.7,-13.1,-522.1,-9.9,-526.6]],[3,51.6,87.6,[-27.5,-511.7,-29.6,-512.1,-38.5,-498.3,-37.4,-497.7,-38.3,-491.6,-27.4,-484.3,-18.2,-497.4,-22.2,-501.3,-19.9,-505.1,-18.7,-506.8]],[4,7.7,29.4,[-372.8,-197.7,-366.3,-184.5,-364.2,-179.8,-349.7,-187.7,-356.2,-201.0,-363.3,-214.9,-377.8,-207.9]],[5,6.9,25.2,[-428.4,-195.8,-432.3,-197.8,-437.7,-189.8,-435.6,-188.3,-436.2,-187.2,-431.6,-184.2,-430.9,-185.4,-426.0,-183.1,-424.2,-186.9]],[1,-7.5,24.4,[-353.2,344.5,-357.1,334.9,-408.7,345.6,-405.8,358.0,-352.8,347.5]],[3,-7.5,21.5,[7.4,-106.3,7.6,-99.7,27.5,-101.9,26.7,-112.6,21.7,-111.0,16.3,-109.5,9.2,-106.9]],[4,51.8,91.3,[-158.0,-404.6,-145.1,-394.3,-130.2,-416.7,-143.9,-424.3]],[5,-1.7,26.8,[-489.5,67.7,-472.5,85.1,-458.7,71.5,-469.6,60.5,-462.8,53.9,-469.0,47.6]],[0,26.3,63.3,[188.4,-504.1,168.2,-475.7,172.2,-472.8,168.0,-467.3,171.4,-465.1,175.7,-470.8,181.8,-466.1,184.4,-469.3,182.3,-470.7,201.1,-495.2]],[1,1.2,17.7,[-519.5,283.6,-501.1,281.8,-499.2,295.4,-494.9,294.7,-497.2,279.1,-499.0,277.7,-500.7,277.0,-519.9,279.4]],[4,31.0,47.5,[-276.9,-404.8,-270.9,-400.3,-264.5,-409.5,-269.5,-413.5]],[0,57.9,88.3,[-91.8,-525.5,-78.3,-516.7,-66.6,-535.6,-94.2,-558.2,-103.3,-543.7,-87.3,-532.5]],[1,-7.3,21.7,[-419.0,195.0,-414.6,214.7,-402.7,212.3,-404.9,198.7,-406.2,192.2]],[3,-3.3,19.7,[-457.2,77.0,-472.0,91.9,-466.6,97.3,-451.7,82.5]],[4,-5.3,26.6,[-457.8,175.2,-452.6,202.0,-436.5,198.9,-441.7,172.0]],[5,1.0,17.5,[-505.9,126.5,-496.1,114.2,-500.2,111.0,-510.0,123.3]],[0,-7.5,9.0,[-387.5,210.9,-372.6,209.6,-372.7,205.4,-387.8,207.5]],[1,-7.5,25.0,[-381.6,249.2,-381.3,251.8,-371.3,250.0,-368.7,249.5,-371.5,225.7,-384.6,226.9,-383.2,236.9]],[3,-3.9,12.6,[341.4,-380.2,334.4,-385.5,316.8,-362.7,327.2,-361.8,330.8,-366.5]],[4,11.9,28.4,[-495.8,504.6,-506.8,500.3,-502.8,508.0,-497.5,510.2]],[5,-7.2,9.3,[-146.3,443.3,-157.7,446.5,-155.7,453.5,-175.8,459.3,-173.5,467.2,-142.0,458.2]],[0,19.3,35.8,[30.8,-172.1,34.7,-184.7,31.8,-185.7,25.9,-170.0,29.9,-169.4]],[1,1.2,33.7,[-96.9,-104.2,-147.1,-108.5,-153.5,-108.5,-152.8,-104.7,-158.6,-104.7,-158.9,-85.2,-150.0,-84.8,-150.0,-80.4,-96.9,-82.6,-96.5,-99.2]],[4,21.6,63.7,[-354.5,-349.4,-344.2,-339.5,-332.3,-352.0,-342.6,-361.8]],[5,16.1,32.6,[-142.8,-220.1,-146.7,-214.3,-142.8,-211.7,-141.8,-210.9,-137.2,-206.8,-132.7,-213.5,-132.4,-214.5,-137.1,-217.6,-138.2,-217.6,-137.6,-218.6,-141.1,-220.9,-142.2,-222.4,-143.4,-220.5]],[0,32.9,49.4,[56.7,-301.7,53.2,-296.9,61.2,-291.2,64.6,-296.4,61.9,-298.2,63.2,-300.0,60.5,-301.8,59.2,-300.0]],[1,36.4,52.9,[30.7,-267.4,27.2,-262.7,35.1,-257.0,38.6,-262.1,35.9,-263.9,37.2,-265.8,34.5,-267.6,33.2,-265.7]],[4,4.5,21.0,[-600.8,389.2,-590.0,387.5,-591.8,378.7,-602.1,380.5]],[5,5.2,21.7,[-581.9,255.3,-595.3,236.1,-606.1,237.3,-605.8,239.4,-599.7,238.6]],[2,7.5,73.4,[-584.0,-27.3,-575.5,-16.9,-573.4,-14.6,-570.2,-16.3,-569.2,-18.2,-568.2,-21.5,-565.4,-22.8,-563.4,-24.8,-562.4,-27.9,-560.0,-31.4,-556.9,-34.7,-553.7,-38.2,-552.8,-41.1,-552.8,-43.7,-552.0,-44.9,-550.3,-47.9,-550.8,-49.7,-552.1,-51.4,-553.1,-52.9,-553.2,-54.8,-553.6,-56.8,-555.9,-58.3,-559.3,-57.9,-563.3,-53.7,-565.5,-52.7,-569.0,-53.2,-572.4,-55.8,-571.9,-58.7,-569.0,-62.9,-568.6,-64.9,-569.5,-67.9,-580.6,-76.5,-596.3,-56.3,-579.5,-36.0]],[2,7.5,73.4,[-579.5,-36.0,-584.0,-27.3,-575.5,-16.9,-573.4,-14.6,-570.2,-16.3,-569.2,-18.2,-568.2,-21.5,-565.4,-22.8,-563.4,-24.8,-562.4,-27.9,-560.0,-31.4,-556.9,-34.7,-553.7,-38.2,-552.8,-41.1,-552.8,-43.7,-552.0,-44.9,-550.3,-47.9,-550.8,-49.7,-552.1,-51.4,-553.1,-52.9,-553.2,-54.8,-553.6,-56.8,-555.9,-58.3,-559.3,-57.9,-563.3,-53.7,-565.5,-52.7,-569.0,-53.2,-571.3,-47.3,-572.2,-43.6,-573.3,-38.4,-576.6,-40.4]],[3,7.4,46.1,[-569.0,-53.2,-572.4,-55.8,-571.9,-58.7,-569.0,-62.9,-568.6,-64.9,-569.5,-67.9,-580.6,-76.5,-596.3,-56.3,-579.5,-36.0,-576.6,-40.4,-573.3,-38.4,-572.2,-43.6,-571.3,-47.3]],[4,32.6,49.1,[88.3,-230.9,98.8,-245.0,87.3,-253.2,77.5,-239.2]],[5,-13.5,18.1,[483.6,-512.5,497.8,-547.8,519.3,-572.5,547.3,-586.0,581.4,-591.0,576.6,-622.3,544.3,-617.5,532.5,-613.2,506.3,-598.9,508.9,-594.3,503.1,-590.0,499.3,-593.4,478.9,-570.8,470.9,-559.7,458.9,-529.4,456.4,-522.0]],[0,-7.0,22.0,[429.2,-500.1,422.1,-481.9,441.0,-474.5,448.1,-492.7]],[1,-7.0,16.0,[415.6,-586.0,424.3,-582.7,430.8,-600.1,422.1,-603.3]],[2,-7.0,64.0,[431.1,-384.6,434.2,-383.3,430.4,-374.0,450.1,-366.0,454.1,-375.8,457.5,-374.4,472.4,-410.8,446.1,-421.6]],[4,22.7,68.2,[-124.8,-271.9,-127.6,-266.7,-123.8,-265.0,-123.0,-262.7,-118.1,-260.0,-119.3,-259.7,-120.6,-259.6,-122.0,-256.7,-119.2,-255.5,-122.1,-249.1,-117.6,-247.0,-115.9,-250.5,-102.1,-244.6,-96.6,-256.8,-95.1,-256.1,-92.6,-261.0,-102.1,-264.6,-103.1,-261.8,-109.1,-263.7,-108.6,-265.1]],[4,-3.9,17.6,[297.1,-185.5,301.0,-185.1,297.9,-192.2,300.1,-195.5,296.4,-195.9,294.1,-192.7]],[1,-13.5,17.6,[301.0,-185.1,305.1,-184.6,302.0,-191.8,304.2,-195.0,300.1,-195.5,297.9,-192.2]],[3,-13.5,17.6,[305.1,-184.6,308.9,-184.2,306.0,-191.2,308.1,-194.5,304.2,-195.0,302.0,-191.8]],[4,52.1,91.6,[-104.4,-455.6,-108.2,-457.7,-126.3,-429.6,-123.4,-427.6,-130.2,-416.7,-130.9,-415.6,-128.4,-413.2,-131.3,-409.0,-128.3,-407.0,-118.3,-422.0,-115.0,-425.9,-106.2,-440.5,-104.6,-442.7,-96.9,-454.6,-102.8,-458.2]],[5,1.2,24.9,[-423.6,410.9,-421.9,429.1,-409.3,430.2,-410.1,408.8]],[1,7.8,24.3,[-590.3,13.4,-578.9,29.0,-574.4,25.1,-584.6,10.8]],[4,0.6,17.1,[-187.7,569.2,-194.8,570.9,-194.3,573.0,-195.4,573.3,-196.2,574.9,-195.6,576.4,-194.0,577.0,-192.9,578.0,-179.2,574.6,-180.9,567.5]],[0,22.9,54.8,[-477.3,-273.1,-488.1,-278.7,-496.9,-271.4,-496.5,-270.6,-496.8,-269.5,-480.3,-261.9,-476.1,-260.8,-477.3,-267.4,-476.8,-269.5]],[2,2.0,35.0,[341.2,-492.5,358.8,-492.5,358.5,-500.2,362.2,-500.5,362.5,-524.8,358.7,-524.8,358.2,-541.8,354.7,-543.3,349.7,-547.7,344.1,-547.6,338.3,-544.7]]];

    const wallBuckets = osmMaterials.map(() => ({ pos: [], uv: [], idx: [] }));
    const roofClay = { pos: [], idx: [] };
    const roofFlat = { pos: [], idx: [] };

    for (let bi = 0; bi < osmBuildings.length; bi++) {
      const [styleId, yBot, yTop, flat] = osmBuildings[bi];
      const nPts = flat.length >> 1;
      if (nPts < 3) continue;
      const wb = wallBuckets[styleId % wallBuckets.length];
      const hSpan = Math.max(4, yTop - yBot);
      const vTop = hSpan / 18;

      // Extrude walls (world-scaled UVs so every facade window keeps true architectural proportions!)
      const contour = new Array(nPts);
      for (let i = 0; i < nPts; i++) {
        const x0 = flat[i * 2], z0 = flat[i * 2 + 1];
        const j = (i + 1) % nPts;
        const x1 = flat[j * 2], z1 = flat[j * 2 + 1];
        contour[i] = new THREE.Vector2(x0, -z0);
        const edgeLen = Math.hypot(x1 - x0, z1 - z0);
        if (edgeLen < 0.2) continue;
        const uLen = edgeLen / 16;
        const b = wb.pos.length / 3;
        wb.pos.push(
          x0, yBot, z0,
          x1, yBot, z1,
          x0, yTop, z0,
          x1, yTop, z1
        );
        wb.uv.push(0, 0, uLen, 0, 0, vTop, uLen, vTop);
        wb.idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
      }

      // Triangulate roof polygon cleanly (handles arbitrary L-shaped / U-shaped / courtyard buildings!)
      const tris = THREE.ShapeUtils.triangulateShape(contour, []);
      if (tris && tris.length > 0) {
        const rb = (styleId === 2 || hSpan > 36) ? roofFlat : roofClay;
        const rBase = rb.pos.length / 3;
        for (let i = 0; i < nPts; i++) {
          rb.pos.push(flat[i * 2], yTop + 0.05, flat[i * 2 + 1]);
        }
        for (let ti = 0; ti < tris.length; ti++) {
          const tri = tris[ti];
          rb.idx.push(rBase + tri[0], rBase + tri[1], rBase + tri[2]);
        }
        if (yBot >= 14.0) {
          const bBase = roofFlat.pos.length / 3;
          for (let i = 0; i < nPts; i++) roofFlat.pos.push(flat[i * 2], yBot, flat[i * 2 + 1]);
          for (let ti = 0; ti < tris.length; ti++) {
            const tri = tris[ti];
            roofFlat.idx.push(bBase + tri[0], bBase + tri[2], bBase + tri[1]);
          }
        }
      }
    }

    // Add 6 merged wall meshes + 2 merged roof meshes (ONLY 8 Draw Calls for all 332 real buildings!)
    wallBuckets.forEach((wb, si) => {
      if (wb.idx.length === 0) return;
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(wb.pos, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(wb.uv, 2));
      g.setIndex(wb.idx); g.computeVertexNormals();
      grp.add(new THREE.Mesh(g, osmMaterials[si]));
    });
    [{ b: roofClay, m: roofTileMat }, { b: roofFlat, m: roofFlatMat }].forEach(({ b, m }) => {
      if (b.idx.length === 0) return;
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(b.pos, 3));
      g.setIndex(b.idx); g.computeVertexNormals();
      grp.add(new THREE.Mesh(g, m));
    });

    // C. Real OpenStreetMap Parks/Gardens/Lawns (28 exact polygons, 1 Draw Call)
    const osmParks = [[44.7,[2.3,-210.1,34.1,-196.9,49.2,-208.2,48.8,-210.7,23.5,-230.8,18.7,-231.6,13.3,-230.2,2.2,-216.3,1.1,-212.9]],[21.1,[408.8,-564.2,419.4,-571.3,439.8,-624.4,467.0,-663.6,461.5,-677.3,446.2,-677.2,445.7,-679.1,438.8,-679.7,433.6,-684.9,427.6,-687.4,423.5,-678.3,422.0,-681.0,403.6,-688.1,395.2,-682.9,383.1,-556.4,386.6,-550.3,386.6,-546.5,390.5,-544.4,400.4,-567.6]],[51.2,[-0.6,-425.5,47.1,-390.4,110.6,-341.8,116.2,-340.4,138.8,-370.3,144.1,-387.7,141.7,-397.7,134.4,-408.0,83.8,-441.1,55.1,-468.7,44.4,-457.2,21.5,-470.8]],[66.0,[-38.3,-329.6,-19.0,-320.8,7.9,-357.9,12.4,-354.8,15.9,-355.5,17.3,-358.5,16.7,-363.6,-19.2,-388.6,-40.9,-341.6]],[13.1,[-453.9,301.2,-449.9,330.9,-418.2,324.3,-412.3,321.6,-409.4,317.1,-412.1,300.8,-414.3,296.6]],[55.7,[53.4,-372.0,48.7,-365.7,50.4,-364.4,44.7,-356.6,56.0,-370.1]],[57.4,[43.6,-367.5,38.8,-361.3,43.5,-357.7,47.9,-363.5,46.1,-364.9,52.3,-373.0,51.0,-374.0,45.2,-366.4]],[47.4,[47.4,-342.5,48.7,-334.7,50.0,-332.8,64.6,-322.2,66.8,-321.6,73.8,-322.5]],[48.3,[62.5,-352.8,57.5,-346.7,62.1,-343.0,67.0,-349.3,65.5,-350.6,71.7,-358.4,70.0,-359.7,63.7,-351.9]],[54.6,[55.3,-394.7,63.7,-387.3,69.8,-376.8,73.7,-377.2,80.4,-375.7,80.1,-379.0,78.4,-382.5,72.1,-389.2,57.8,-396.1]],[53.5,[232.3,-348.8,232.6,-351.0,231.4,-353.1,229.1,-353.9,226.8,-353.1,225.6,-351.2,225.9,-348.9,227.4,-347.3,229.6,-346.9]],[40.1,[-455.2,549.2,-460.5,562.3,-427.2,576.0,-426.2,564.6,-429.6,563.6,-428.5,559.8]],[47.6,[-77.2,-262.6,-84.4,-243.0,-35.9,-223.3,-22.8,-259.8,-32.5,-263.7,-34.7,-258.3,-56.1,-267.0,-60.7,-255.6]],[35.8,[-206.8,-261.4,-192.6,-214.7,-190.0,-213.4,-165.9,-233.9,-153.7,-239.5,-143.7,-242.4,-135.8,-256.9,-186.6,-280.0,-195.7,-270.6]],[43.4,[63.9,-341.9,79.6,-329.7,85.0,-337.3,87.6,-336.2,91.5,-342.7,74.1,-355.5]],[63.4,[36.4,-362.1,42.5,-369.8,44.3,-368.9,48.8,-375.4,15.4,-399.6,4.6,-386.1]],[64.3,[-35.8,-331.0,-28.1,-323.3,-16.2,-318.8,1.2,-313.1,7.4,-304.5,12.3,-304.3,13.9,-305.6,13.7,-308.0,1.8,-316.0,-22.9,-326.3,-27.9,-329.8,-31.4,-334.0,-33.4,-333.7]],[46.5,[6.6,-218.8,7.6,-217.3,9.5,-221.7,13.5,-225.9,17.7,-226.4,22.6,-222.7,30.1,-224.5,22.3,-230.8,19.2,-231.2,12.9,-228.3]],[45.7,[18.9,-218.0,19.6,-220.2,18.9,-222.2,17.2,-223.5,15.1,-223.5,13.2,-222.2,12.6,-219.9,13.6,-217.7,15.7,-216.7]],[44.2,[23.2,-220.1,22.4,-217.1,20.0,-214.6,14.6,-213.8,12.1,-215.3,3.8,-213.0,2.0,-210.7,16.4,-205.6,18.6,-206.1,32.3,-221.2]],[43.8,[25.4,-201.3,33.9,-197.7,48.5,-208.4,48.2,-210.6,46.1,-212.3,44.8,-210.6,41.6,-212.6,43.2,-214.9,39.6,-217.6,38.0,-217.6]],[32.9,[71.7,-151.4,73.4,-146.4,77.1,-148.6,85.1,-159.8,83.7,-160.2,79.5,-158.0,76.6,-158.4,74.0,-162.9,71.5,-163.2,73.8,-152.1]],[30.9,[72.7,-169.0,76.4,-165.5,77.4,-166.6,79.5,-166.8,80.8,-165.5,86.2,-166.7,83.6,-177.6,80.7,-181.9]],[21.5,[506.2,-697.4,476.9,-656.0,479.2,-654.5,473.9,-647.2,471.7,-648.9,457.9,-629.6,443.6,-605.9,447.0,-604.9,444.5,-599.3,440.7,-600.4,425.8,-569.2,424.4,-545.7,430.6,-536.9,454.6,-603.3,477.7,-594.7,540.5,-626.4]],[8.3,[325.9,-274.3,327.3,-276.2,310.8,-278.0,308.3,-284.0,304.7,-284.2,301.6,-279.8,302.0,-277.2]],[38.9,[176.4,-187.1,186.7,-182.1,193.4,-181.9,198.8,-183.0,204.1,-185.8,206.9,-188.5,206.5,-190.1,202.1,-188.1,199.0,-188.5,195.7,-192.9,195.5,-195.7,196.4,-198.1,195.3,-200.1,195.4,-202.2,194.0,-203.2,186.2,-201.4]],[11.8,[378.9,-475.5,386.1,-495.2,381.2,-497.3,382.7,-501.5,378.4,-503.1,375.8,-475.6]],[28.5,[196.0,-384.0,245.0,-382.0,266.0,-412.0,242.0,-432.0,206.0,-416.0]]];
    const pkPos = [], pkIdx = [];
    for (let pi = 0; pi < osmParks.length; pi++) {
      const [py, flat] = osmParks[pi];
      const nPts = flat.length >> 1;
      if (nPts < 3) continue;
      const contour = new Array(nPts);
      for (let i = 0; i < nPts; i++) contour[i] = new THREE.Vector2(flat[i * 2], -flat[i * 2 + 1]);
      const tris = THREE.ShapeUtils.triangulateShape(contour, []);
      if (tris && tris.length > 0) {
        const pBase = pkPos.length / 3;
        for (let i = 0; i < nPts; i++) pkPos.push(flat[i * 2], py, flat[i * 2 + 1]);
        for (let ti = 0; ti < tris.length; ti++) {
          const tri = tris[ti];
          pkIdx.push(pBase + tri[0], pBase + tri[1], pBase + tri[2]);
        }
      }
    }
    if (pkIdx.length > 0) {
      const pkGeo = new THREE.BufferGeometry();
      pkGeo.setAttribute('position', new THREE.Float32BufferAttribute(pkPos, 3));
      pkGeo.setIndex(pkIdx); pkGeo.computeVertexNormals();
      grp.add(new THREE.Mesh(pkGeo, new THREE.MeshLambertMaterial({ color: 0x2e7d32, side: THREE.DoubleSide })));
    }

    // D. Real OpenStreetMap Trees (159 race-day safe positions: Umbrella Stone Pines + Arched Riviera Palms — ZERO broccoli!)
    // Format: [type (0=Stone Pine, 1=Riviera Palm), x, y, z, scale]
    const osmTrees = [[1,-131.5,35.6,-225.4,1.08],[1,-127.5,36.8,-231.3,0.93],[1,-138.9,35.1,-227.1,0.88],[0,-272.6,5.1,440.9,0.98],[0,-300.7,4.7,398.9,1.03],[0,-304.4,4.6,388.7,1.03],[0,-287.1,4.9,424.4,1.13],[0,-318.4,4.2,352.6,1.13],[0,-321.7,4.2,342.0,0.98],[0,-326.6,4.2,328.5,1.18],[0,-329.5,4.1,319.3,1.08],[0,-333.8,4.1,304.2,1.08],[0,-336.3,4.1,294.5,0.88],[0,-344.0,4.0,265.6,0.93],[1,-402.8,23.8,-142.7,1.13],[1,-377.7,22.9,-130.7,0.93],[1,-367.1,22.5,-131.4,0.93],[1,-331.0,23.2,-146.7,0.98],[1,-335.4,23.1,-143.1,0.88],[1,-338.7,22.6,-137.8,1.13],[1,-330.1,22.4,-138.7,1.08],[1,-296.3,20.8,-129.8,0.88],[1,-287.5,19.6,-124.9,1.18],[1,-277.5,20.1,-126.5,1.18],[1,-260.1,22.1,-130.9,1.18],[1,-249.4,21.2,-125.8,0.88],[1,-240.5,20.3,-123.6,0.98],[1,-223.4,19.0,-121.2,0.93],[1,-272.2,5.0,503.2,0.93],[0,-230.8,2.2,-21.1,1.08],[0,-247.9,2.2,-18.9,0.98],[0,-255.3,2.2,-18.7,1.18],[0,-263.8,2.2,-17.8,1.08],[0,-277.9,2.1,-15.7,1.13],[1,-298.3,2.1,-11.5,1.03],[0,-287.6,2.1,-14.7,1.13],[1,-446.7,35.1,507.4,0.93],[1,-455.8,34.4,505.4,0.88],[1,-465.8,33.5,502.1,0.88],[1,-487.4,30.9,487.9,0.98],[1,-505.7,29.8,486.7,0.98],[1,7.4,68.6,-422.8,1.18],[1,26.3,67.4,-417.5,1.08],[1,88.3,43.2,-361.1,0.88],[1,105.9,41.0,-367.9,0.93],[1,70.0,53.9,-387.2,0.93],[1,82.6,61.1,-437.0,1.08],[1,86.4,57.9,-427.4,1.18],[1,89.1,58.1,-432.2,1.08],[1,95.1,54.7,-425.9,0.93],[1,102.9,51.2,-421.8,1.13],[1,103.9,49.4,-414.9,0.88],[1,111.5,47.3,-415.8,1.08],[1,121.1,43.5,-409.2,0.93],[1,129.7,40.9,-402.9,0.88],[1,139.4,42.5,-387.5,1.13],[1,136.8,42.6,-375.1,0.88],[1,241.6,31.3,-378.2,1.08],[1,226.6,46.7,-375.3,1.03],[1,242.4,28.3,-399.5,1.08],[1,265.0,18.6,-391.6,1.03],[1,256.7,24.7,-389.8,1.18],[1,277.4,27.3,-402.1,0.93],[1,247.8,32.1,-441.2,1.18],[1,243.4,32.7,-447.9,0.88],[1,248.4,33.5,-457.0,0.98],[1,235.0,39.0,-454.1,1.08],[1,226.8,39.8,-451.5,0.93],[1,204.3,42.1,-425.7,0.98],[1,199.0,42.2,-421.2,1.08],[1,195.5,42.2,-413.2,0.93],[1,191.9,42.2,-406.5,0.88],[1,206.7,42.2,-411.4,1.03],[1,271.6,29.3,-417.5,1.18],[1,266.6,30.3,-425.3,1.18],[1,261.4,30.1,-418.7,1.08],[1,273.3,28.0,-407.8,1.13],[1,280.0,26.0,-388.2,1.13],[1,280.0,26.4,-393.8,0.93],[1,254.8,24.5,-396.6,1.03],[1,247.4,25.5,-402.1,1.03],[1,229.2,41.5,-404.8,1.18],[1,211.3,39.5,-400.4,1.18],[1,266.5,23.7,-383.8,0.93],[1,247.2,29.4,-386.2,1.18],[1,216.4,43.4,-379.3,1.03],[0,-311.0,4.4,375.4,0.88],[0,-314.1,4.3,364.8,1.03],[0,-345.5,4.0,256.1,1.03],[0,-346.8,3.9,245.3,1.13],[0,-348.6,3.9,236.1,0.93],[0,-351.4,3.8,219.4,0.88],[0,-357.6,3.7,163.4,1.13],[0,-357.8,3.7,150.0,1.03],[0,-358.4,3.7,138.7,1.18],[0,-358.1,3.7,124.4,1.03],[0,-339.0,4.5,14.6,1.18],[1,134.9,43.1,-312.3,1.13],[1,135.9,43.1,-304.8,1.03],[1,160.9,39.5,-290.3,1.03],[1,159.2,40.6,-297.3,1.03],[1,148.4,40.5,-307.5,1.18],[1,129.9,43.1,-297.3,1.18],[1,142.7,39.4,-302.4,0.98],[1,152.0,38.9,-293.0,1.08],[1,141.6,43.1,-311.3,1.03],[1,154.4,40.8,-303.4,1.08],[1,145.9,42.5,-285.2,0.98],[1,151.0,42.2,-277.4,0.88],[1,134.4,42.9,-290.9,0.93],[1,139.8,42.7,-286.7,0.93],[1,148.8,39.6,-299.2,1.13],[1,35.7,54.1,-291.4,0.88],[1,31.7,55.6,-285.3,0.98],[1,38.6,53.7,-278.9,0.88],[1,47.5,51.4,-273.4,0.98],[1,45.6,51.0,-284.3,1.08],[1,49.4,50.0,-281.1,0.98],[1,30.5,55.7,-295.6,1.13],[1,19.4,59.2,-304.4,0.98],[1,383.6,11.2,-471.9,1.03],[1,389.5,11.4,-479.9,0.98],[1,384.1,11.4,-480.5,1.13],[1,389.1,11.4,-486.3,0.98],[1,388.8,11.6,-492.8,0.98],[1,395.8,9.1,-489.0,0.88],[1,394.6,9.3,-496.5,0.98],[1,414.8,16.6,-524.9,1.03],[1,410.0,15.4,-523.2,0.93],[1,413.4,15.7,-519.9,1.18],[1,418.1,18.2,-531.4,0.88],[1,323.2,8.2,-303.6,1.08],[1,237.7,16.4,-430.9,1.08],[1,232.7,27.9,-430.3,1.18],[1,233.6,27.2,-426.6,0.93],[1,242.7,16.0,-425.9,1.13],[1,231.7,28.5,-421.4,0.88],[1,211.4,42.1,-416.8,0.93],[1,213.4,42.1,-424.1,1.13],[1,223.6,36.8,-420.8,1.03],[1,219.4,41.5,-434.2,1.13],[1,233.3,40.1,-442.3,1.18],[1,253.4,30.5,-417.9,1.08],[1,-505.1,20.1,82.9,0.93],[1,-500.5,20.0,77.7,1.13],[1,123.5,42.7,-266.2,1.0],[1,117.7,42.7,-259.9,1.12],[1,116.0,42.9,-273.0,1.24],[1,110.1,42.9,-266.9,1.0],[1,108.0,43.1,-283.3,1.12],[1,100.5,43.1,-279.3,1.24],[1,103.4,43.2,-294.4,1.0],[1,95.2,43.2,-292.0,1.12],[1,134.8,42.8,-366.8,1.24],[1,127.2,42.8,-372.5,1.0],[1,141.1,42.7,-375.4,1.12],[1,133.5,42.7,-381.0,1.24],[1,148.0,42.6,-384.7,1.0],[1,140.3,42.6,-390.4,1.12],[1,154.4,42.5,-393.4,1.24],[1,146.7,42.5,-399.0,1.0],[1,161.2,42.4,-402.7,1.12],[1,153.6,42.4,-408.4,1.24],[1,168.1,42.3,-412.1,1.0],[1,160.5,42.3,-417.7,1.12],[1,83.8,43.2,-323.9,1.24],[1,88.3,43.2,-331.2,1.0],[1,92.8,43.2,-338.6,1.12],[1,97.4,43.2,-346.0,1.24],[1,101.9,43.2,-353.4,1.0],[1,106.4,43.2,-360.8,1.12],[1,110.9,43.2,-368.2,1.24],[1,164.5,43.2,-312.0,1.0],[1,160.3,43.2,-301.7,1.12],[1,150.0,43.2,-297.5,1.24],[1,139.7,43.2,-301.7,1.0],[1,135.5,43.2,-312.0,1.12],[1,139.7,43.2,-322.3,1.24],[1,150.0,43.2,-326.5,1.0],[1,160.3,43.2,-322.3,1.12],[0,372,11.6,-504,0.95],[0,376,11.6,-520,1.06],[0,374,11.6,-538,1.17],[0,386,11.6,-548,1.28],[0,404,11.9,-550,0.95],[0,422,12.6,-546,1.06],[0,430,12.5,-532,1.17],[0,428,11.6,-514,1.28],[0,418,11.6,-500,0.95],[0,396,11.6,-498,1.06],[1,384,11.6,-508,1.17],[1,392,11.6,-536,1.28],[1,412,11.6,-538,0.95],[1,420,11.6,-520,1.06],[1,410,11.6,-506,1.17],[0,366,11.6,-512,1.28],[0,366,11.6,-530,0.95],[0,380,11.6,-554,1.06],[1,426,11.6,-502,1.17],[0,398,11.6,-544,1.28],[0,204,39.4,-396,1.19],[1,218,40.2,-392,0.95],[0,232,40.6,-398,1.07],[1,246,25.0,-408,1.19],[0,224,37.0,-418,0.95],[1,238,26.9,-424,1.07],[0,254,15.5,-422,1.19],[0,212,37.9,-412,0.95],[0,260,31.4,-505,1.07],[0,252,31.9,-518,1.19],[1,248,33.4,-536,0.95],[0,265,33.6,-542,1.07]];
    const pineList = osmTrees.filter(t => t[0] === 0);
    const palmList = osmTrees.filter(t => t[0] === 1);

    // 1. Mediterranean Umbrella Stone Pines (tall tapered bark trunk + flat wide umbrella dome + upper foliage layer)
    if (pineList.length > 0) {
      const pTrunkGeo = new THREE.CylinderGeometry(0.24, 0.42, 6.4, 7);
      const pCanopyGeo = new THREE.CylinderGeometry(3.2, 1.4, 2.0, 9);
      const pTopGeo = new THREE.CylinderGeometry(2.2, 3.0, 1.1, 9);
      const pTrunkIM = new THREE.InstancedMesh(pTrunkGeo, new THREE.MeshLambertMaterial({ color: 0x6d4c3d }), pineList.length);
      const pCanIM   = new THREE.InstancedMesh(pCanopyGeo, new THREE.MeshLambertMaterial({ color: 0x1e5628 }), pineList.length);
      const pTopIM   = new THREE.InstancedMesh(pTopGeo, new THREE.MeshLambertMaterial({ color: 0x2e6f34 }), pineList.length);
      pineList.forEach(([, tx, ty, tz, sc], i) => {
        const rot = i * 1.37;
        dm.rotation.set(0, rot, 0); dm.scale.set(sc, sc, sc);
        dm.position.set(tx, ty + 3.2 * sc, tz); dm.updateMatrix(); pTrunkIM.setMatrixAt(i, dm.matrix);
        dm.position.set(tx, ty + 6.4 * sc, tz); dm.updateMatrix(); pCanIM.setMatrixAt(i, dm.matrix);
        dm.position.set(tx, ty + 7.6 * sc, tz); dm.updateMatrix(); pTopIM.setMatrixAt(i, dm.matrix);
      });
      grp.add(pTrunkIM, pCanIM, pTopIM);
    }

    // 2. Riviera Palm Trees (slender ringed trunk + 6 arched radiating palm fronds!)
    if (palmList.length > 0) {
      const mTrunkGeo = new THREE.CylinderGeometry(0.18, 0.34, 7.2, 6);
      const mTrunkIM = new THREE.InstancedMesh(mTrunkGeo, new THREE.MeshLambertMaterial({ color: 0x8d6e63 }), palmList.length);
      // Merge 8 tiered drooping tapered palm fronds per palm into 1 InstancedMesh (1 Draw Call!)
      const frondGeo = new THREE.ConeGeometry(0.68, 3.6, 4);
      frondGeo.rotateX(Math.PI / 2);
      frondGeo.scale(1.0, 0.22, 1.0);
      frondGeo.translate(0, 0, 1.75);
      const frondIM = new THREE.InstancedMesh(frondGeo, new THREE.MeshLambertMaterial({ color: 0x2d7a38 }), palmList.length * 8);
      let fi = 0;
      palmList.forEach(([, tx, ty, tz, sc], i) => {
        const baseRot = i * 1.15;
        dm.rotation.set(0, baseRot, 0); dm.scale.set(sc, sc, sc);
        dm.position.set(tx, ty + 3.6 * sc, tz); dm.updateMatrix(); mTrunkIM.setMatrixAt(i, dm.matrix);
        for (let k = 0; k < 8; k++) {
          const ang = baseRot + (k / 8) * Math.PI * 2 + (k % 2) * 0.18;
          dm.position.set(tx, ty + 7.15 * sc, tz);
          dm.rotation.order = 'YXZ';
          // Alternate upper arched fronds (pitch 0.22) and lower drooping fronds (pitch 0.62)
          dm.rotation.set(k % 2 === 0 ? 0.22 : 0.62, ang, 0);
          dm.scale.set(sc, sc, sc * (k % 2 === 0 ? 1.0 : 0.85));
          dm.updateMatrix();
          frondIM.setMatrixAt(fi++, dm.matrix);
        }
      });
      dm.rotation.order = 'XYZ';
      grp.add(mTrunkIM, frondIM);
    }

    // E. Real OpenStreetMap Harbor Piers (23), Stone Plazas (6) & Hillside Retaining Walls (16) — ONLY 4 Draw Calls!
    const osmPiers = [[1,[-261.2,160.2,-260.1,159.9,-260.4,158.1,-269.7,100.2,-264.8,71.1,-266.4,70.6,-272.1,99.9,-272.3,100.9,-262.1,158.3]],[0,[121.2,355.7,123.1,355.4,122.4,352.6,113.9,323.0,111.3,323.5,108.2,324.4,109.1,327.1,112.3,326.3,120.1,353.2]],[0,[-186.7,292.2,-187.8,292.4,-187.5,294.3,-188.5,294.5,-178.9,342.0,-175.0,341.3,-184.6,293.6,-185.5,292.0]],[1,[-234.6,297.2,-235.9,297.4,-224.0,357.2,-221.7,356.6,-233.3,297.0]],[0,[83.0,350.9,86.8,362.4,87.8,365.0,89.5,364.5,88.7,361.9,85.8,349.8,88.0,348.9,85.6,340.7,78.4,342.9,81.1,351.7]],[0,[56.8,374.4,43.1,317.7,40.6,318.2,54.3,375.0]],[0,[6.9,387.1,9.6,387.1,-16.7,289.5,-18.9,290.1]],[0,[-40.6,402.8,-27.4,398.7,-27.8,397.0,-38.7,400.1,-72.4,269.0,-75.1,269.6]],[0,[92.9,92.3,33.3,104.5,39.3,133.8,41.7,133.4,35.8,105.7,60.5,100.7,62.6,113.3,64.3,112.9,62.5,100.3,71.3,98.6,74.4,110.8,76.2,110.5,73.2,98.2,93.3,94.1]],[0,[178.6,-62.8,176.7,-62.2,179.7,-53.1,185.4,-35.4,187.2,-36.0]],[0,[191.7,-65.7,189.2,-65.2,196.8,-38.8,198.6,-39.7]],[0,[221.9,-74.4,230.7,-41.8,242.0,-44.6,241.4,-47.1,234.4,-45.3,232.6,-46.0,224.4,-76.1]],[0,[-167.9,439.3,-162.7,437.8,-179.1,380.4,-180.9,380.7,-181.4,379.2,-180.4,379.0,-183.7,367.4,-187.4,368.4,-184.4,380.2,-183.3,379.8,-182.8,381.3,-184.4,381.8]],[0,[-136.2,430.4,-133.8,429.7,-152.8,355.7,-155.4,356.4]],[0,[-214.8,146.8,-214.4,145.0,-213.1,144.7,-225.2,73.4,-228.9,74.0,-216.8,145.4,-215.8,145.3]],[0,[-97.5,-25.0,-79.6,95.8,-74.5,95.2,-92.7,-25.7]],[0,[280.5,-57.6,268.1,-88.5,243.5,-81.6,244.4,-78.8,251.3,-80.7,257.1,-59.4,264.7,-61.2,259.0,-83.0,266.3,-84.9,278.0,-56.7]],[0,[-102.9,420.8,-95.8,418.9,-117.8,346.4,-102.0,341.7,-98.4,338.1,-99.8,333.4,-105.6,330.2,-141.9,340.7,-145.6,345.9,-144.6,350.7,-139.1,352.9,-124.8,348.8]],[0,[-40.3,-21.2,-39.8,-16.0,-23.5,-18.1,-12.6,-19.9,-9.9,-19.6,-9.1,-22.1,-9.5,-25.5]],[1,[131.9,352.9,134.9,352.1,129.8,334.4,128.6,333.4,125.7,323.3,123.6,323.9]],[1,[138.5,351.1,139.9,350.7,139.0,347.2,140.5,346.8,139.3,342.3,133.3,344.0,134.7,348.2,137.5,347.5]],[1,[149.0,317.8,148.5,315.3,136.7,317.7,137.4,320.2]],[1,[400.0,-393.6,402.6,-399.2,388.0,-404.7,373.6,-404.2,375.2,-401.5,377.1,-398.2,387.3,-398.8]]];
    const pierConc = { pos: [], idx: [] };
    const pierWood = { pos: [], idx: [] };
    for (let pi = 0; pi < osmPiers.length; pi++) {
      const [isFloat, flat] = osmPiers[pi];
      const nPts = flat.length >> 1;
      if (nPts < 3) continue;
      const bk = isFloat ? pierWood : pierConc;
      const yBot = isFloat ? 0.02 : -0.8;
      const yTop = isFloat ? 0.72 : 1.50;
      const contour = new Array(nPts);
      for (let i = 0; i < nPts; i++) {
        const x0 = flat[i * 2], z0 = flat[i * 2 + 1];
        const j = (i + 1) % nPts;
        const x1 = flat[j * 2], z1 = flat[j * 2 + 1];
        contour[i] = new THREE.Vector2(x0, -z0);
        const b = bk.pos.length / 3;
        bk.pos.push(x0, yBot, z0, x1, yBot, z1, x0, yTop, z0, x1, yTop, z1);
        bk.idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
      }
      const tris = THREE.ShapeUtils.triangulateShape(contour, []);
      if (tris && tris.length > 0) {
        const tb = bk.pos.length / 3;
        for (let i = 0; i < nPts; i++) bk.pos.push(flat[i * 2], yTop, flat[i * 2 + 1]);
        for (let ti = 0; ti < tris.length; ti++) {
          const tri = tris[ti];
          bk.idx.push(tb + tri[0], tb + tri[1], tb + tri[2]);
        }
      }
    }
    [
      { b: pierConc, m: new THREE.MeshLambertMaterial({ color: 0xd6d3d1, side: THREE.DoubleSide }) },
      { b: pierWood, m: new THREE.MeshLambertMaterial({ color: 0xb08968, side: THREE.DoubleSide }) }
    ].forEach(({ b, m }) => {
      if (b.idx.length === 0) return;
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(b.pos, 3));
      g.setIndex(b.idx); g.computeVertexNormals();
      grp.add(new THREE.Mesh(g, m));
    });

    const osmPlazas = [[29.3,[-467.6,488.7,-469.2,482.4,-475.6,461.8,-477.1,456.8,-483.2,432.6,-547.0,451.4,-544.1,456.7,-538.1,467.0,-514.8,473.1,-497.8,477.7,-491.4,477.5,-486.6,477.5,-483.9,479.1,-477.8,482.8,-475.7,485.0,-472.5,488.1,-470.0,489.0]],[31.8,[63.6,-109.0,61.8,-105.7,60.1,-101.7,59.2,-97.6,58.6,-94.4,59.0,-92.5,66.9,-93.8,75.2,-95.7,83.0,-98.2,86.1,-100.0,88.5,-101.5,85.9,-105.0,84.5,-106.8,82.7,-108.5,81.8,-109.9,80.3,-110.9,79.2,-111.8,76.8,-113.1,74.9,-113.6,71.8,-114.0,69.1,-113.5,66.7,-112.5,65.0,-111.0]],[1.7,[21.0,609.4,22.7,611.6,31.8,623.4,46.6,614.4,51.7,614.9,53.1,616.8,55.3,616.9,56.0,614.9,54.3,612.6,55.6,608.5,69.4,596.9,59.0,582.7,40.2,595.9]],[70.1,[-161.0,-343.1,-159.8,-342.5,-154.7,-339.7,-152.5,-342.8,-149.7,-347.4,-150.7,-349.3,-156.2,-346.0]],[1.7,[276.5,-102.9,279.0,-103.5,280.9,-104.8,287.6,-112.5,289.2,-112.4,290.5,-112.3,292.7,-115.3,285.7,-116.2,283.4,-116.6,267.0,-118.4,259.5,-119.2,252.7,-109.3,253.0,-106.7,253.5,-103.0,255.7,-96.3]],[24.2,[-499.7,-149.0,-497.5,-144.4,-491.3,-142.8,-487.9,-140.1,-484.8,-135.8,-474.1,-144.4,-473.1,-144.9,-468.9,-148.7,-467.5,-149.9,-464.8,-152.5,-469.0,-155.0,-473.6,-159.8,-476.3,-162.8,-478.1,-167.0,-488.7,-158.0]]];
    const pzPos = [], pzIdx = [];
    for (let pi = 0; pi < osmPlazas.length; pi++) {
      const [py, flat] = osmPlazas[pi];
      const nPts = flat.length >> 1;
      if (nPts < 3) continue;
      const contour = new Array(nPts);
      for (let i = 0; i < nPts; i++) contour[i] = new THREE.Vector2(flat[i * 2], -flat[i * 2 + 1]);
      const tris = THREE.ShapeUtils.triangulateShape(contour, []);
      if (tris && tris.length > 0) {
        const pb = pzPos.length / 3;
        for (let i = 0; i < nPts; i++) pzPos.push(flat[i * 2], py, flat[i * 2 + 1]);
        for (let ti = 0; ti < tris.length; ti++) {
          const tri = tris[ti];
          pzIdx.push(pb + tri[0], pb + tri[1], pb + tri[2]);
        }
      }
    }
    if (pzIdx.length > 0) {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pzPos, 3));
      g.setIndex(pzIdx); g.computeVertexNormals();
      grp.add(new THREE.Mesh(g, new THREE.MeshLambertMaterial({ color: 0xd4cfc4, side: THREE.DoubleSide })));
    }

    const osmRetWalls = [[37.4,44.1,[-371.6,562.3,-390.3,562.5]],[37.4,44.1,[-348.0,566.8,-365.4,563.7]],[37.1,43.8,[-341.0,570.1,-340.2,565.4,-342.3,563.7,-357.2,560.4]],[35.6,42.3,[-368.5,555.6,-374.1,553.7,-383.1,549.5,-412.4,530.7,-440.5,517.8,-479.3,505.1]],[38.0,44.7,[-373.2,580.3,-384.3,577.0]],[37.7,44.4,[-387.6,575.6,-395.8,572.6,-397.8,571.3,-396.8,568.5]],[30.6,37.3,[-467.3,512.7,-474.6,510.4,-475.1,512.1]],[20.2,26.9,[-452.3,-95.1,-455.0,-95.0,-463.7,-102.2,-480.6,-113.1,-480.0,-114.6,-481.6,-115.8]],[19.8,26.5,[-510.8,-26.7,-508.6,-26.7,-502.6,-28.1,-498.7,-29.5,-493.0,-33.1,-488.7,-36.4,-484.6,-40.0,-477.9,-45.5,-469.2,-54.0,-464.9,-59.5,-463.2,-62.6,-462.1,-65.4,-461.4,-68.7,-460.9,-74.0,-461.3,-77.1,-462.1,-80.0,-464.0,-84.0,-467.1,-88.0,-470.4,-91.6,-499.3,-110.8]],[0.7,7.4,[-205.1,494.3,-221.0,497.2,-225.8,497.9,-249.2,501.2,-256.6,501.3,-259.8,500.3]],[53.4,60.1,[26.9,-339.8,32.5,-347.8,39.1,-343.0,41.5,-333.7]],[32.8,39.5,[-356.9,524.4,-396.9,516.4,-420.5,511.7,-453.7,503.5,-471.9,497.8,-484.4,493.7]],[19.0,25.7,[-490.7,-14.3,-482.6,-23.2,-462.3,-44.3,-457.9,-49.5,-454.7,-51.6,-451.8,-52.4,-448.7,-52.6]],[22.5,29.2,[-499.7,-149.0,-488.7,-158.0,-478.1,-167.0]],[68.7,75.4,[-37.8,-518.3,-30.7,-528.7,-22.9,-539.2,-12.0,-548.1,-7.1,-551.5]],[5.5,12.2,[124.8,-98.5,134.5,-102.8,141.6,-106.1,149.2,-110.0,156.7,-114.1,163.1,-117.7,172.6,-123.1]]];
    const rwPos = [], rwUv = [], rwIdx = [];
    for (let ri = 0; ri < osmRetWalls.length; ri++) {
      const [yBot, yTop, flat] = osmRetWalls[ri];
      const nPts = flat.length >> 1;
      let dist = 0;
      for (let i = 0; i < nPts - 1; i++) {
        const x0 = flat[i * 2], z0 = flat[i * 2 + 1];
        const x1 = flat[(i + 1) * 2], z1 = flat[(i + 1) * 2 + 1];
        const segL = Math.hypot(x1 - x0, z1 - z0);
        if (segL < 0.2) continue;
        const u0 = dist / 14, u1 = (dist + segL) / 14;
        dist += segL;
        const b = rwPos.length / 3;
        rwPos.push(x0, yBot, z0, x1, yBot, z1, x0, yTop, z0, x1, yTop, z1);
        rwUv.push(u0, 0, u1, 0, u0, 1, u1, 1);
        rwIdx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
      }
    }
    if (rwIdx.length > 0) {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(rwPos, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(rwUv, 2));
      g.setIndex(rwIdx); g.computeVertexNormals();
      grp.add(new THREE.Mesh(g, retWallMat));
    }

    // =========================================================================
    // 10. HARBOR CONCRETE PLAZA, F1 HOSPITALITY TENTS, FLOATING PADDOCK CLUB,
    //     PADDOCK FENCES, WATERFRONT RAILINGS, GRANDSTAND PILLARS & JARDIN JAPONAIS (v11!)
    // =========================================================================
    // 10A. Darker Cool-Concrete F1 Paddock & Harbor Concourse Compound Apron (eliminates "sandy beach" look!)
    const padApronMat = new THREE.MeshLambertMaterial({ map: createPaddockApronTex(), side: THREE.DoubleSide });
    const padZones = [
      // Quai des États-Unis / Tabac Grandstand K compound
      [[-295, -52], [-45, -52], [-45, -18], [-275, 16], [-295, 50]],
      // Piscine / Swimming Pool & Pit Straight Paddock compound
      [[-375, 45], [-284, 52], [-282, 145], [-232, 235], [-244, 325], [-230, 375], [-196, 400], [-196, 468], [-375, 468]]
    ];
    padZones.forEach((poly) => {
      const sh = new THREE.Shape();
      poly.forEach(([x, z], idx) => { if (idx === 0) sh.moveTo(x, -z); else sh.lineTo(x, -z); });
      sh.closePath();
      const m = new THREE.Mesh(new THREE.ShapeGeometry(sh), padApronMat);
      m.rotation.x = -Math.PI / 2;
      m.position.y = 1.92;
      grp.add(m);
    });

    // 10B. Grandstand Structural Steel Support Columns, Roof Struts & Concrete Entrance Pads
    //      (anchors EVERY grandstand's floating roof slab solidly down to the plaza!)
    const gsSteelMat = new THREE.MeshLambertMaterial({ color: 0x334155 });
    const gsPadMat   = new THREE.MeshLambertMaterial({ color: 0x475569 });
    const gsBannerMat = new THREE.MeshBasicMaterial({ map: createBannerTex('GRAND PRIX DE MONACO · TRIBUNE', '#0f172a', '#f8fafc', '#dc2626') });
    (trackConfig.grandstands || []).forEach((gs) => {
      const idx = Math.floor(gs.t * lutSize) % lutSize;
      const p = lutPos[idx], tan = lutTan[idx], r = lutRight[idx];
      const wallD = gs.side < 0 ? lutLeftWall[idx] : lutRightWall[idx];
      const dist = wallD + (gs.extra || 10);
      const yaw = Math.atan2(tan.x, tan.z);
      const s = -gs.side;

      const sup = new THREE.Group();
      // Concrete foundation & rear concourse apron
      const pad = new THREE.Mesh(new THREE.BoxGeometry(17.5, 0.35, gs.length + 5.0), gsPadMat);
      pad.position.set(s * 1.4, 0.12, 0);
      sup.add(pad);
      // Rear structural steel columns connecting ground (y=0) right up to roof slab (y=12.6) + diagonal cantilevered roof struts
      const nCols = Math.max(4, Math.round(gs.length / 9));
      for (let ci = 0; ci < nCols; ci++) {
        const zLoc = -gs.length * 0.45 + (ci / (nCols - 1)) * (gs.length * 0.90);
        const col = new THREE.Mesh(new THREE.BoxGeometry(0.55, 12.6, 0.55), gsSteelMat);
        col.position.set(s * 5.2, 6.3, zLoc);
        const brace = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.42, 0.38), gsSteelMat);
        brace.position.set(s * 2.5, 12.15, zLoc);
        sup.add(col, brace);
      }
      // Rear fascia sponsor board across the back of the grandstand roof
      const rearSign = new THREE.Mesh(new THREE.BoxGeometry(0.4, 1.4, gs.length), gsBannerMat);
      rearSign.position.set(s * 5.65, 11.7, 0);
      sup.add(rearSign);

      sup.position.set(p.x + r.x * gs.side * dist, p.y - 0.6, p.z + r.z * gs.side * dist);
      sup.rotation.y = yaw;
      grp.add(sup);
    });

    // 10C. F1 Hospitality Pagoda Marquee Tents (86 collision-audited tents, ONLY 3 InstancedMeshes!)
    const f1Tents = [[-66.7,1.94,-24.7,-1.74,1],[-85.9,1.94,-23.0,-1.44,3],[-88.7,2.53,-44.3,-1.44,4],[-108.1,1.94,-20.0,-1.44,5],[-110.9,2.47,-41.4,-1.44,0],[-129.4,1.94,-17.2,-1.44,1],[-132.2,2.4,-38.6,-1.44,2],[-151.6,1.94,-14.3,-1.44,3],[-173.6,1.94,-11.4,-1.43,4],[-194.9,1.94,-8.3,-1.43,5],[-217.0,1.94,-5.1,-1.42,0],[-239.0,1.94,-1.6,-1.42,1],[-260.3,1.94,1.7,-1.42,2],[-263.6,1.94,-19.5,-1.42,3],[-279.3,1.94,5.0,-1.11,4],[-288.9,1.94,-14.2,-1.11,5],[-287.7,1.94,18.3,-0.47,0],[-306.9,1.94,8.6,-0.47,1],[-323.4,1.94,0.3,-0.47,2],[-296.5,1.94,37.3,-0.41,3],[-333.2,1.94,21.3,-0.41,4],[-304.0,1.94,57.3,-0.31,5],[-342.1,1.94,45.1,-0.31,0],[-287.3,1.94,86.9,-0.13,1],[-288.3,1.94,102.7,-0.01,2],[-288.4,1.94,122.5,-0.01,3],[-308.9,1.94,139.0,0.37,4],[-296.4,1.94,134.1,0.37,5],[-328.5,1.94,146.7,0.37,0],[-299.4,1.94,149.0,0.93,1],[-311.9,1.94,165.9,0.93,2],[-282.2,1.94,164.9,0.59,3],[-299.7,1.94,176.5,0.59,4],[-296.0,1.94,192.0,0.15,5],[-250.7,1.94,204.6,0.17,0],[-310.8,1.94,215.0,0.17,1],[-307.3,1.94,235.4,0.17,2],[-303.9,1.94,255.0,0.17,3],[-240.5,1.94,263.6,0.19,4],[-282.3,1.94,271.6,0.19,5],[-300.4,1.94,275.1,0.19,0],[-277.8,1.94,291.1,0.12,1],[-296.2,1.94,293.3,0.12,2],[-270.9,1.94,314.7,-0.99,3],[-263.5,1.94,326.0,-0.99,4],[-298.4,1.94,320.9,0.05,5],[-273.1,1.94,336.9,0.33,0],[-293.0,1.94,343.7,0.33,1],[-246.7,1.94,347.0,0.38,2],[-286.1,1.94,363.0,0.38,3],[-239.6,1.94,363.5,0.47,4],[-277.5,1.94,382.8,0.47,5],[-231.9,1.94,377.1,0.6,0],[-266.9,1.94,401.2,0.6,1],[-222.0,1.94,391.0,0.69,2],[-254.8,1.94,418.1,0.69,3],[-210.0,1.94,403.4,0.8,4],[-239.7,1.94,433.8,0.8,5],[-211.0,1.94,428.0,1.08,0],[-192.6,1.94,436.8,1.11,1],[-186.6,1.94,424.7,1.11,2],[-201.9,1.94,455.6,1.11,3],[-258.2,5.1,472.6,-2.26,4],[-261.2,1.94,457.5,-2.89,5],[-319.6,1.94,434.5,-2.59,0],[-332.3,1.94,414.4,-2.58,2],[-301.0,1.94,394.6,-2.58,3],[-344.1,1.94,387.5,-2.79,4],[-309.3,1.94,374.9,-2.79,5],[-316.2,1.94,353.6,-2.86,0],[-366.1,4.16,343.0,-2.86,1],[-372.5,4.14,320.7,-2.86,3],[-379.2,4.1,296.9,-2.88,5],[-385.3,4.02,272.2,-2.93,1],[-389.5,3.93,247.5,-2.98,3],[-393.0,3.82,223.2,-3.0,5]];
    const teamAccentHex = [0xdc2626, 0x0d9488, 0x1e3a8a, 0xf97316, 0x047857, 0xeab308];
    if (f1Tents.length > 0) {
      const tentBodyIM   = new THREE.InstancedMesh(new THREE.BoxGeometry(6.0, 3.0, 6.0), new THREE.MeshLambertMaterial({ color: 0xe2e8f0 }), f1Tents.length);
      const tentGlassIM  = new THREE.InstancedMesh(new THREE.BoxGeometry(6.14, 1.8, 5.2), new THREE.MeshLambertMaterial({ color: 0x1e293b }), f1Tents.length);
      const tentFasciaIM = new THREE.InstancedMesh(new THREE.BoxGeometry(6.3, 0.58, 6.3), new THREE.MeshLambertMaterial({ color: 0xffffff }), f1Tents.length);
      const tentRoofGeo  = new THREE.ConeGeometry(4.75, 2.5, 4);
      tentRoofGeo.rotateY(Math.PI / 4);
      const tentRoofIM   = new THREE.InstancedMesh(tentRoofGeo, new THREE.MeshLambertMaterial({ color: 0xf8fafc }), f1Tents.length);
      const cTmp = new THREE.Color();
      f1Tents.forEach(([tx, ty, tz, yaw, teamIdx], i) => {
        dm.rotation.set(0, yaw, 0); dm.scale.set(1, 1, 1);
        dm.position.set(tx, ty + 1.5, tz); dm.updateMatrix(); tentBodyIM.setMatrixAt(i, dm.matrix);
        dm.position.set(tx, ty + 1.2, tz); dm.updateMatrix(); tentGlassIM.setMatrixAt(i, dm.matrix);
        dm.position.set(tx, ty + 3.05, tz); dm.updateMatrix(); tentFasciaIM.setMatrixAt(i, dm.matrix);
        cTmp.setHex(teamAccentHex[teamIdx % teamAccentHex.length]);
        tentFasciaIM.setColorAt(i, cTmp);
        dm.position.set(tx, ty + 4.55, tz); dm.updateMatrix(); tentRoofIM.setMatrixAt(i, dm.matrix);
      });
      grp.add(tentBodyIM, tentGlassIM, tentFasciaIM, tentRoofIM);
    }

    // 10D. Harbor Promenade Café Parasol Umbrellas (19 umbrellas, 2 InstancedMeshes!)
    const harborUmbrellas = [[-81.1,1.94,-18.0,0],[-103.3,1.94,-15.1,1],[-125.4,1.94,-12.2,2],[-147.6,1.94,-9.3,0],[-169.6,1.94,-6.4,1],[-191.7,1.94,-3.2,2],[-213.8,1.94,0.0,0],[-217.4,1.94,-24.7,1],[-235.7,1.94,3.4,2],[-239.6,1.94,-21.3,0],[-329.8,1.94,98.2,1],[-280.8,1.94,171.9,2],[-293.9,1.94,198.6,0],[-282.3,1.94,265.5,1],[-280.7,1.94,297.2,2],[-279.4,1.94,320.5,0],[-273.4,1.94,388.4,1],[-260.8,1.94,408.2,2],[-245.5,1.94,426.5,0]];
    if (harborUmbrellas.length > 0) {
      const uPoleIM = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.08, 0.10, 2.8, 5), new THREE.MeshLambertMaterial({ color: 0x475569 }), harborUmbrellas.length);
      const uTopIM  = new THREE.InstancedMesh(new THREE.ConeGeometry(2.1, 0.85, 8), new THREE.MeshLambertMaterial({ color: 0xffffff }), harborUmbrellas.length);
      const uCols = [0xf8fafc, 0xdc2626, 0x0284c7];
      const uc = new THREE.Color();
      harborUmbrellas.forEach(([ux, uy, uz, ci], i) => {
        dm.rotation.set(0, i * 0.7, 0); dm.scale.set(1, 1, 1);
        dm.position.set(ux, uy + 1.4, uz); dm.updateMatrix(); uPoleIM.setMatrixAt(i, dm.matrix);
        dm.position.set(ux, uy + 2.9, uz); dm.updateMatrix(); uTopIM.setMatrixAt(i, dm.matrix);
        uc.setHex(uCols[ci % uCols.length]); uTopIM.setColorAt(i, uc);
      });
      grp.add(uPoleIM, uTopIM);
    }

    // 10E. Iconic Monaco Floating 2-Story F1 Paddock Club / Energy Station Barge in Port Hercule (-242, 168)!
    const barge = new THREE.Group();
    const bHull   = new THREE.Mesh(new THREE.BoxGeometry(16, 2.2, 34), new THREE.MeshLambertMaterial({ color: 0x0f172a })); bHull.position.y = 0.7;
    const bDeck1  = new THREE.Mesh(new THREE.BoxGeometry(15, 3.4, 30), new THREE.MeshLambertMaterial({ color: 0xf8fafc })); bDeck1.position.y = 3.5;
    const bGlass1 = new THREE.Mesh(new THREE.BoxGeometry(15.3, 2.2, 26), new THREE.MeshLambertMaterial({ color: 0x1e3a8a })); bGlass1.position.y = 3.5;
    const bDeck2  = new THREE.Mesh(new THREE.BoxGeometry(13.5, 3.2, 24), new THREE.MeshLambertMaterial({ color: 0xe2e8f0 })); bDeck2.position.y = 6.8;
    const bGlass2 = new THREE.Mesh(new THREE.BoxGeometry(13.8, 2.0, 20), new THREE.MeshLambertMaterial({ color: 0x0f172a })); bGlass2.position.y = 6.8;
    const bRoof   = new THREE.Mesh(new THREE.BoxGeometry(15.5, 0.5, 27), new THREE.MeshLambertMaterial({ color: 0xdc2626 })); bRoof.position.y = 8.6;
    const bSign   = new THREE.Mesh(
      new THREE.BoxGeometry(0.5, 1.8, 22),
      new THREE.MeshBasicMaterial({ map: createBannerTex('F1 PADDOCK CLUB · MONACO', '#0f172a', '#fde047', '#dc2626') })
    );
    bSign.position.set(-7.6, 5.4, 0);
    // Floating pedestrian gangway connecting barge to the Swimming Pool quay
    const gangway = new THREE.Mesh(new THREE.BoxGeometry(22, 0.35, 3.2), new THREE.MeshLambertMaterial({ color: 0xcbd5e1 }));
    gangway.position.set(-18, 1.85, 4);
    barge.add(bHull, bDeck1, bGlass1, bDeck2, bGlass2, bRoof, bSign, gangway);
    [-8, 0, 8].forEach((bz) => {
      const bu = new THREE.Mesh(new THREE.ConeGeometry(2.3, 0.85, 8), whiteMat);
      bu.position.set(0, 9.6, bz);
      barge.add(bu);
    });
    barge.position.set(-242, 0.0, 168);
    barge.rotation.y = -0.32;
    grp.add(barge);

    // 10F. Paddock Compound Privacy Fences (7 continuous runs, 1 merged BufferGeometry!)
    const paddockFences = [[-64.4,-60.2,-89.7,-58.3],[-129.1,-53.1,-148.8,-50.5,-168.6,-47.9,-188.5,-45.1],[-295.8,133.8,-294.9,134.8],[-251.6,316.5,-266.5,327.2,-262.4,324.6],[-292.0,268.1,-287.3,289.4,-285.4,288.2],[-274.3,406.3,-260.3,425.6],[-340.5,395.9,-345.6,381.8,-350.6,366.1]];
    const pfPos = [], pfUv = [], pfIdx = [];
    for (let ri = 0; ri < paddockFences.length; ri++) {
      const flat = paddockFences[ri];
      const nP = flat.length >> 1;
      let dist = 0;
      for (let i = 0; i < nP - 1; i++) {
        const x0 = flat[i * 2], z0 = flat[i * 2 + 1];
        const x1 = flat[(i + 1) * 2], z1 = flat[(i + 1) * 2 + 1];
        const sl = Math.hypot(x1 - x0, z1 - z0);
        if (sl < 0.3) continue;
        const u0 = dist / 8.0, u1 = (dist + sl) / 8.0;
        dist += sl;
        const b = pfPos.length / 3;
        pfPos.push(x0, 1.94, z0, x1, 1.94, z1, x0, 4.35, z0, x1, 4.35, z1);
        pfUv.push(u0, 0, u1, 0, u0, 1, u1, 1);
        pfIdx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
      }
    }
    if (pfIdx.length > 0) {
      const pfGeo = new THREE.BufferGeometry();
      pfGeo.setAttribute('position', new THREE.Float32BufferAttribute(pfPos, 3));
      pfGeo.setAttribute('uv', new THREE.Float32BufferAttribute(pfUv, 2));
      pfGeo.setIndex(pfIdx); pfGeo.computeVertexNormals();
      grp.add(new THREE.Mesh(pfGeo, new THREE.MeshLambertMaterial({ map: createPaddockFenceTex(), transparent: true, alphaTest: 0.1, side: THREE.DoubleSide })));
    }

    // 10G. Port Hercule Waterfront Safety Railings, Mooring Bollards & Tall Harbor Floodlight Masts
    const harborEdgePts = monacoShoreline.slice(3, 13); // Rascasse waterfront -> Piscine -> Tabac -> Chicane!
    const hrPos = [], hrIdx = [], bollardSpots = [];
    for (let i = 0; i < harborEdgePts.length - 1; i++) {
      const [x0, z0] = harborEdgePts[i], [x1, z1] = harborEdgePts[i + 1];
      const sl = Math.hypot(x1 - x0, z1 - z0);
      const b = hrPos.length / 3;
      // Crisp white maritime top rail strip along the quay wall
      hrPos.push(x0, 2.75, z0, x1, 2.75, z1, x0, 2.95, z0, x1, 2.95, z1);
      hrIdx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
      const nB = Math.max(1, Math.floor(sl / 11));
      for (let bi = 0; bi < nB; bi++) {
        const f = bi / nB;
        bollardSpots.push([x0 + (x1 - x0) * f, z0 + (z1 - z0) * f]);
      }
    }
    if (hrIdx.length > 0) {
      const hrGeo = new THREE.BufferGeometry();
      hrGeo.setAttribute('position', new THREE.Float32BufferAttribute(hrPos, 3));
      hrGeo.setIndex(hrIdx); hrGeo.computeVertexNormals();
      grp.add(new THREE.Mesh(hrGeo, new THREE.MeshLambertMaterial({ color: 0xe2e8f0, side: THREE.DoubleSide })));
    }
    if (bollardSpots.length > 0) {
      const bolIM = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.24, 0.30, 1.05, 6), new THREE.MeshLambertMaterial({ color: 0x334155 }), bollardSpots.length);
      bollardSpots.forEach(([bx, bz], i) => {
        dm.rotation.set(0, 0, 0); dm.scale.set(1, 1, 1);
        dm.position.set(bx, 2.40, bz); dm.updateMatrix(); bolIM.setMatrixAt(i, dm.matrix);
      });
      grp.add(bolIM);
    }

    const harborMasts = [[-132.8,1.94,-49.6,0.13],[-271.7,1.94,14.8,-2.31],[-304.8,1.94,-15.6,0.83],[-282.5,1.94,36.4,-1.99],[-292.8,1.94,63.4,-1.84],[-342.2,1.94,86.9,1.47],[-296.7,1.94,135.8,-0.79],[-328.6,1.94,167.5,2.35],[-294.4,1.94,272.0,1.75],[-250.6,1.94,311.9,-2.16],[-186.2,1.94,426.6,-0.48],[-206.8,1.94,466.6,2.67],[-323.1,1.94,424.2,2.13],[-368.4,1.94,296.9,1.84]];
    if (harborMasts.length > 0) {
      const mastPoleIM = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.14, 0.24, 13.5, 6), new THREE.MeshLambertMaterial({ color: 0x94a3b8 }), harborMasts.length);
      const mastHeadIM = new THREE.InstancedMesh(new THREE.BoxGeometry(1.9, 0.42, 0.55), new THREE.MeshBasicMaterial({ color: 0xfef9c3 }), harborMasts.length);
      harborMasts.forEach(([mx, my, mz, yaw], i) => {
        dm.rotation.set(0, yaw, 0); dm.scale.set(1, 1, 1);
        dm.position.set(mx, my + 6.75, mz); dm.updateMatrix(); mastPoleIM.setMatrixAt(i, dm.matrix);
        dm.position.set(mx, my + 13.5, mz); dm.updateMatrix(); mastHeadIM.setMatrixAt(i, dm.matrix);
      });
      grp.add(mastPoleIM, mastHeadIM);
    }

    // 10H. Jardin Japonais (Authentic Monaco Japanese Garden at Portier: x=372..434, z=-552..-498!)
    const jjGrp = new THREE.Group();
    const jjBase = new THREE.Mesh(new THREE.BoxGeometry(62, 6.2, 54), new THREE.MeshLambertMaterial({ color: 0x78716c }));
    jjBase.position.set(0, -3.1, 0);
    const jjLawn = new THREE.Mesh(new THREE.BoxGeometry(60, 0.4, 52), new THREE.MeshLambertMaterial({ color: 0x2f7d32 }));
    jjLawn.position.set(0, 0.2, 0);
    // Tranquil turquoise koi pond
    const jjPond = new THREE.Mesh(new THREE.CylinderGeometry(11.5, 11.5, 0.35, 22), new THREE.MeshLambertMaterial({ color: 0x0ea5e9 }));
    jjPond.scale.set(1.35, 1, 0.85); jjPond.position.set(-4, 0.32, 4);
    // Iconic vermilion red wooden Japanese footbridge spanning the koi pond
    const jjBridge = new THREE.Mesh(new THREE.BoxGeometry(15, 0.45, 2.8), new THREE.MeshLambertMaterial({ color: 0xb91c1c }));
    jjBridge.position.set(-4, 1.15, 4); jjBridge.rotation.y = 0.25;
    const jjRail1 = new THREE.Mesh(new THREE.BoxGeometry(15, 0.8, 0.22), new THREE.MeshLambertMaterial({ color: 0xdc2626 }));
    jjRail1.position.set(-4.3, 1.75, 5.3); jjRail1.rotation.y = 0.25;
    const jjRail2 = new THREE.Mesh(new THREE.BoxGeometry(15, 0.8, 0.22), new THREE.MeshLambertMaterial({ color: 0xdc2626 }));
    jjRail2.position.set(-3.7, 1.75, 2.7); jjRail2.rotation.y = 0.25;
    // Traditional Japanese wooden Tea Pavilion (warm cedar posts + shoji screens + dark tiled hip roof)
    const teaBase = new THREE.Mesh(new THREE.BoxGeometry(12, 0.8, 9), new THREE.MeshLambertMaterial({ color: 0x78350f }));
    teaBase.position.set(14, 0.7, -8);
    const teaBody = new THREE.Mesh(new THREE.BoxGeometry(10, 4.2, 7.5), new THREE.MeshLambertMaterial({ color: 0xfef3c7 }));
    teaBody.position.set(14, 3.2, -8);
    const teaRoof = new THREE.Mesh(new THREE.ConeGeometry(8.8, 3.4, 4), new THREE.MeshLambertMaterial({ color: 0x1f2937 }));
    teaRoof.position.set(14, 6.8, -8); teaRoof.rotation.y = Math.PI / 4;
    jjGrp.add(jjBase, jjLawn, jjPond, jjBridge, jjRail1, jjRail2, teaBase, teaBody, teaRoof);
    jjGrp.position.set(402, 11.8, -524);
    grp.add(jjGrp);

    // 10I. Solid Grounded Concrete Embankment Skirts under Pit Lane & Pit Building Plinth (ZERO floating look!)
    const pitSkirtMat = new THREE.MeshLambertMaterial({ color: 0x64748b, side: THREE.DoubleSide });
    const pitN = pitLut.size;
    const ksP = trackConfig.pitLane.keyS;
    const buildPitSkirt = (sStart, sEnd, sideSign) => {
      const i0 = Math.max(0, Math.floor(sStart * (pitN - 1)));
      const i1 = Math.min(pitN - 1, Math.ceil(sEnd * (pitN - 1)));
      const pos = [], idx = [];
      for (let i = i0; i <= i1; i++) {
        const p = pitLut.pos[i], r = pitLut.right[i];
        const off = sideSign > 0 ? (pitLut.rightW[i] + 0.35) : -(pitLut.leftW[i] + 0.35);
        const wx = p.x + r.x * off, wz = p.z + r.z * off;
        const b = pos.length / 3;
        pos.push(wx, 0.0, wz, wx, p.y - 0.02, wz);
        if (i < i1) idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
      }
      if (idx.length > 0) {
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
        g.setIndex(idx); g.computeVertexNormals();
        grp.add(new THREE.Mesh(g, pitSkirtMat));
      }
    };
    // Ground BOTH outer/left & inner/right sides of Pit Lane cleanly into harbor plaza (y=0..pitY)
    buildPitSkirt(ksP.outerWallStart, ksP.outerWallEnd, -1);
    buildPitSkirt(ksP.innerWallStart, ksP.innerWallEnd,  1);

    // Solid concrete foundation plinth directly beneath the 152m Monaco Pit Building (zero gap/floating corner!)
    const pbCfg = trackConfig.pitBuilding;
    const pbPos = new THREE.Vector3(), pbTan = new THREE.Vector3(), pbR = new THREE.Vector3();
    const { leftW: pbLW } = pitLut.samplePit(pbCfg.sCenter, pbPos, pbTan, pbR);
    const pbFront = pbLW + (pbCfg.gapFromEdge || 0.6);
    const pbCenterDist = pbFront + pbCfg.depth * 0.5;
    const pbPlinth = new THREE.Mesh(
      new THREE.BoxGeometry(pbCfg.depth + 0.6, pbPos.y + 0.25, pbCfg.length + 1.2),
      new THREE.MeshLambertMaterial({ color: 0x475569 })
    );
    // side = -1 -> offset along -pbR
    pbPlinth.position.set(
      pbPos.x - pbR.x * pbCenterDist,
      (pbPos.y + 0.25) * 0.5 - 0.15,
      pbPos.z - pbR.z * pbCenterDist
    );
    pbPlinth.rotation.y = Math.atan2(pbTan.x, pbTan.z);
    grp.add(pbPlinth);

    // Clean FIA Pit-Entry & Pit-Exit Divider Nose Cushions (seamlessly cap the junction between main wall & pit divider wall)
    const addPitNose = (sVal, mainT) => {
      const pp = new THREE.Vector3(), pt = new THREE.Vector3(), pr = new THREE.Vector3();
      const { leftW: nLW } = pitLut.samplePit(sVal, pp, pt, pr);
      const pitPtX = pp.x - pr.x * (nLW + 0.35), pitPtZ = pp.z - pr.z * (nLW + 0.35);
      const km = Math.floor(mainT * lutSize) % lutSize;
      const mp = lutPos[km], mr = lutRight[km];
      const mainPtX = mp.x + mr.x * lutRightWall[km], mainPtZ = mp.z + mr.z * lutRightWall[km];
      const mx = 0.5 * (pitPtX + mainPtX), mz = 0.5 * (pitPtZ + mainPtZ);
      const span = Math.max(1.0, Math.hypot(pitPtX - mainPtX, pitPtZ - mainPtZ) + 0.4);
      const nose = new THREE.Mesh(
        new THREE.BoxGeometry(0.85, 1.30, span),
        new THREE.MeshLambertMaterial({ color: 0xdc2626 })
      );
      nose.position.set(mx, mp.y + 0.62, mz);
      nose.rotation.y = Math.atan2(pitPtX - mainPtX, pitPtZ - mainPtZ);
      grp.add(nose);
    };
    addPitNose(ksP.outerWallStart, trackConfig.pitLane.entryOpenEndT);
    addPitNose(ksP.outerWallEnd,   trackConfig.pitLane.exitOpenStartT);

    // 10J. Nouvelle Chicane Open Asphalt Escape Plaza, Yellow Sausage Kerbs & Iconic Yellow PIRELLI Wall (v13!)
    const ncOv = trackConfig.wallOverrides && trackConfig.wallOverrides[0];
    if (ncOv && ncOv.pts && ncOv.pts.length >= 2) {
      // 1. Dark asphalt escape plaza filling seamlessly from track right edge out to wallOverrides boundary
      const ncShape = new THREE.Shape();
      const kNcS = Math.round(ncOv.tStart * lutSize);
      const kNcE = Math.round(ncOv.tEnd * lutSize) + 1;
      const plazaVerts = [];
      for (let i = 0; i < ncOv.pts.length; i++) {
        plazaVerts.push([ncOv.pts[i][0], ncOv.pts[i][2]]);
      }
      for (let k = kNcE; k >= kNcS; k -= 2) {
        const ki = k % lutSize;
        const p = lutPos[ki], r = lutRight[ki];
        plazaVerts.push([p.x + r.x * 3.8, p.z + r.z * 3.8]);
      }
      plazaVerts.forEach(([px, pz], idx) => {
        if (idx === 0) ncShape.moveTo(px, -pz);
        else ncShape.lineTo(px, -pz);
      });
      ncShape.closePath();
      const ncPlazaMesh = new THREE.Mesh(
        new THREE.ShapeGeometry(ncShape),
        new THREE.MeshLambertMaterial({ map: createUrbanPavingTex('#3b414c', 0.08), side: THREE.DoubleSide })
      );
      ncPlazaMesh.rotation.x = -Math.PI / 2;
      ncPlazaMesh.position.y = 2.91;
      grp.add(ncPlazaMesh);

      // 2. Solid concrete embankment skirt beneath the Nouvelle Chicane outer escape wall (grounded into harbor deck)
      const ncSkPos = [], ncSkIdx = [];
      for (let i = 0; i < ncOv.pts.length; i++) {
        const [wx, wy, wz] = ncOv.pts[i];
        const b = ncSkPos.length / 3;
        ncSkPos.push(wx, 0.0, wz, wx, wy - 0.04, wz);
        if (i < ncOv.pts.length - 1) ncSkIdx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
      }
      const ncSkGeo = new THREE.BufferGeometry();
      ncSkGeo.setAttribute('position', new THREE.Float32BufferAttribute(ncSkPos, 3));
      ncSkGeo.setIndex(ncSkIdx); ncSkGeo.computeVertexNormals();
      grp.add(new THREE.Mesh(ncSkGeo, pitSkirtMat));

      // 3. White painted escape-road guide lines & dashed rejoin markings across the open asphalt plaza
      const lineMat = new THREE.MeshBasicMaterial({ color: 0xe2e8f0, side: THREE.DoubleSide });
      const addFlatLine = (x0, z0, x1, z1, width = 0.28, yH = 2.94) => {
        const dx = x1 - x0, dz = z1 - z0, l = Math.hypot(dx, dz);
        if (l < 0.2) return;
        const m = new THREE.Mesh(new THREE.PlaneGeometry(width, l), lineMat);
        m.rotation.x = -Math.PI / 2;
        m.rotation.z = -Math.atan2(dx, dz);
        m.position.set(0.5 * (x0 + x1), yH, 0.5 * (z0 + z1));
        grp.add(m);
      };
      // Straight-ahead escape lane corridor lines + dashed track-rejoin edge line
      addFlatLine(-18.0, -56.5, -49.5, -51.0, 0.28, 2.94);
      addFlatLine(-24.0, -49.5, -52.5, -45.0, 0.26, 2.94);
      // Dashed rejoin guide heading back onto Tabac straight
      for (let d = 0; d < 5; d++) {
        const f0 = d / 5, f1 = (d + 0.55) / 5;
        addFlatLine(-49.0 - 11.5 * f0, -45.5 + 7.5 * f0, -49.0 - 11.5 * f1, -45.5 + 7.5 * f1, 0.30, 2.94);
      }

      // 4. Authentic Yellow Sausage Kerbs (low visual anti-cut bumps at T10/T11 apex — drive straight over into escape!)
      const sausageMat = new THREE.MeshLambertMaterial({ color: 0xfacc15 });
      [0.6208, 0.6232].forEach((tS) => {
        const ki = Math.floor(tS * lutSize) % lutSize;
        const p = lutPos[ki], r = lutRight[ki], tan = lutTan[ki];
        const sk = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.14, 3.6), sausageMat);
        sk.position.set(p.x + r.x * 5.25, p.y + 0.04, p.z + r.z * 5.25);
        sk.rotation.y = Math.atan2(tan.x, tan.z);
        grp.add(sk);
      });

      // 5. Iconic Bright Yellow PIRELLI TecPro Wall along the LEFT (harbor) side of Nouvelle Chicane (t=0.617..0.630)!
      const pirelliTex = createBannerTex('PIRELLI     PIRELLI     PIRELLI', '#facc15', '#dc2626', '#111827');
      pirelliTex.wrapS = THREE.RepeatWrapping; pirelliTex.wrapT = THREE.ClampToEdgeWrapping;
      const pPos = [], pUv = [], pIdx = [];
      const kP0 = Math.floor(0.6170 * lutSize), kP1 = Math.floor(0.6305 * lutSize);
      let pDist = 0;
      for (let k = kP0; k <= kP1; k += 2) {
        const ki = k % lutSize;
        const p = lutPos[ki], r = lutRight[ki];
        if (k > kP0) pDist += p.distanceTo(lutPos[(k - 2) % lutSize]);
        const wx = p.x - r.x * 5.26, wz = p.z - r.z * 5.26; // 0.14m in front of -5.4m wall (zero z-fight!)
        const b = pPos.length / 3;
        pPos.push(wx, p.y - 0.15, wz, wx, p.y + 1.28, wz);
        pUv.push(pDist / 16, 0, pDist / 16, 1);
        if (k > kP0) pIdx.push(b - 2, b - 1, b, b - 1, b + 1, b);
      }
      if (pIdx.length > 0) {
        const pGeo = new THREE.BufferGeometry();
        pGeo.setAttribute('position', new THREE.Float32BufferAttribute(pPos, 3));
        pGeo.setAttribute('uv', new THREE.Float32BufferAttribute(pUv, 2));
        pGeo.setIndex(pIdx); pGeo.computeVertexNormals();
        grp.add(new THREE.Mesh(pGeo, new THREE.MeshLambertMaterial({ map: pirelliTex, side: THREE.DoubleSide })));
      }
    }

    scene.add(grp);
  }

  function updateLandmarks(elapsed) {
    if (fountainJet) {
      const sc = 0.72 + 0.32 * Math.abs(Math.sin(elapsed * 2.2));
      fountainJet.scale.set(1, sc, 1);
    }
  }

  // Precompute coarse track list for zero-poke switchback terrain clamping (Mirabeau Haute vs Hairpin / Tabac vs Sainte-Devote)
  const terrainCoarse = [];
  for (let k = 0; k < lutSize; k += 10) {
    terrainCoarse.push({ x: lutPos[k].x, y: lutPos[k].y, z: lutPos[k].z });
  }

  function getSeaWeight(x, z) {
    return pointInPoly(x, z, seaPoly) ? 1.0 : 0.0;
  }

  // Coastal Monaco terrain: NEVER pokes through lower switchback roads & smoothly sinks Port Hercule into seabed
  function evalTerrainHeight(x, z, nearest, dist) {
    const seaW = getSeaWeight(x, z);
    // Find MINIMUM track height within 48m so terrain triangles NEVER bridge over lower roads (e.g., Mirabeau Bas)!
    let minNearY = nearest.y;
    let hasNear = false;
    for (let i = 0; i < terrainCoarse.length; i++) {
      const cp = terrainCoarse[i];
      const dx = x - cp.x, dz = z - cp.z;
      if (dx * dx + dz * dz < 2304) { // 48m^2
        if (!hasNear || cp.y < minNearY) { minNearY = cp.y; hasNear = true; }
      }
    }

    if (seaW > 0.01) {
      return { y: (minNearY - 3.0) * (1 - seaW) + (-6.5) * seaW, dist, clear: nearest.clear };
    }
    if (dist <= 28.0) {
      return { y: minNearY - 2.6, dist, clear: nearest.clear };
    }
    const blend = Math.min(1, (dist - 28.0) / 145);
    const smooth = blend * blend * (3 - 2 * blend);
    const wave =
      Math.sin(x * 0.0042) * Math.cos(z * 0.0038) * 8 +
      Math.sin((x + z) * 0.0085) * 4;
    const mountainBoost = Math.max(0, Math.min(60, (-x - 360) * 0.12 + (-z - 250) * 0.14));
    let yVal = (minNearY - 2.6) + smooth * (16 + mountainBoost + wave);
    if (hasNear) {
      const capBlend = Math.max(0, Math.min(1, (dist - 28.0) / 36.0));
      yVal = Math.min(yVal, (minNearY - 2.4) + capBlend * 14.0);
    }
    return { y: yVal, dist, clear: nearest.clear };
  }

    return {
    config: trackConfig,
    pitLanePts,
    pitLut,
    bounds,
    totalCurveLen,
    lutSize,
    ds,
    lutPos,
    lutTan,
    lutRight,
    lutSignedKappa,
    lutLeftWall,
    lutRightWall,
    lutLeftSurf,
    lutRightSurf,
    adaptiveIndices,
    sampleTrack,
    sampleSignedKappa,
    sampleWall,
    evalTerrainHeight,
    buildLandmarks,
    updateLandmarks
  };
}
