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
  [0.000,  4.0], // Start/Finish (Boulevard Albert 1er)
  [0.052,  5.0], // T1 Sainte-Devote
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
  [0.895,  5.5], // T19 Anthony Noghes
  [0.945,  4.5], // S/F straight approach
  [1.000,  4.0]
];

// Tight Monaco street barriers (5.4m) with real asphalt escape pockets ONLY at Sainte-Devote (T1) & Nouvelle Chicane (T10)
const runoffZones = [
  [0.044, 0.058, 12.5, 5.4, 1, 1], // T1 Sainte-Devote escape road
  [0.608, 0.625,  5.4, 12.5, 1, 1] // T10 Nouvelle Chicane escape pocket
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
    grassColor: 0x7d7f7a,
    forestColor: 0x626b5c,
    ridgeColor: 0x9e9587,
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
  pitBuilding: { sCenter: 0.473, side: -1, length: 152, depth: 8.5, height: 10.5, garages: 11, gapFromEdge: 0.6, style: 'monaco' },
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
    entryOpenStartT: 0.8735,
    entryOpenEndT: 0.8845,
    exitOpenStartT: 0.0295,
    exitOpenEndT: 0.0390,
    entryMergeT: [0.872, 0.885],
    exitMergeT: [0.029, 0.040],
    pitEntrySpawnT: 0.869,
    keyS: {
      outerWallStart: 0.025,
      outerWallEnd: 0.945,
      innerWallStart: 0.022,
      innerWallEnd: 0.988,
      limitStart: 0.240,
      bldgStart: 0.322,
      boxCenter: 0.473,
      bldgEnd: 0.623,
      limitEnd: 0.780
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
    accumAngle += Math.acos(Math.max(-1, Math.min(1, lutTan[k - 1].dot(lutTan[k]))));
    const distSince = (k - lastIdx) * ds;
    if (distSince >= 10 || (accumAngle >= 0.020 && distSince >= 2.0)) {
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
      [v3(-258.0, 3.6, 444.0), 3.5, 3.5],
      [v3(-286.0, 3.5, 404.0), 4.2, 4.0],
      // Main Pit Straight beside Monaco Pit Building (leftW=6.0 working + rightW=4.0 fast = 10.0m)
      [v3(-301.0, 3.5, 360.0), 6.0, 4.0],
      [v3(-313.0, 3.5, 310.0), 6.0, 4.0],
      [v3(-324.0, 3.5, 260.0), 6.0, 4.0],
      [v3(-335.0, 3.5, 210.0), 6.0, 4.0],
      [v3(-343.0, 3.6, 160.0), 5.2, 4.0],
      [v3(-348.0, 3.8, 110.0), 4.0, 3.6],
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
    [  80,  720],
    [ -85,  525],
    [-172,  445],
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
    [ 374, -356],
    [ 390, -478],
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

  function createUrbanPavingTex() {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#9e9b93'; ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = 'rgba(71, 85, 105, 0.22)'; ctx.lineWidth = 2;
    for (let x = 0; x <= 256; x += 32) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 256); ctx.stroke(); }
    for (let y = 0; y <= 256; y += 32) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(256, y); ctx.stroke(); }
    for (let i = 0; i < 320; i++) {
      ctx.fillStyle = (i % 2 === 0) ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)';
      ctx.fillRect((i * 59) % 256, (i * 97) % 256, 3, 3);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(0.035, 0.035);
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
    landDeck.position.y = 1.65;
    grp.add(landDeck);

    // C. Concrete Seawall Ribbon dropping from urban deck (y=1.68m) into the water (y=-2.5m) right along the exact coastline!
    const swPos = [], swUv = [], swIdx = [];
    let swDist = 0;
    for (let i = 0; i < monacoShoreline.length; i++) {
      const [x, z] = monacoShoreline[i];
      if (i > 0) swDist += Math.hypot(x - monacoShoreline[i - 1][0], z - monacoShoreline[i - 1][1]);
      swPos.push(x, -2.5, z, x, 1.68, z);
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
        const skipPit = (sideSign === 1) && ((t >= 0.870 && t <= 0.888) || (t >= 0.026 && t <= 0.043));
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

    // F. Cozy Riviera Terrace Houses tucked right under Beau Rivage's retaining wall (facing Chicane/Tunnel Exit!)
    const terMat1 = new THREE.MeshLambertMaterial({ map: createFacadeTex('#f3e5c8', '#334155', '#d97706', 5, 6) });
    const terMat2 = new THREE.MeshLambertMaterial({ map: createFacadeTex('#ebd4c8', '#1e293b', '#0284c7', 5, 6) });
    const terRoof = new THREE.MeshLambertMaterial({ color: 0xb45309 });
    [
      [ 20, -88, 16, 15, 14, 0.25, 0],
      [ 46, -96, 17, 17, 14, 0.25, 1],
      [ 72,-100, 16, 19, 14, 0.22, 0],
      [ 98,-108, 16, 21, 13, 0.20, 1],
      [124,-116, 15, 23, 13, 0.18, 0]
    ].forEach(([tx, tz, tw, th, td, rot, mi]) => {
      const hm = new THREE.Mesh(new THREE.BoxGeometry(tw, th, td), mi === 0 ? terMat1 : terMat2);
      hm.position.set(tx, 1.65 + th * 0.5, tz); hm.rotation.y = rot;
      const rf = new THREE.Mesh(new THREE.BoxGeometry(tw + 0.6, 1.4, td + 0.6), terRoof);
      rf.position.set(tx, 1.65 + th + 0.7, tz); rf.rotation.y = rot;
      grp.add(hm, rf);
    });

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
    const iTunStart = Math.floor(0.456 * lutSize);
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
      new THREE.Mesh(mkGeo(roofPos, roofUv, roofIdx), new THREE.MeshLambertMaterial({ color: 0x52525b, side: THREE.DoubleSide })),
      new THREE.Mesh(mkGeo(rWallPos, rWallUv, rWallIdx), new THREE.MeshLambertMaterial({ map: createTunnelWallTex(), side: THREE.DoubleSide })),
      new THREE.Mesh(mkGeo(lStripPos, null, lStripIdx), new THREE.MeshLambertMaterial({ color: 0xd4d4d8, side: THREE.DoubleSide }))
    );

    const colIM = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.68, 0.72, tunH, 10), new THREE.MeshLambertMaterial({ color: 0xe5e7eb }), colSpots.length);
    colSpots.forEach((cs, i) => {
      dm.position.set(cs.x, cs.y + tunH * 0.5, cs.z); dm.rotation.set(0, cs.yaw, 0); dm.scale.set(1, 1, 1); dm.updateMatrix();
      colIM.setMatrixAt(i, dm.matrix);
    });
    const litIM = new THREE.InstancedMesh(new THREE.BoxGeometry(0.65, 0.22, 2.2), new THREE.MeshBasicMaterial({ color: 0xfef08a }), lightSpots.length);
    lightSpots.forEach((ls, i) => {
      dm.position.set(ls.x, ls.y, ls.z); dm.rotation.set(0, ls.yaw, 0); dm.scale.set(1, 1, 1); dm.updateMatrix();
      litIM.setMatrixAt(i, dm.matrix);
    });
    grp.add(colIM, litIM);

    // Tunnel Entrance Red Portal ("MONTE-CARLO SBM") & Exit Dark Portal ("TAG Heuer")
    function addTunnelPortal(kIdx, text, bg, fg, acc) {
      const p = lutPos[kIdx], tan = lutTan[kIdx];
      const pg = new THREE.Group();
      const bMat = new THREE.MeshBasicMaterial({ map: createBannerTex(text, bg, fg, acc) });
      const sideM = new THREE.MeshLambertMaterial({ color: 0x334155 });
      const beam = new THREE.Mesh(new THREE.BoxGeometry(13.8, 2.3, 1.4), [sideM, sideM, sideM, sideM, bMat, bMat]);
      beam.position.set(0, tunH + 0.9, 0);
      pg.add(beam);
      pg.position.set(p.x, p.y, p.z);
      pg.rotation.y = Math.atan2(tan.x, tan.z);
      grp.add(pg);
    }
    addTunnelPortal(iTunStart, 'MONTE-CARLO SBM', '#991b1b', '#ffffff', '#f8fafc');
    addTunnelPortal(iTunEnd,   'TAG Heuer · MONACO', '#0f172a', '#ffffff', '#ef4444');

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

    // Casino de Monte-Carlo (+205, -335) — sandstone palace, 4 classical portico columns, grand staircase, copper domes & gold spires!
    const casinoGrp = new THREE.Group();
    const casBasePlinth = new THREE.Mesh(new THREE.BoxGeometry(50, 14, 30), sandstoneMat); casBasePlinth.position.y = -5; // grounded into hill
    const casMain = new THREE.Mesh(new THREE.BoxGeometry(46, 17, 26), creamMat); casMain.position.y = 8.5;
    const casPortico = new THREE.Mesh(new THREE.BoxGeometry(20, 3.2, 6.5), sandstoneMat); casPortico.position.set(0, 11.2, 15.5);
    const casPediment = new THREE.Mesh(new THREE.ConeGeometry(13, 4.5, 4), sandstoneMat); casPediment.position.set(0, 15.0, 15.5); casPediment.rotation.y = Math.PI / 4;
    const casStairs = new THREE.Mesh(new THREE.BoxGeometry(18, 2.2, 5.0), new THREE.MeshLambertMaterial({ color: 0xd6d3d1 })); casStairs.position.set(0, 1.1, 16.5);
    [-7.5, -2.5, 2.5, 7.5].forEach((cx) => {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.65, 9.6, 10), whiteMat);
      col.position.set(cx, 5.2, 17.5);
      casinoGrp.add(col);
    });
    const casCenterDome = new THREE.Mesh(new THREE.SphereGeometry(9.0, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.56), copperDomeMat);
    casCenterDome.position.set(0, 17, 0);
    const casFinial = new THREE.Mesh(new THREE.ConeGeometry(1.1, 4.5, 8), goldTrimMat); casFinial.position.set(0, 27.5, 0);
    [-17, 17].forEach((tx) => {
      const tw = new THREE.Mesh(new THREE.BoxGeometry(8.5, 23, 8.5), creamMat); tw.position.set(tx, 11.5, 10.5);
      const dmCap = new THREE.Mesh(new THREE.SphereGeometry(4.6, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.58), copperDomeMat);
      dmCap.position.set(tx, 23, 10.5);
      const spire = new THREE.Mesh(new THREE.ConeGeometry(0.85, 6.0, 6), goldTrimMat); spire.position.set(tx, 29.5, 10.5);
      casinoGrp.add(tw, dmCap, spire);
    });
    const casSign = new THREE.Mesh(new THREE.BoxGeometry(24, 2.4, 0.6), new THREE.MeshBasicMaterial({ map: createBannerTex('CASINO DE MONTE-CARLO', '#1c1917', '#fde047', '#b45309') }));
    casSign.position.set(0, 11.2, 19.0);
    casinoGrp.add(casBasePlinth, casMain, casPortico, casPediment, casStairs, casCenterDome, casFinial, casSign);
    casinoGrp.position.set(205, casY, -335);
    casinoGrp.rotation.y = -1.15;
    grp.add(casinoGrp);

    // Hôtel de Paris (+182, -280) — Parisian mansard roof, 3 ornate dark-slate domes, wrought-iron balconies & white café awnings
    const parisGrp = new THREE.Group();
    const pPlinth = new THREE.Mesh(new THREE.BoxGeometry(36, 14, 22), parisMat); pPlinth.position.y = -5;
    const pBody = new THREE.Mesh(new THREE.BoxGeometry(34, 19, 20), parisMat); pBody.position.y = 9.5;
    const pMansard = new THREE.Mesh(new THREE.BoxGeometry(32.5, 4.2, 18.5), slateDomeMat); pMansard.position.y = 21.0;
    const pAwning = new THREE.Mesh(new THREE.BoxGeometry(32, 0.65, 5.8), whiteMat);
    pAwning.position.set(0, 4.8, 12.4); pAwning.rotation.x = 0.22;
    [-11, 0, 11].forEach((dx) => {
      const pd = new THREE.Mesh(new THREE.SphereGeometry(4.8, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.62), slateDomeMat);
      pd.position.set(dx, 22.8, 4.5);
      const pf = new THREE.Mesh(new THREE.ConeGeometry(0.55, 3.2, 6), goldTrimMat);
      pf.position.set(dx, 28.4, 4.5);
      parisGrp.add(pd, pf);
    });
    parisGrp.add(pPlinth, pBody, pMansard, pAwning);
    parisGrp.position.set(182, casY, -280);
    parisGrp.rotation.y = -1.95;
    grp.add(parisGrp);

    // Casino Circular Fountain Garden (+150, -312) + Surrounding Palm Trees
    const lawn = new THREE.Mesh(new THREE.CylinderGeometry(13.5, 14.5, 1.2, 24), new THREE.MeshLambertMaterial({ color: 0x228b22 }));
    lawn.position.set(150, casY + 0.5, -312);
    const fRim = new THREE.Mesh(new THREE.TorusGeometry(5.6, 0.45, 8, 24), whiteMat);
    fRim.rotation.x = Math.PI / 2; fRim.position.set(150, casY + 1.2, -312);
    const fPool = new THREE.Mesh(new THREE.CylinderGeometry(5.5, 5.5, 1.0, 20), new THREE.MeshLambertMaterial({ color: 0x38bdf8 }));
    fPool.position.set(150, casY + 0.65, -312);
    fountainJet = new THREE.Mesh(new THREE.ConeGeometry(1.4, 5.4, 8), new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.85 }));
    fountainJet.position.set(150, casY + 3.4, -312);
    grp.add(lawn, fRim, fPool, fountainJet);

    // =========================================================================
    // 5. FAIRMONT HOTEL (Stepped Cruise-Ship Resort + Rooftop Pool), T6 HAIRPIN PLANTER & T7 PINK APT
    // =========================================================================
    // Fairmont Monte Carlo Hotel (+402, -412) — 3 stepped terraced decks grounded down to y=-6 coastal seawall!
    const fmY = getElevation(0.450) - 0.5;
    const fmGrp = new THREE.Group();
    const fmMat = new THREE.MeshLambertMaterial({ map: createFacadeTex('#e5dfd5', '#334155', '#f8fafc', 6, 12) });
    const fmSeawall = new THREE.Mesh(new THREE.BoxGeometry(48, 18, 38), new THREE.MeshLambertMaterial({ color: 0x9ca3af }));
    fmSeawall.position.y = -8.5; // solid coastal seawall down below water y=0!
    const fmTier1 = new THREE.Mesh(new THREE.BoxGeometry(46, 9, 36), fmMat); fmTier1.position.y = 4.5;
    const fmTier2 = new THREE.Mesh(new THREE.BoxGeometry(40, 8, 30), fmMat); fmTier2.position.y = 13.0;
    const fmTier3 = new THREE.Mesh(new THREE.BoxGeometry(33, 7, 24), fmMat); fmTier3.position.y = 20.5;
    const fmPool = new THREE.Mesh(new THREE.PlaneGeometry(18, 9.5), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
    fmPool.rotation.x = -Math.PI / 2; fmPool.position.set(0, 24.15, 0);
    // White poolside cabanas on Fairmont rooftop
    [-11, 11].forEach((cx) => {
      const cab = new THREE.Mesh(new THREE.BoxGeometry(3.8, 2.4, 7.5), whiteMat);
      cab.position.set(cx, 25.2, 0);
      fmGrp.add(cab);
    });
    const fmSign = new THREE.Mesh(new THREE.BoxGeometry(24, 3.0, 0.6), new THREE.MeshBasicMaterial({ map: createBannerTex('FAIRMONT MONTE CARLO', '#1c1917', '#f8fafc', '#d6d3d1') }));
    fmSign.position.set(0, 22.0, 12.3);
    fmGrp.add(fmSeawall, fmTier1, fmTier2, fmTier3, fmPool, fmSign);
    fmGrp.position.set(402, fmY, -412);
    fmGrp.rotation.y = -0.35;
    grp.add(fmGrp);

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

    // T7 Mirabeau Bas Iconic Pink-Wall Blue-Balcony Apartment (+330, -446, grounded into hill)
    const mbY = getElevation(0.393) - 1.0;
    const pinkMat = new THREE.MeshLambertMaterial({ map: createFacadeTex('#e7c4c0', '#334155', '#0284c7', 7, 6) });
    const pinkBldg = new THREE.Mesh(new THREE.BoxGeometry(20, 34, 18), pinkMat);
    pinkBldg.position.set(330, mbY + 7, -446); pinkBldg.rotation.y = 0.25;
    grp.add(pinkBldg);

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
    chGrp.position.set(-376, sdY, -55);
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
      { t: 0.855, text: 'P ZERO · PIRELLI', bg: '#facc15', fg: '#dc2626', acc: '#111827' }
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
    // 9. BOULEVARD PINE BELT + DENSE 240+ INSTANCED MEDITERRANEAN CITYSCAPE (Zero Sea Float, 60 FPS!)
    // =========================================================================
    // Only keep the authentic Boulevard Albert 1er tree belt separating S/F straight from Pit Building & K stands
    const treeSpots = [];
    for (let tv = 0.905; tv <= 1.022; tv += 0.008) {
      const tw = tv % 1.0;
      const idx = Math.floor(tw * lutSize) % lutSize;
      const p = lutPos[idx], r = lutRight[idx];
      treeSpots.push([p.x + r.x * 8.2, p.y, p.z + r.z * 8.2, 1.12]);
    }
    const tTrunkIM = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.30, 0.42, 5.2, 5), new THREE.MeshLambertMaterial({ color: 0x6b4f35 }), treeSpots.length);
    const tCrownIM = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(3.4, 1), new THREE.MeshLambertMaterial({ color: 0x2e6f30 }), treeSpots.length);
    treeSpots.forEach(([tx, ty, tz, sc], i) => {
      dm.rotation.set(0, i * 0.9, 0); dm.scale.set(sc, sc, sc);
      dm.position.set(tx, ty + 2.5 * sc, tz); dm.updateMatrix(); tTrunkIM.setMatrixAt(i, dm.matrix);
      dm.scale.set(sc * 1.25, sc * 0.72, sc * 1.25);
      dm.position.set(tx, ty + 6.4 * sc, tz); dm.updateMatrix(); tCrownIM.setMatrixAt(i, dm.matrix);
    });
    grp.add(tTrunkIM, tCrownIM);

    // Dense InstancedMesh Mediterranean Cityscape (4 facade groups + terracotta roofs = only 5 Draw Calls total!)
    const bldgMats = [
      new THREE.MeshLambertMaterial({ map: createFacadeTex('#f3e5c8', '#334155', '#d97706', 8, 6) }), // Warm Ochre
      new THREE.MeshLambertMaterial({ map: createFacadeTex('#ebd4c8', '#1e293b', '#0284c7', 9, 6) }), // Riviera Rose/Blue
      new THREE.MeshLambertMaterial({ map: createFacadeTex('#e2e8f0', '#334155', '#94a3b8', 10, 7) }), // Modern White Tower
      new THREE.MeshLambertMaterial({ map: createFacadeTex('#f5d0b5', '#1e293b', '#c2410c', 7, 5) })  // Terracotta Peach
    ];
    const roofCapMat = new THREE.MeshLambertMaterial({ color: 0xb45309 });

    const keepoutZones = [
      [-376, -55, 28], [205, -335, 38], [182, -280, 28], [150, -312, 24],
      [402, -412, 36], [308, -424, 16], [330, -446, 20], [-252, 235, 36],
      [-225, 456, 22], [-275, 615, 78]
    ];

    const buckets = [[], [], [], []];
    const allRoofs = [];
    let cSeed = 12345;
    const cRand = () => { cSeed = (cSeed * 1664525 + 1013904223) % 4294967296; return cSeed / 4294967296; };

    for (let bx = -640; bx <= 420; bx += 42) {
      for (let bz = -660; bz <= 600; bz += 42) {
        const jx = bx + (cRand() - 0.5) * 14;
        const jz = bz + (cRand() - 0.5) * 14;
        // Strictly on LAND (check center + seaward corners so ZERO building ever touches or floats over the sea!)
        if (getSeaWeight(jx, jz) > 0 || getSeaWeight(jx + 18, jz + 18) > 0 || getSeaWeight(jx + 18, jz) > 0 || getSeaWeight(jx, jz + 18) > 0) {
          continue;
        }
        // Check distance to track (must be >= 24m clear of all track segments!)
        let minD2 = Infinity, nearY = 10;
        for (let ci = 0; ci < terrainCoarse.length; ci++) {
          const cp = terrainCoarse[ci];
          const d2 = (jx - cp.x) * (jx - cp.x) + (jz - cp.z) * (jz - cp.z);
          if (d2 < minD2) { minD2 = d2; nearY = cp.y; }
        }
        const md = Math.sqrt(minD2);
        if (md < 24.5 || md > 360) continue;

        // Avoid overlapping iconic hero landmarks
        let hitLm = false;
        for (let li = 0; li < keepoutZones.length; li++) {
          const lz = keepoutZones[li];
          if (Math.hypot(jx - lz[0], jz - lz[1]) < lz[2] + 14) { hitLm = true; break; }
        }
        if (hitLm) continue;

        const bw = 20 + cRand() * 14;
        const bd = 18 + cRand() * 14;
        const bh = 24 + cRand() * 46;
        const rot = (cRand() - 0.5) * 0.45;
        const groundY = Math.max(1.65, evalTerrainHeight(jx, jz, { y: nearY, clear: 20 }, md).y);
        // Anchor bottom 16m below hillside terrain so buildings NEVER float on steep slopes or urban deck!
        const totalH = bh + 16;
        const cy = groundY - 16 + totalH * 0.5;
        const topY = groundY + bh;
        const bi = Math.floor(cRand() * 4) % 4;
        buckets[bi].push([jx, cy, jz, bw, totalH, bd, rot]);
        allRoofs.push([jx, topY + 0.9, jz, bw + 0.6, 1.8, bd + 0.6, rot]);
      }
    }

    const unitBox = new THREE.BoxGeometry(1, 1, 1);
    buckets.forEach((arr, bi) => {
      if (arr.length === 0) return;
      const im = new THREE.InstancedMesh(unitBox, bldgMats[bi], arr.length);
      arr.forEach(([x, y, z, w, h, d, rot], idx) => {
        dm.position.set(x, y, z); dm.rotation.set(0, rot, 0); dm.scale.set(w, h, d); dm.updateMatrix();
        im.setMatrixAt(idx, dm.matrix);
      });
      grp.add(im);
    });
    if (allRoofs.length > 0) {
      const rIM = new THREE.InstancedMesh(unitBox, roofCapMat, allRoofs.length);
      allRoofs.forEach(([x, y, z, w, h, d, rot], idx) => {
        dm.position.set(x, y, z); dm.rotation.set(0, rot, 0); dm.scale.set(w, h, d); dm.updateMatrix();
        rIM.setMatrixAt(idx, dm.matrix);
      });
      grp.add(rIM);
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
    if (dist <= 22.0) {
      return { y: minNearY - 3.0, dist, clear: nearest.clear };
    }
    const blend = Math.min(1, (dist - 22.0) / 95);
    const smooth = blend * blend * (3 - 2 * blend);
    const wave =
      Math.sin(x * 0.0042) * Math.cos(z * 0.0038) * 12 +
      Math.sin((x + z) * 0.0085) * 6;
    const mountainBoost = Math.max(0, Math.min(65, (-x - 360) * 0.12 + (-z - 250) * 0.14));
    let yVal = (minNearY - 3.0) + smooth * (26 + mountainBoost + wave);
    if (hasNear) {
      const capBlend = Math.max(0, Math.min(1, (dist - 22.0) / 26.0));
      yVal = Math.min(yVal, (minNearY - 2.6) + capBlend * 24.0);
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
