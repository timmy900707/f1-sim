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
    grassColor: 0x9b968a,
    forestColor: 0x878277,
    ridgeColor: 0x7a776e,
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
    // 9. REAL OPENSTREETMAP MONACO BUILDINGS (332 exact street-hugging footprints, 8 Draw Calls = 60 FPS!)
    //    + LUSH MEDITERRANEAN HILLSIDE GREENERY & STONE SIDEWALK STRIPS (Zero bare sandy hills!)
    // =========================================================================
    // A. Continuous Mediterranean Stone Sidewalk Shelf right outside barriers (bridges gap to street-facing walls)
    const swalkMat = new THREE.MeshLambertMaterial({ map: createUrbanPavingTex(), side: THREE.DoubleSide });
    const buildSidewalkRibbon = (sideSign) => {
      const pos = [], uv = [], idx = [];
      let dist = 0, segStart = true, prevB = 0;
      const step = 4;
      for (let k = 0; k <= lutSize; k += step) {
        const ki = k % lutSize, t = ki / lutSize;
        // Skip seaward harbor side (left = -1 along Port Hercule) and pit lane openings on right
        const isSeaSide = (sideSign === -1) && (t >= 0.450 && t <= 0.865);
        const isPitGap = (sideSign === 1) && ((t >= 0.870 && t <= 0.888) || (t >= 0.026 && t <= 0.043));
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
    const osmBuildings = [[0,7.9,43.9,[-77.7,579.5,-67.4,574.9,-70.1,568.7,-49.1,559.4,-45.8,566.7,-34.7,561.8,-43.0,543.0,-85.5,561.9]],[5,18.5,45.9,[-195.2,581.0,-208.3,586.6,-231.4,601.6,-229.0,606.5,-225.4,607.5,-187.2,600.9]],[4,6.2,44.2,[-82.8,-132.3,-85.7,-124.2,-85.4,-104.0,-96.9,-104.2,-96.9,-82.6,-71.7,-87.4,-55.8,-92.4,-56.8,-121.9]],[3,15.9,53.9,[-3.9,-201.1,-25.2,-145.9,-41.2,-135.7,-80.7,-154.6,-87.4,-140.6,-80.8,-137.4,-79.3,-140.4,-45.0,-123.2,-17.2,-136.0,1.4,-184.0,16.0,-178.9,6.8,-154.4,10.2,-152.7,11.8,-157.2,15.0,-156.2,18.7,-158.5,30.0,-186.1,29.3,-188.3]],[3,9.2,36.6,[-93.6,-159.7,-101.8,-144.1,-108.1,-130.6,-110.3,-122.9,-95.6,-119.7,-93.7,-124.5,-85.7,-124.2,-80.8,-137.4,-87.4,-140.6,-80.7,-154.6]],[4,8.4,35.8,[-156.7,-136.3,-151.9,-129.6,-145.8,-128.7,-146.8,-122.9,-130.5,-120.3,-127.6,-137.6,-120.2,-150.7,-109.3,-147.9,-102.9,-163.5,-118.9,-171.8,-123.7,-169.9,-143.9,-145.3]],[4,0.6,38.6,[-96.9,-104.2,-96.3,-114.6,-97.4,-114.9,-95.6,-119.7,-110.3,-122.9,-110.0,-116.5,-146.8,-122.9,-147.1,-108.5]],[0,12.9,40.3,[-102.9,-163.5,-109.3,-147.9,-101.8,-144.1,-93.6,-159.7]],[3,1.5,28.5,[-471.6,122.4,-485.8,140.8,-483.8,144.8,-468.6,144.1,-470.1,122.9]],[4,-9.3,18.1,[-428.6,123.4,-428.6,140.7,-418.3,141.0,-418.6,123.2]],[5,22.1,51.6,[-488.0,-253.9,-493.8,-241.5,-491.8,-239.9,-484.5,-240.1,-475.5,-239.1,-470.6,-247.4]],[0,14.1,38.1,[-317.3,-219.9,-317.0,-214.4,-318.6,-214.3,-318.1,-207.2,-315.6,-207.4,-315.3,-202.2,-296.1,-203.5,-297.5,-225.2,-305.3,-224.7,-304.8,-217.8,-307.3,-217.6,-307.5,-220.6]],[2,55.7,101.7,[53.7,-589.5,47.4,-589.9,45.8,-586.9,27.5,-604.9,24.3,-598.6,19.0,-583.6,12.7,-572.9,3.1,-562.0,-5.6,-554.7,-4.2,-553.3,6.0,-556.5,16.9,-557.4,35.9,-555.1,37.3,-562.6,32.3,-567.2,24.1,-568.2,30.3,-574.3,33.2,-578.6,46.1,-569.1,53.8,-580.6,56.0,-578.2,52.2,-573.1,59.0,-567.0,55.7,-563.8,52.2,-565.2,43.6,-565.2,39.5,-559.5,39.2,-554.7,65.3,-552.1,73.4,-555.9,69.9,-575.5]],[4,7.9,48.7,[-451.1,-46.6,-480.3,-14.8,-470.2,-5.2,-440.4,-38.0]],[4,60.0,80.7,[-158.5,-417.1,-150.5,-428.0,-168.3,-439.5,-175.1,-430.0]],[2,13.3,111.0,[-258.8,-172.6,-258.7,-145.1,-257.9,-142.3,-254.3,-140.5,-254.7,-137.6,-231.7,-128.9,-230.4,-133.0,-228.4,-129.7,-225.4,-129.7,-222.7,-130.9,-220.9,-133.2,-220.0,-137.6,-220.6,-142.1,-211.0,-152.6,-210.2,-154.8,-217.2,-168.0,-220.2,-169.0,-222.2,-168.0,-234.0,-151.1,-241.7,-153.9,-243.1,-171.2,-246.1,-174.1]],[0,50.8,80.3,[-49.5,-324.6,-63.0,-293.2,-51.4,-288.4,-37.6,-319.6]],[4,35.6,63.0,[-293.8,-409.1,-316.8,-385.2,-303.6,-372.5,-292.5,-384.5,-295.4,-387.4,-291.8,-392.8,-287.7,-391.0,-285.2,-392.0,-282.0,-389.0,-272.3,-398.7]],[4,2.4,43.2,[-459.1,29.7,-471.0,41.8,-455.9,56.7,-443.9,44.6]],[1,-10.8,16.6,[-418.6,120.8,-418.3,141.0,-413.5,140.9,-413.8,120.6]],[3,-8.1,15.9,[-304.1,-65.6,-304.0,-49.2,-288.7,-49.3,-288.7,-65.7]],[4,54.9,84.4,[18.6,-458.2,8.2,-439.3,20.0,-432.8,30.5,-451.7]],[5,59.3,88.8,[-80.9,-490.7,-86.7,-483.0,-86.3,-479.0,-72.3,-468.0,-64.7,-478.0]],[0,24.4,53.9,[-125.5,-258.5,-126.0,-261.6,-130.0,-264.2,-139.7,-245.4,-136.8,-243.6,-132.5,-244.0]],[1,2.0,29.0,[-484.6,274.4,-482.2,293.6,-449.7,289.6,-452.1,270.4]],[3,57.5,81.6,[-69.6,-424.9,-51.5,-416.7,-46.0,-429.0,-57.2,-431.4,-66.6,-428.7]],[4,22.9,52.4,[-473.6,-272.5,-473.6,-259.8,-470.2,-259.6,-464.1,-257.6,-463.8,-258.8,-460.2,-272.1,-469.6,-271.4,-469.8,-272.6]],[0,48.7,84.7,[-54.5,-276.6,-58.0,-267.8,-34.7,-258.3,-29.4,-271.4,-32.4,-272.6,-27.1,-284.7,-40.5,-290.5,-47.4,-273.7]],[2,62.6,103.4,[-137.4,-476.1,-139.8,-472.5,-141.9,-473.9,-155.4,-454.0,-152.7,-452.1,-155.5,-448.0,-141.7,-438.7,-123.0,-466.3]],[3,58.2,87.7,[-33.1,-483.8,-36.6,-484.8,-39.5,-483.4,-46.3,-464.1,-44.2,-462.4,-40.6,-461.4,-32.2,-456.1,-24.6,-468.7,-33.2,-474.7,-34.0,-477.5]],[4,6.5,33.9,[-507.1,369.9,-516.5,371.4,-515.2,379.0,-505.9,377.5]],[5,-4.6,19.5,[-453.3,127.9,-452.4,142.9,-440.4,142.5,-440.6,132.1,-445.4,132.1,-445.4,127.3]],[0,15.0,49.1,[-178.1,-174.9,-170.2,-164.0,-167.7,-165.8,-158.8,-153.5,-146.3,-162.6,-163.1,-185.7]],[1,27.7,48.4,[203.1,-455.1,184.4,-469.3,169.3,-450.0,171.1,-448.7,142.4,-411.7,159.8,-398.4]],[3,3.9,38.0,[-486.3,121.9,-496.1,114.2,-505.9,126.5,-496.0,134.4]],[4,-8.7,22.1,[-315.8,-72.3,-315.8,-55.9,-306.3,-55.9,-306.3,-62.7,-304.1,-62.7,-304.0,-72.3]],[2,44.8,85.6,[117.2,-556.6,101.9,-541.5,117.3,-525.9,122.2,-530.7,139.3,-513.5,140.9,-515.1,150.0,-506.0,157.2,-513.2,152.4,-518.0,173.8,-539.3,162.4,-550.7,145.0,-533.4,129.7,-548.9,127.3,-546.5]],[0,28.9,66.4,[-178.9,-367.7,-197.7,-358.3,-190.2,-343.2,-166.9,-354.5]],[0,21.5,51.0,[-412.9,-295.7,-404.7,-276.1,-386.1,-283.9,-394.4,-303.5]],[3,10.0,37.4,[-518.9,-107.8,-521.1,-104.3,-525.0,-106.8,-526.6,-104.1,-522.7,-101.7,-526.0,-96.5,-510.3,-86.6,-503.2,-98.0]],[4,6.1,33.5,[-475.6,351.5,-474.1,360.2,-462.0,357.9,-463.6,349.4]],[5,26.7,56.2,[-205.8,-323.6,-185.4,-306.9,-174.9,-316.0,-187.9,-332.5]],[0,11.3,42.1,[-302.1,-158.1,-322.4,-157.2,-321.5,-134.8,-267.5,-137.1,-269.3,-180.5,-303.2,-176.7]],[1,49.9,87.3,[89.3,-583.2,86.0,-578.0,83.3,-570.7,83.6,-561.8,85.5,-557.0,89.9,-555.9,103.2,-569.2]],[4,-1.4,25.6,[-447.7,272.8,-446.4,285.1,-432.5,283.6,-433.8,271.3]],[2,19.0,114.0,[266.2,-547.0,265.2,-511.3,276.6,-501.5,278.2,-481.3,292.5,-487.3,295.5,-485.9,295.2,-513.7,285.9,-513.7,287.2,-516.7,287.2,-546.7]],[0,6.1,33.5,[-505.0,357.6,-503.6,373.6,-485.0,372.0,-486.3,357.1,-491.2,356.3]],[1,0.2,24.3,[-465.9,116.6,-470.5,121.4,-468.6,123.1,-468.0,128.2,-463.7,128.0,-463.9,125.7,-459.6,120.7]],[5,-3.7,37.1,[-259.4,-73.5,-259.4,-55.0,-256.0,-55.1,-255.8,-50.6,-257.2,-50.1,-255.9,-45.6,-238.7,-49.0,-239.2,-50.7,-233.9,-51.7,-233.1,-49.7,-182.7,-64.4,-184.4,-69.1,-218.0,-70.5,-245.3,-65.0,-245.8,-67.6,-242.5,-68.3,-242.5,-73.3]],[4,-2.3,25.1,[-465.9,116.6,-456.7,122.6,-448.2,111.5,-446.7,112.9,-444.8,109.1,-454.2,101.4]],[5,21.9,51.4,[-390.7,-304.6,-385.4,-293.0,-370.6,-299.7,-375.9,-311.4]],[2,42.5,90.0,[161.2,-604.5,152.8,-596.3,167.7,-580.8,190.2,-562.0,199.1,-574.0,185.3,-585.5,181.0,-586.7]],[3,29.5,67.0,[-317.5,-355.0,-314.1,-354.4,-301.7,-367.0,-317.7,-383.2,-318.8,-381.6,-320.1,-382.9,-323.4,-379.2,-323.0,-377.2,-330.1,-371.1,-329.7,-367.2]],[2,23.8,64.6,[-127.9,-273.0,-160.8,-288.2,-186.0,-303.0,-208.5,-322.0,-232.2,-298.9,-243.6,-291.2,-221.5,-255.6,-206.7,-206.1,-193.9,-213.0,-207.9,-258.4,-212.9,-270.3,-224.6,-288.8,-216.2,-294.5,-207.8,-302.5,-192.2,-291.2,-194.2,-287.4,-138.1,-261.0,-134.6,-261.6]],[0,58.2,82.3,[-118.3,-422.0,-128.3,-407.0,-115.0,-398.1,-105.0,-413.1]],[1,-1.3,22.7,[-409.3,-70.6,-410.4,-68.2,-407.2,-65.6,-408.1,-63.8,-410.7,-65.4,-414.0,-61.1,-402.2,-51.2,-393.0,-58.7]],[3,7.0,34.4,[-500.0,386.4,-500.9,379.0,-505.5,380.0,-505.9,377.5,-515.2,379.0,-513.5,388.7]],[4,30.9,60.4,[-337.6,-401.2,-353.1,-384.8,-343.0,-375.1,-327.4,-391.5]],[2,-8.0,59.6,[-412.5,-18.2,-424.8,5.0,-421.9,6.8,-425.9,13.9,-414.0,19.9,-402.5,9.4,-395.4,-6.0,-382.4,-17.5,-377.9,-30.8,-386.8,-38.0,-391.2,-34.2,-393.7,-36.8]],[1,26.4,55.9,[-458.6,-299.8,-466.8,-295.2,-462.0,-286.2,-453.4,-290.6]],[2,-10.8,33.4,[-401.1,139.7,-392.7,139.4,-393.5,130.3,-390.5,130.1,-390.7,124.1,-382.3,123.4,-382.4,118.2,-401.5,119.0]],[2,17.9,92.2,[-498.6,-211.6,-481.0,-191.8,-466.2,-204.9,-478.0,-218.2,-481.5,-215.1,-487.3,-221.6]],[5,56.0,83.4,[-56.0,-396.0,-36.1,-388.7,-33.8,-390.6,-25.6,-410.1,-33.0,-413.2,-31.6,-416.5,-34.0,-418.9,-39.1,-420.8,-40.0,-418.4,-46.8,-420.9]],[1,-1.6,39.2,[-444.7,15.6,-457.7,27.9,-443.4,43.1,-440.2,42.8,-437.9,40.7,-439.1,39.4,-433.8,34.7,-433.1,36.3,-428.9,32.4]],[1,3.8,31.2,[-496.7,312.8,-510.8,314.5,-510.5,316.9,-507.3,316.6,-506.5,323.5,-495.6,322.2]],[3,10.2,44.3,[-418.1,-149.9,-386.2,-148.4,-385.4,-165.2,-417.2,-166.8]],[4,27.3,54.7,[-214.8,-381.6,-235.6,-353.0,-231.7,-326.2,-229.2,-325.1,-193.9,-340.3,-199.9,-356.3,-215.7,-349.4,-212.9,-339.6,-215.1,-339.1,-219.3,-346.9,-223.7,-345.6,-223.7,-351.0,-205.4,-359.6,-203.0,-364.6,-212.0,-382.1]],[5,5.5,26.2,[-439.3,-72.9,-440.2,-56.7,-433.7,-50.6,-429.3,-55.2,-429.9,-72.9]],[0,25.9,55.4,[-412.3,-324.1,-409.8,-317.5,-407.7,-318.5,-405.5,-314.2,-400.1,-317.0,-396.8,-315.7,-395.3,-319.3,-397.7,-323.9,-396.6,-327.1,-402.6,-331.9,-405.0,-327.4]],[1,-9.0,18.4,[-423.2,63.5,-441.2,86.4,-430.9,93.3,-425.6,94.1,-422.9,96.3,-414.8,95.9,-405.0,71.0]],[3,56.5,102.5,[24.3,-528.0,26.6,-525.9,13.4,-504.7,11.3,-506.0,-2.8,-490.1,-16.3,-487.0,-14.0,-472.7,-12.9,-470.9,-9.7,-471.5,-9.0,-467.7,-5.6,-468.1,-4.1,-465.0,2.9,-465.5,2.9,-469.3,6.4,-470.6,5.6,-473.8,9.2,-474.5,8.7,-477.8,10.2,-480.2,12.6,-479.0,37.6,-514.7,49.2,-518.3,52.2,-523.9,51.1,-534.2,39.5,-534.0,25.3,-531.0]],[2,36.1,117.1,[-136.0,-304.7,-126.0,-294.2,-127.4,-292.2,-117.6,-281.3,-116.2,-282.5,-112.0,-277.6,-110.7,-278.6,-103.4,-270.8,-102.2,-272.8,-98.0,-267.5,-79.7,-284.1,-84.8,-289.0,-86.9,-286.3,-93.8,-293.8,-95.5,-292.6,-111.0,-309.0,-109.3,-310.4,-121.3,-324.8,-134.7,-312.7]],[5,12.7,36.8,[-460.9,-195.2,-467.7,-189.5,-457.5,-177.5,-450.8,-183.2]],[0,40.3,69.8,[168.8,-575.6,159.6,-564.5,177.6,-549.5,186.9,-560.5]],[1,22.6,52.1,[-440.6,-282.2,-435.6,-271.6,-426.1,-276.1,-431.0,-286.7]],[3,59.4,80.1,[-158.5,-417.1,-175.1,-430.0,-181.2,-421.5,-182.3,-416.8,-166.9,-405.6]],[4,-12.0,15.4,[-401.4,122.5,-407.1,122.6,-406.6,130.5,-413.6,131.0,-413.5,140.9,-401.1,139.7]],[2,53.2,104.0,[54.3,-503.8,38.0,-486.8,61.3,-465.3,65.4,-462.9,69.1,-463.3,71.4,-465.9,73.3,-485.6]],[0,44.4,71.8,[137.6,-581.2,123.8,-567.6,145.9,-545.2,159.7,-558.7]],[3,7.6,37.1,[-445.5,362.7,-458.0,364.3,-456.7,374.7,-443.7,372.3]],[2,-10.4,57.2,[-391.6,49.9,-398.4,82.3,-380.6,86.1,-373.8,53.7]],[5,10.1,34.1,[-445.4,-181.9,-449.8,-174.8,-440.2,-168.9,-435.9,-176.0]],[0,15.7,39.7,[77.1,-188.6,57.8,-204.4,51.5,-196.0,52.4,-193.8,46.2,-188.6,42.8,-182.9,42.1,-174.9,40.0,-173.6,39.5,-168.1,35.6,-168.2,36.7,-171.4,30.8,-172.1,29.9,-169.4,23.7,-170.3,22.5,-166.4,37.0,-164.4,37.6,-161.3,40.0,-161.3,39.3,-155.5,41.1,-152.7,46.3,-134.1,69.8,-142.7,66.5,-153.5,62.0,-151.2,59.4,-158.6,61.5,-165.0,61.5,-176.5,66.3,-184.5,71.4,-180.5]],[3,56.4,85.9,[-28.2,-444.9,-32.9,-435.0,-29.8,-430.7,-26.8,-430.9,-25.6,-428.7,-19.9,-425.9,-16.8,-426.1,-13.3,-430.3,-11.4,-437.4]],[4,22.6,52.1,[-455.1,-274.6,-449.5,-262.7,-439.2,-267.5,-444.8,-279.5]],[5,59.1,83.1,[-102.8,-458.2,-96.9,-454.6,-104.6,-442.7,-91.6,-433.8,-83.9,-444.4,-81.7,-449.2,-82.1,-453.6,-93.7,-463.4,-98.4,-463.2,-100.5,-461.6]],[0,57.1,81.2,[-158.0,-368.3,-151.9,-364.2,-148.3,-365.2,-132.5,-378.9,-144.3,-385.4]],[1,24.4,53.9,[-504.0,-260.9,-510.1,-248.7,-496.9,-242.1,-490.8,-254.3]],[3,19.3,55.3,[-118.9,-202.2,-130.9,-210.9,-136.8,-203.4,-155.0,-218.2,-164.4,-208.1,-145.4,-187.5,-133.8,-180.2]],[4,23.1,52.6,[-331.2,-333.7,-323.0,-312.0,-306.2,-319.3,-311.2,-331.7,-318.8,-339.0]],[0,3.1,30.5,[-525.1,284.1,-523.4,296.4,-509.8,294.6,-509.3,298.3,-499.1,296.4,-501.1,281.8]],[3,13.9,58.0,[-204.7,-151.2,-192.2,-154.6,-186.5,-158.5,-185.5,-156.3,-175.8,-162.3,-189.2,-181.8,-210.4,-166.8,-208.2,-164.2,-209.2,-161.3,-206.4,-157.7,-207.2,-155.0]],[3,27.7,57.2,[-398.4,-339.0,-397.4,-335.9,-399.7,-333.8,-391.0,-324.6,-369.6,-345.0,-378.0,-353.3,-382.6,-348.4,-385.4,-347.4,-389.0,-348.5]],[4,10.0,44.1,[-360.5,-148.5,-330.7,-149.4,-331.5,-173.8,-361.2,-172.8]],[5,22.7,43.4,[145.5,-476.7,150.1,-473.4,146.4,-468.2,151.4,-464.6,153.7,-467.9,159.8,-464.1,188.4,-504.1,201.1,-495.2,182.3,-470.7,198.9,-458.0,228.6,-498.7,227.4,-505.0,188.4,-529.5,181.9,-527.9]],[1,26.3,55.8,[-458.6,-299.8,-453.4,-290.6,-445.5,-295.0,-450.7,-304.2]],[3,1.9,28.9,[-410.5,330.6,-443.4,336.3,-438.0,368.2,-405.1,362.6]],[4,9.7,57.2,[-495.3,-91.2,-504.7,-77.2,-484.5,-64.5,-481.0,-63.7,-477.0,-69.1,-477.3,-77.8]],[0,57.2,84.6,[-82.8,-407.8,-61.0,-397.5,-52.7,-414.9,-74.5,-425.2]],[1,14.6,38.6,[-454.6,-216.1,-454.6,-209.0,-450.7,-204.1,-435.3,-206.1,-439.9,-217.9]],[3,57.8,91.9,[-139.8,-391.1,-126.6,-380.7,-115.5,-394.8,-128.7,-405.2]],[5,7.2,34.6,[-485.0,372.0,-501.5,374.0,-500.0,386.4,-483.5,384.3]],[0,43.9,68.0,[150.1,-596.6,140.2,-587.1,156.3,-570.5,161.5,-575.5,160.0,-577.1,164.6,-581.6]],[1,57.0,86.5,[-21.2,-465.5,-23.6,-457.8,-25.7,-458.6,-29.4,-450.3,-8.6,-440.9,-3.1,-453.1]],[2,57.5,111.7,[-193.5,-411.0,-205.6,-392.7,-206.5,-383.9,-201.8,-371.5,-187.3,-378.0,-189.5,-385.6,-181.1,-401.6]],[5,12.1,39.5,[-414.0,-227.4,-407.4,-213.3,-373.2,-229.2,-379.8,-243.3]],[2,32.6,120.3,[-22.8,-259.8,-35.9,-223.3,-16.1,-216.3,-3.0,-252.8]],[1,28.6,49.3,[197.7,-550.7,189.2,-537.8,202.5,-529.0,211.0,-541.9]],[3,27.8,63.8,[-172.9,-323.1,-164.7,-311.5,-167.6,-306.4,-165.2,-301.3,-158.2,-300.1,-148.5,-316.3,-144.8,-324.3,-154.5,-337.9,-163.9,-337.8]],[4,6.6,36.1,[-445.5,362.7,-447.9,345.8,-457.3,348.3,-454.5,363.7]],[5,35.6,63.0,[-234.3,-442.9,-261.8,-404.2,-237.6,-387.0,-217.1,-415.9,-218.3,-417.6,-211.8,-426.9]],[0,19.4,48.9,[-467.4,-246.8,-468.1,-233.6,-447.2,-232.5,-446.5,-245.6]],[1,17.6,45.0,[-440.7,-248.6,-433.7,-233.1,-404.8,-243.9,-413.7,-260.3]],[3,5.1,32.5,[-494.1,75.9,-503.9,86.1,-498.6,92.1,-504.1,98.9,-503.5,106.7,-499.1,110.5,-488.5,98.1,-494.1,93.6,-484.1,84.0]],[4,54.4,83.9,[36.6,-482.7,28.2,-472.4,42.6,-459.1,51.3,-469.8]],[5,4.1,31.5,[-495.6,322.2,-506.5,323.5,-509.1,325.1,-507.5,333.0,-494.5,330.4]],[0,5.7,35.2,[-425.2,-88.8,-425.7,-77.5,-424.9,-73.5,-418.6,-79.5]],[1,-4.1,20.0,[-424.1,40.9,-457.1,75.2,-451.4,81.0,-418.3,46.5]],[2,-10.3,50.6,[-388.1,330.3,-352.5,323.0,-364.6,263.7,-400.2,270.9]],[4,40.9,75.0,[174.4,-619.2,163.0,-606.7,183.6,-588.5,199.1,-576.4,204.6,-580.3,204.7,-587.0,202.8,-592.9,193.2,-611.4]],[1,46.3,90.5,[98.1,-586.4,98.7,-582.8,105.5,-574.6,108.5,-574.3,144.5,-609.3,144.5,-612.5,140.5,-616.4,138.0,-616.4,134.8,-620.1,132.4,-620.0]],[0,11.8,39.2,[-390.6,-221.2,-383.3,-205.2,-363.3,-214.9,-366.2,-222.4,-369.4,-220.9,-373.2,-229.2]],[1,-7.2,16.9,[-431.6,102.4,-443.2,117.2,-440.7,119.0,-426.2,119.6,-426.1,106.4]],[3,12.0,39.4,[-434.7,-209.0,-426.5,-191.8,-405.4,-201.8,-411.8,-215.2,-418.1,-212.3,-418.9,-214.0,-428.6,-209.4,-429.6,-211.4]],[4,49.9,79.4,[76.2,-604.3,60.9,-590.5,73.2,-579.4,87.4,-593.8]],[5,4.2,34.9,[-507.2,128.3,-518.8,144.4,-508.3,151.9,-496.7,135.8]],[1,-6.1,28.0,[-281.3,-82.6,-281.4,-70.3,-279.7,-70.3,-279.7,-68.3,-271.2,-68.3,-271.2,-62.7,-281.9,-62.7,-281.9,-44.0,-261.0,-44.0,-261.0,-62.7,-264.2,-62.7,-264.2,-68.3,-262.3,-67.7,-262.2,-69.6,-259.9,-69.7,-260.0,-77.9,-264.9,-78.0,-264.8,-81.1,-268.6,-84.6,-274.5,-84.6,-274.5,-82.6]],[1,47.3,91.5,[142.7,-500.5,125.3,-513.1,89.4,-463.3,92.2,-461.4,90.5,-459.1,93.5,-456.9,91.6,-454.2,103.3,-445.8]],[4,34.2,63.7,[-332.6,-413.1,-339.1,-405.5,-322.8,-391.5,-316.3,-399.1]],[2,68.6,193.6,[-182.3,-456.4,-176.5,-455.1,-163.3,-464.6,-169.5,-474.0,-165.0,-488.2,-170.4,-494.5,-180.8,-495.2,-190.7,-493.5,-194.3,-483.0,-207.5,-480.9,-209.3,-471.0,-194.6,-467.1,-195.0,-463.6,-187.3,-463.7]],[0,5.5,35.0,[-477.6,339.7,-475.6,351.5,-457.3,348.3,-459.4,336.5]],[1,16.2,36.9,[-292.4,-223.4,-290.5,-208.0,-288.0,-208.3,-287.5,-204.2,-277.7,-205.4,-278.2,-209.0,-272.1,-209.8,-273.2,-219.3,-277.6,-218.8,-278.4,-225.1]],[3,0.8,36.8,[-341.2,-112.6,-346.3,-111.4,-346.2,-100.8,-356.9,-99.2,-354.3,-86.2,-335.2,-89.1,-336.5,-98.4,-335.2,-99.0,-334.3,-101.6,-340.8,-102.8,-340.8,-109.3,-331.6,-109.9,-331.1,-107.3,-319.6,-109.9,-320.3,-112.8,-311.7,-113.8,-308.7,-94.1,-289.6,-99.6,-288.4,-103.4,-308.9,-113.0,-310.6,-121.5,-322.6,-129.6,-328.6,-131.8,-334.3,-130.6,-338.6,-127.4,-341.8,-121.5]],[5,3.7,30.7,[-479.2,306.2,-475.9,331.2,-454.2,328.3,-457.6,303.3]],[0,-4.5,19.5,[-452.6,99.5,-441.4,108.9,-433.0,98.7,-444.4,89.6]],[1,3.4,32.9,[-418.6,-79.5,-424.9,-73.5,-425.5,-68.4,-424.1,-67.0,-423.8,-64.4,-417.0,-59.5,-412.2,-66.4,-412.3,-72.9]],[3,34.6,64.1,[-63.0,-293.2,-77.2,-262.6,-60.7,-255.6,-56.7,-265.0,-63.0,-267.7,-58.0,-279.4,-56.3,-278.7,-51.4,-288.4]],[4,49.8,79.3,[-27.1,-284.7,-16.9,-308.3,-32.8,-315.1,-43.0,-291.6]],[2,15.5,61.5,[-351.1,-251.4,-337.8,-224.1,-320.4,-232.5,-326.2,-244.3,-269.9,-271.8,-277.5,-287.4]],[1,-0.6,23.4,[-468.6,144.1,-454.6,143.0,-455.1,126.2,-462.8,126.4,-462.8,130.0,-469.6,130.5]],[3,3.4,40.8,[-477.9,91.3,-493.9,111.6,-484.0,119.4,-468.0,99.1]],[4,8.6,38.1,[-438.7,-96.4,-439.0,-85.4,-435.8,-85.4,-436.1,-76.5,-427.7,-75.9,-427.1,-92.9,-433.1,-93.2,-433.0,-96.1]],[5,59.3,88.8,[-79.0,-493.7,-62.5,-482.0,-57.0,-489.8,-73.5,-501.5]],[2,21.1,57.1,[-372.2,-315.8,-362.5,-293.5,-325.3,-309.8,-335.1,-332.0]],[1,30.4,51.1,[210.6,-567.4,197.7,-550.7,211.0,-541.9,222.8,-559.5]],[3,3.3,30.7,[-499.1,296.4,-512.5,298.7,-510.8,314.5,-496.7,312.8]],[2,19.1,63.2,[-243.4,-253.7,-279.8,-240.3,-266.4,-199.3,-263.2,-196.2,-248.9,-198.2,-246.7,-200.5,-257.4,-231.1,-237.7,-238.1]],[5,-7.3,20.1,[-440.4,127.3,-440.4,142.5,-428.6,142.9,-428.4,126.3]],[0,10.0,44.1,[-382.0,-167.8,-382.4,-145.3,-363.5,-145.0,-363.2,-167.4]],[1,9.9,47.4,[-498.2,-66.5,-504.7,-60.8,-505.1,-63.9,-509.8,-62.0,-509.4,-59.2,-517.3,-60.2,-522.4,-49.7,-522.1,-46.6,-516.8,-44.2,-504.8,-44.0,-497.1,-47.5,-486.7,-55.3,-486.7,-58.6]],[3,27.8,55.8,[-356.8,-375.4,-378.0,-353.3,-372.3,-347.8,-370.6,-349.7,-362.0,-341.5,-342.6,-361.8]],[4,-9.4,24.7,[-334.6,-67.8,-334.5,-56.8,-333.4,-48.3,-323.7,-48.4,-323.8,-57.1,-319.2,-57.1,-319.4,-69.5,-329.5,-69.4]],[5,6.6,36.1,[-463.6,349.4,-461.6,360.4,-458.8,359.9,-458.0,364.3,-454.5,363.7,-457.3,348.3]],[3,22.0,51.5,[-104.8,-231.7,-110.4,-234.2,-115.0,-234.4,-119.9,-223.7,-123.1,-225.1,-127.0,-216.6,-125.5,-215.9,-127.9,-210.9,-116.8,-205.8]],[4,1.4,35.5,[-426.0,-64.0,-426.4,-58.5,-423.6,-48.6,-414.4,-50.4,-415.4,-56.5,-417.0,-59.5,-423.8,-64.4]],[5,58.6,82.7,[-106.2,-440.5,-115.0,-425.9,-102.5,-417.3,-92.8,-431.5]],[0,5.3,39.4,[-491.2,356.3,-492.5,348.1,-490.1,347.7,-491.3,340.4,-514.4,344.0,-512.0,359.6,-505.0,357.6]],[3,53.0,93.8,[57.4,-505.6,74.3,-487.0,77.9,-487.6,93.4,-514.1,93.9,-520.1,83.4,-531.7]],[4,73.7,101.1,[-181.6,-512.5,-188.2,-521.0,-210.4,-503.7,-203.9,-495.2]],[5,22.5,52.0,[-427.6,-287.9,-423.2,-278.5,-411.8,-283.8,-416.2,-293.2]],[0,7.2,36.7,[-218.3,-135.5,-212.3,-121.0,-196.3,-127.7,-202.3,-142.2]],[3,7.1,36.6,[-456.7,374.7,-458.8,359.9,-473.1,362.3,-470.9,377.0]],[4,-10.3,19.2,[-390.0,43.1,-391.6,49.9,-373.8,53.7,-372.0,55.3,-370.2,47.7]],[5,57.8,87.3,[-49.3,-457.5,-49.3,-450.2,-47.6,-444.9,-44.9,-440.5,-36.6,-433.6,-29.0,-445.9,-45.8,-457.5]],[0,26.4,55.9,[-448.2,-305.8,-443.9,-297.4,-435.9,-301.5,-440.2,-309.9]],[1,10.2,34.2,[-434.6,-175.7,-440.7,-165.4,-435.1,-164.6,-430.0,-161.5,-428.0,-158.7,-425.3,-157.3,-423.0,-157.7,-421.7,-159.1,-420.9,-171.1]],[4,2.7,33.5,[-506.5,243.6,-514.6,244.6,-512.9,258.2,-520.4,259.1,-519.6,265.4,-504.1,263.5]],[5,17.1,46.6,[-382.5,-276.0,-378.8,-268.5,-375.9,-269.9,-373.5,-265.3,-356.5,-273.9,-362.6,-286.0]],[0,12.6,42.1,[-349.3,-231.0,-354.1,-228.6,-350.9,-221.1,-345.8,-223.7]],[1,11.6,42.4,[-338.0,-210.2,-344.9,-206.5,-342.6,-202.2,-347.1,-199.8,-345.8,-197.3,-343.1,-198.8,-339.5,-192.1,-340.3,-189.8,-338.6,-189.1,-339.6,-186.4,-337.4,-185.6,-335.6,-186.7,-336.2,-189.0,-328.8,-193.0]],[3,6.7,30.8,[-361.2,-131.9,-359.9,-117.4,-347.9,-118.4,-349.1,-132.9]],[4,16.3,45.8,[-346.1,-290.0,-340.4,-277.9,-327.6,-284.0,-330.2,-289.4,-328.4,-290.2,-331.6,-296.9]],[5,12.3,36.4,[-376.3,-243.5,-368.4,-228.0,-361.3,-231.6,-358.6,-226.3,-349.3,-231.0,-359.9,-251.8]],[2,12.3,56.4,[-345.0,-224.2,-363.3,-214.9,-356.2,-201.0,-338.0,-210.2]],[1,18.7,48.2,[-317.8,-304.7,-311.5,-290.9,-289.8,-300.8,-296.1,-314.6]],[3,8.5,46.0,[-503.9,7.0,-528.8,33.1,-531.7,41.4,-525.9,46.4,-520.5,48.6,-496.0,19.5,-496.0,13.1]],[4,28.7,62.8,[-108.0,-190.5,-96.3,-180.9,-46.3,-161.2,-48.5,-155.4,-39.4,-151.8,-35.4,-153.4,-33.8,-160.3,-30.4,-161.4,-18.3,-196.5,-17.0,-198.3,-24.6,-203.4,-82.5,-224.6,-83.7,-227.2,-86.3,-228.8,-90.0,-228.8,-93.0,-227.3,-94.4,-224.7,-94.1,-221.6]],[5,17.4,46.9,[-407.5,-264.0,-402.6,-252.6,-384.0,-260.6,-388.9,-272.0]],[0,17.0,46.5,[-360.0,-285.3,-354.9,-274.3,-344.7,-279.0,-349.6,-289.5]],[1,4.8,34.3,[289.5,-549.3,290.3,-532.4,298.4,-532.8,299.1,-516.3,309.8,-516.7,308.3,-550.2]],[3,36.3,72.3,[235.1,-576.3,239.4,-575.5,245.4,-582.4,247.8,-597.3,242.2,-602.1,227.7,-603.1,223.4,-599.8,221.4,-586.1,227.7,-580.1,231.7,-584.2,237.7,-582.4]],[4,30.6,66.6,[272.7,-578.4,271.2,-556.6,305.8,-554.3,307.3,-576.0]],[5,7.1,36.6,[-394.9,-99.8,-399.7,-103.8,-398.4,-105.3,-413.2,-116.5,-419.5,-119.8,-422.3,-116.8,-418.7,-113.8,-413.8,-106.9,-406.9,-91.1,-404.5,-89.3,-402.8,-91.5,-405.7,-93.7,-406.7,-96.7,-405.3,-98.5,-403.1,-99.6,-398.1,-95.7]],[3,27.7,57.2,[-400.0,577.1,-403.1,583.3,-381.2,593.5,-381.8,595.6,-369.8,598.9,-365.0,587.3,-367.8,586.0,-364.8,580.8,-372.6,578.6,-375.4,586.4]],[3,0.7,41.5,[-452.5,237.5,-487.9,241.6,-486.0,260.9,-450.8,257.9]],[0,15.0,27.5,[293.0,-129.8,307.0,-128.3,340.6,-173.1,330.1,-197.7,297.3,-201.3,295.9,-205.5,290.2,-206.0,272.4,-182.2,274.5,-177.7,273.2,-175.4]],[1,69.7,99.2,[-76.8,-562.2,-60.7,-580.6,-68.9,-594.2,-73.4,-590.4,-85.0,-577.3,-84.9,-574.7,-82.4,-572.3,-84.8,-569.3]],[5,36.5,66.0,[-413.6,-389.3,-421.2,-396.5,-428.4,-389.0,-426.7,-387.3,-424.3,-389.8,-423.6,-392.0,-417.0,-385.6]],[3,66.4,112.4,[-33.0,-619.7,-65.9,-596.2,-33.2,-552.5,-0.5,-578.5]],[3,39.5,75.5,[-560.5,-351.0,-560.9,-340.8,-551.2,-338.4,-488.7,-318.4,-483.8,-320.7,-490.7,-337.2,-497.8,-340.8,-496.7,-343.0,-498.6,-344.0,-498.0,-345.2,-505.1,-348.9,-505.8,-347.7,-509.2,-349.3,-510.3,-347.1,-515.0,-349.5,-516.2,-347.1,-521.3,-349.8]],[1,63.0,92.5,[-92.4,-516.3,-95.6,-518.6,-107.0,-502.4,-92.1,-490.8,-90.5,-491.1,-82.2,-505.3,-82.6,-506.8,-81.4,-508.3,-89.7,-514.3,-90.8,-512.9,-93.5,-514.7]],[4,32.5,68.5,[-416.9,-365.7,-421.0,-368.6,-423.4,-366.1,-426.6,-369.1,-428.9,-367.0,-430.0,-368.0,-461.1,-335.3,-456.4,-324.3]],[3,60.5,90.0,[2.0,-597.5,3.8,-596.6,0.3,-591.1,-2.6,-584.4,4.5,-576.4,13.3,-590.2,16.0,-598.7,6.8,-604.6]],[4,30.5,66.5,[-516.7,-323.4,-524.9,-307.1,-509.3,-299.6,-507.3,-299.3,-506.4,-300.3,-502.1,-299.8,-498.2,-297.8,-495.5,-294.8,-496.5,-293.0,-494.1,-292.4,-481.8,-285.4,-470.3,-296.3,-472.9,-301.6]],[5,65.3,101.3,[-54.5,-571.3,-54.7,-574.1,-57.5,-576.3,-57.4,-578.0,-60.7,-580.6,-76.8,-562.2,-52.5,-540.9,-46.9,-547.5,-48.6,-549.1,-42.3,-556.4,-45.9,-561.6,-48.1,-563.3,-48.1,-564.7,-51.4,-566.0,-53.7,-563.4,-58.0,-567.1]],[0,78.6,108.1,[-136.7,-582.2,-129.4,-596.6,-132.1,-599.5,-137.0,-595.0,-148.9,-607.8,-158.0,-599.3,-156.6,-597.8,-159.5,-596.1,-160.2,-594.9,-159.5,-593.6,-156.9,-593.8,-152.2,-590.4,-152.1,-588.8,-150.7,-587.8,-148.9,-588.0,-141.3,-582.2,-140.0,-583.9]],[3,38.1,67.6,[-464.5,-367.0,-470.7,-379.4,-483.8,-373.4,-478.1,-360.7]],[3,31.4,60.9,[-477.6,-329.0,-472.7,-317.0,-458.9,-322.8,-465.3,-338.2]],[5,38.8,68.3,[-470.3,-383.9,-465.5,-374.4,-457.5,-378.4,-462.2,-388.0]],[1,33.8,63.3,[-361.1,-390.3,-351.5,-402.1,-359.2,-409.3,-368.5,-397.3]],[3,39.2,68.7,[-498.8,-370.5,-493.1,-357.2,-481.6,-362.2,-487.2,-375.3]],[4,35.9,65.4,[-414.2,-389.8,-405.9,-381.9,-395.8,-397.5,-403.9,-405.2]],[1,33.3,62.8,[-392.7,-382.7,-377.7,-373.8,-367.3,-386.4,-379.9,-398.5,-381.9,-398.6]],[4,30.3,59.8,[-507.4,-298.6,-496.5,-293.0,-495.5,-294.8,-498.2,-297.8,-502.1,-299.8,-506.4,-300.3]],[5,27.1,56.6,[-504.3,-271.5,-500.8,-269.4,-487.4,-281.1,-490.8,-282.9]],[0,32.2,61.7,[-401.8,-369.4,-389.2,-360.0,-377.7,-373.8,-392.7,-382.7]],[5,29.4,58.9,[-507.8,-282.1,-508.7,-283.3,-505.2,-290.3,-512.7,-294.1,-518.3,-283.4,-509.2,-279.2]],[4,28.4,57.9,[-490.8,-282.9,-504.1,-289.8,-507.5,-282.8,-504.0,-280.3,-503.1,-282.1,-496.5,-278.1]],[5,61.5,91.0,[-42.0,-531.6,-37.1,-532.2,-32.6,-543.1,-42.3,-556.4,-48.6,-549.1,-46.9,-547.5,-51.0,-542.6]],[3,72.7,102.2,[-87.6,-602.2,-103.1,-597.6,-94.9,-578.3,-92.3,-575.9,-86.7,-582.9,-86.1,-603.4]],[0,28.2,57.7,[-507.8,-282.1,-510.9,-275.5,-504.3,-271.5,-496.5,-278.1,-503.1,-282.1,-504.0,-280.3]],[4,60.8,90.3,[-105.9,-467.7,-104.9,-471.1,-103.8,-470.2,-95.7,-480.9,-97.2,-482.0,-95.0,-484.9,-108.5,-495.1,-121.0,-478.4]],[0,38.2,67.7,[-459.5,-389.3,-452.9,-373.3,-439.7,-382.1,-449.2,-396.2]],[0,34.8,64.3,[-416.0,-367.0,-405.9,-381.9,-413.6,-389.3,-420.9,-381.4,-418.0,-378.8,-421.0,-375.6,-423.8,-378.3,-427.0,-374.7]],[3,40.7,70.2,[-499.5,-364.8,-501.6,-369.7,-511.3,-366.1,-518.3,-365.7,-519.0,-360.2]],[4,19.7,65.7,[-478.1,-167.0,-507.1,-208.6,-504.7,-212.3,-529.1,-242.1,-546.5,-255.4,-562.5,-240.6,-548.1,-224.2,-535.5,-214.3,-519.8,-197.9,-499.7,-149.0]],[1,5.9,46.7,[320.7,-424.6,318.1,-463.5,304.2,-463.6,302.9,-462.4,303.1,-458.3,301.3,-458.2,301.9,-449.9,298.9,-449.7,299.9,-434.5,302.9,-434.7,303.4,-427.6,305.3,-426.9,305.6,-423.5,319.2,-423.6]],[0,14.1,38.1,[-13.6,-115.0,0.5,-120.3,-5.4,-139.4,1.3,-141.5,0.6,-143.6,4.4,-144.7,2.5,-151.6,-1.4,-150.7,-4.6,-151.7,-7.5,-154.9,-8.4,-158.0,-17.2,-136.0,-27.7,-131.2,-24.1,-125.3,-14.9,-118.9]],[1,12.1,36.1,[-15.0,-113.0,-16.3,-117.8,-27.0,-125.3,-27.9,-127.2,-44.7,-119.7,-44.2,-118.5,-54.2,-113.9,-55.1,-100.2,-53.1,-94.7]],[2,-10.0,64.3,[-376.4,13.3,-385.6,35.2,-368.2,42.4]],[4,-12.3,17.2,[-316.4,2.4,-304.7,-2.0,-307.0,-7.9,-318.6,-3.5]],[1,26.8,56.3,[-367.6,553.6,-371.6,562.3,-365.4,563.7,-363.2,558.4,-357.2,560.4,-356.3,558.0]],[4,14.0,60.0,[-41.1,-83.0,-29.9,-81.1,53.8,-88.6,55.4,-94.2,51.2,-115.2]],[4,15.0,25.1,[269.3,-238.7,241.0,-199.1,230.9,-186.4,218.6,-174.6,171.4,-140.0,177.6,-125.6,172.6,-123.1,178.2,-109.6,181.2,-108.5,209.6,-105.4,217.2,-113.8,252.7,-109.3,278.8,-146.9,265.4,-172.9,294.7,-211.9,282.6,-211.2]],[5,1.0,28.4,[-219.6,-110.7,-219.5,-107.7,-154.5,-105.3,-154.3,-109.3,-151.7,-109.3,-151.3,-121.8,-159.9,-132.8,-190.5,-115.7]],[3,16.9,43.9,[-458.9,427.8,-479.6,433.6,-463.5,491.4,-454.9,489.0,-454.0,492.3,-441.3,494.0]],[4,-9.7,19.8,[-327.4,465.3,-315.1,476.4,-312.9,477.1,-307.3,470.8,-309.1,469.1,-307.9,467.8,-305.7,469.8,-301.9,465.6,-303.2,464.4,-302.0,463.1,-312.9,454.1,-316.2,457.7,-316.5,459.8,-319.7,456.9]],[2,5.5,51.5,[-393.3,408.8,-393.8,454.6,-365.6,453.8,-367.0,402.4]],[0,11.0,38.4,[-550.1,438.6,-546.7,450.6,-457.7,425.0,-461.1,413.0]],[1,-10.8,16.6,[-392.4,154.8,-387.0,198.6,-375.1,196.7,-379.5,153.1]],[3,-8.1,27.9,[-383.2,236.9,-417.9,242.5,-451.8,245.2,-450.8,257.9,-381.6,249.2]],[4,10.2,39.7,[-164.6,-149.0,-170.3,-157.8,-181.2,-150.6,-175.5,-141.8]],[5,55.7,85.2,[-141.7,-343.3,-127.9,-337.0,-117.1,-354.0,-127.9,-359.7,-135.0,-355.1]],[1,26.3,55.8,[-481.8,-285.4,-470.5,-279.8,-464.4,-281.7,-469.6,-295.8]],[3,1.0,37.0,[-494.8,190.4,-490.1,227.7,-474.0,225.7,-475.8,211.3,-468.2,210.4,-471.1,187.4]],[4,-5.2,21.8,[-430.9,222.2,-443.2,224.6,-440.9,238.2,-427.5,236.6]],[5,0.4,27.8,[-443.7,153.7,-499.7,161.2,-496.9,183.6,-476.6,181.0,-477.1,177.7,-441.7,172.0]],[0,9.5,36.9,[-496.3,406.5,-514.8,412.3,-512.0,421.1,-493.6,415.1]],[1,9.6,37.0,[-480.4,401.8,-496.3,406.5,-493.6,415.1,-477.8,410.2]],[3,9.0,36.4,[-482.2,394.9,-494.9,398.3,-493.0,405.5,-480.4,401.8]],[4,8.9,36.3,[-520.7,406.5,-519.0,413.6,-493.0,405.5,-494.9,398.3]],[5,-4.5,22.9,[-370.2,393.4,-370.7,378.9,-387.2,380.4,-383.9,394.7]],[0,-0.9,26.5,[-390.2,395.8,-383.9,394.7,-387.2,380.4,-392.2,381.2]],[1,1.3,28.7,[-398.2,382.2,-396.2,396.3,-390.2,395.8,-392.2,381.2]],[3,4.4,31.8,[-411.5,384.3,-409.9,398.4,-396.2,396.3,-398.2,382.2]],[4,8.0,35.4,[-421.3,385.7,-419.8,399.5,-409.9,398.4,-411.5,384.3]],[5,9.9,37.3,[-428.6,400.4,-419.8,399.5,-421.3,385.7,-430.0,387.2]],[0,10.9,38.3,[-438.5,391.9,-437.1,401.7,-428.6,400.4,-429.9,390.7]],[1,10.6,38.0,[-454.4,394.8,-453.0,404.5,-437.1,401.7,-438.5,391.9]],[3,10.2,37.6,[-468.2,398.6,-466.4,406.7,-453.0,404.5,-454.4,394.8]],[4,-5.9,23.6,[-366.6,365.7,-389.8,371.6,-387.2,380.4,-382.7,379.7,-382.8,377.1,-364.2,376.4]],[5,0.3,27.7,[-405.8,375.9,-404.3,383.2,-387.2,380.4,-389.8,371.6]],[0,7.6,35.0,[-434.0,383.3,-433.0,387.2,-404.3,383.2,-405.8,375.9]],[1,9.9,37.3,[-475.1,393.5,-473.6,400.1,-454.4,394.8,-429.9,390.7,-430.0,387.2,-433.0,387.2,-434.0,383.3]],[2,2.8,48.8,[-309.8,482.5,-324.8,502.9,-336.8,491.3,-337.3,464.5,-326.1,454.6,-338.9,442.5,-355.7,456.3,-355.1,497.2,-340.5,513.4,-315.8,512.0,-297.0,492.2]],[4,-9.8,36.2,[-356.6,405.8,-353.9,426.2,-324.1,450.7,-307.2,436.5,-339.6,389.8]],[5,19.6,49.1,[-494.1,504.9,-497.8,514.6,-478.8,521.8,-475.1,512.1]],[1,-5.0,22.0,[-432.9,267.8,-430.6,287.1,-413.7,285.1,-416.1,265.7]],[3,-10.2,19.3,[-361.6,365.2,-359.2,376.6,-343.3,373.2,-345.8,361.8]],[4,0.4,29.9,[-435.2,310.1,-436.9,312.9,-436.2,316.0,-433.2,317.8,-430.0,316.7,-428.2,313.9,-429.2,310.9,-431.9,309.3]],[1,3.5,33.0,[-113.6,-64.6,-111.0,-47.8,-84.3,-52.7,-85.6,-66.6,-90.5,-65.8,-91.8,-67.0,-94.3,-66.8,-95.2,-64.9,-104.0,-64.1,-105.3,-64.8,-107.8,-64.5,-108.7,-62.8]],[3,7.1,43.1,[-81.6,-52.4,-47.1,-55.9,-48.6,-67.5,-70.1,-71.8,-83.6,-70.3]],[4,-0.3,35.7,[-158.2,-39.8,-111.0,-47.8,-113.6,-64.6,-127.1,-63.7,-159.1,-55.9]],[0,11.0,35.1,[-378.5,-194.9,-372.0,-181.7,-366.3,-184.5,-372.8,-197.7]],[1,0.7,28.1,[-261.2,-105.1,-257.1,-105.3,-249.3,-107.7,-249.8,-109.8,-274.4,-112.3,-274.8,-104.3,-261.3,-102.9]],[1,-4.0,34.0,[-253.5,-30.6,-253.5,-25.4,-221.8,-30.5,-222.9,-38.0,-235.8,-34.3]],[4,-7.4,19.6,[-253.5,-30.6,-296.4,-24.5,-296.3,-21.8,-253.5,-25.4]],[0,54.9,81.9,[-58.0,-370.9,-48.0,-367.0,-41.5,-381.2,-51.9,-385.5]],[1,56.2,103.7,[-69.7,-370.1,-60.7,-389.0,-80.7,-397.8,-89.9,-378.6]],[2,55.1,119.3,[-98.6,-368.4,-115.0,-341.9,-97.3,-331.6,-82.8,-358.7]],[4,16.9,46.4,[-189.1,-190.0,-185.0,-182.4,-172.8,-190.1,-176.5,-196.4]],[0,7.4,36.9,[-189.0,-144.2,-190.4,-147.6,-199.1,-143.7,-197.3,-140.2]],[1,28.3,48.8,[125.6,-373.1,119.9,-365.3,127.5,-359.7,133.2,-367.5]],[0,-4.7,23.3,[-451.2,211.1,-449.7,219.7,-431.1,216.3,-432.7,207.7]],[1,27.5,57.0,[-433.7,-309.0,-412.3,-324.1,-418.4,-332.8,-439.8,-317.7]],[1,-10.4,30.4,[-406.2,192.2,-414.0,155.9,-426.9,158.3,-419.0,195.0]],[2,-10.7,56.9,[-404.9,198.7,-402.7,212.3,-402.2,230.8,-385.8,229.2,-388.7,197.5]],[2,47.6,105.6,[4.1,-303.6,1.4,-301.8,-2.4,-287.0,-1.3,-277.3,6.7,-265.4,12.2,-267.6,14.4,-271.7,16.0,-277.5,15.9,-289.0,10.2,-301.9,7.7,-303.6]],[3,26.9,56.4,[-392.4,558.6,-414.5,556.7,-421.9,559.6,-422.8,568.5,-411.7,569.8,-412.4,579.7,-402.2,579.2,-402.1,568.1,-391.1,564.7,-390.4,560.0]],[0,39.0,66.4,[-294.4,-415.6,-281.8,-408.4,-275.5,-418.1,-287.5,-425.3]],[1,37.1,64.5,[-281.8,-408.4,-270.9,-400.3,-264.5,-409.5,-275.5,-418.1]],[0,38.0,65.4,[-250.7,-429.9,-259.3,-437.0,-274.0,-417.2,-264.5,-409.5]],[1,43.2,72.7,[25.0,-325.6,21.5,-320.8,29.5,-315.1,32.9,-320.2,30.2,-322.0,31.5,-323.9,28.8,-325.7,27.5,-323.9]],[4,22.0,42.7,[202.5,-529.0,235.7,-503.7,238.1,-506.9,243.9,-529.3,243.9,-553.1,234.7,-551.2,222.8,-559.5]],[5,11.3,45.4,[-323.3,-174.3,-321.2,-159.9,-304.6,-161.9,-306.5,-176.2]],[0,9.2,45.2,[339.8,-577.5,360.2,-575.3,366.9,-624.3,345.2,-626.2]],[1,-10.9,16.1,[-421.1,64.3,-407.8,69.8,-395.6,55.4,-406.2,47.6]],[3,15.0,44.5,[-499.7,475.1,-488.7,471.8,-489.8,468.1,-500.8,471.4]],[5,-1.0,19.7,[-170.5,-85.2,-170.2,-78.6,-150.0,-80.4,-150.0,-84.8]],[0,19.9,47.3,[-410.5,460.1,-439.1,459.5,-442.0,461.3,-431.9,495.7,-430.0,497.3,-406.6,501.9,-406.8,481.3,-421.6,480.7,-421.5,474.7,-415.8,474.7,-415.5,479.3,-411.8,479.3]],[1,22.2,49.6,[-406.6,501.9,-365.9,510.9,-364.3,509.3,-364.8,484.2,-366.2,482.6,-406.8,483.2]],[3,10.0,37.4,[-466.4,406.7,-468.2,398.6,-473.6,400.1,-471.7,407.6]],[4,61.3,98.8,[-209.3,-425.9,-232.4,-390.1,-219.1,-382.2,-196.6,-416.8]],[5,29.2,66.6,[-232.4,-390.1,-239.6,-378.8,-238.5,-360.8,-233.4,-360.1,-219.1,-382.2]],[0,34.3,65.0,[-303.6,-372.5,-298.3,-367.3,-269.5,-390.8,-272.3,-398.7,-282.0,-389.0,-292.5,-384.5]],[1,14.9,44.4,[6.8,-154.4,16.0,-178.9,1.4,-184.0,-8.4,-158.0,-7.5,-154.9,-4.6,-151.7,-1.4,-150.7]],[3,14.3,50.3,[3.6,-147.2,4.4,-144.7,0.6,-143.6,1.3,-141.5,-5.4,-139.4,0.5,-120.3,43.9,-134.0,34.8,-163.3,26.6,-159.9,22.7,-154.6,22.9,-153.0]],[4,57.5,93.5,[-14.3,-532.0,-9.9,-526.6,-5.6,-524.2,-9.2,-518.7,3.1,-508.6,13.0,-525.4,9.5,-527.5,19.6,-541.9,14.7,-544.9]],[5,57.9,87.4,[-14.3,-532.0,-27.5,-511.7,-18.7,-506.8,-19.9,-505.1,-9.1,-497.3,-0.3,-511.0,-13.1,-522.1,-9.9,-526.6]],[0,58.3,87.8,[-29.6,-512.1,-38.5,-498.3,-37.4,-497.7,-38.3,-491.6,-27.4,-484.3,-18.2,-497.4,-22.2,-501.3,-18.7,-506.8]],[1,11.4,35.5,[-364.2,-179.8,-349.7,-187.7,-363.3,-214.9,-377.8,-207.9]],[3,10.3,31.0,[-428.4,-195.8,-432.3,-197.8,-437.7,-189.8,-435.6,-188.3,-436.2,-187.2,-431.6,-184.2,-430.9,-185.4,-426.0,-183.1,-424.2,-186.9]],[5,-9.8,24.3,[-353.2,344.5,-357.1,334.9,-408.7,345.6,-405.8,358.0,-352.8,347.5]],[0,58.4,85.4,[-158.0,-404.6,-145.1,-394.3,-130.2,-416.7,-143.9,-424.3]],[1,3.8,34.5,[-489.5,67.7,-472.5,85.1,-458.7,71.5,-469.6,60.5,-462.8,53.9,-469.0,47.6]],[3,23.3,59.3,[188.4,-504.1,168.2,-475.7,172.2,-472.8,168.0,-467.3,171.4,-465.1,175.7,-470.8,181.8,-466.1,184.4,-469.3,182.3,-470.7,201.1,-495.2]],[4,2.8,32.3,[-519.5,283.6,-501.1,281.8,-499.2,295.4,-494.9,294.7,-497.2,279.1,-500.7,277.0,-519.9,279.4]],[0,36.5,66.0,[-276.9,-404.8,-270.9,-400.3,-264.5,-409.5,-269.5,-413.5]],[3,66.2,102.2,[-91.8,-525.5,-78.3,-516.7,-66.6,-535.6,-94.2,-558.2,-103.3,-543.7,-87.3,-532.5]],[4,-11.0,18.5,[-419.0,195.0,-414.6,214.7,-402.7,212.3,-406.2,192.2]],[5,0.8,30.3,[-457.2,77.0,-472.0,91.9,-466.6,97.3,-451.7,82.5]],[0,-4.2,29.9,[-457.8,175.2,-452.6,202.0,-436.5,198.9,-441.7,172.0]],[1,4.5,34.0,[-505.9,126.5,-496.1,114.2,-500.2,111.0,-510.0,123.3]],[3,-10.7,18.8,[-387.5,210.9,-372.6,209.6,-372.7,205.4,-387.8,207.5]],[4,-10.5,19.0,[-381.3,251.8,-368.7,249.5,-371.5,225.7,-384.6,226.9]],[5,11.1,40.6,[341.4,-380.2,334.4,-385.5,316.8,-362.7,327.2,-361.8]],[0,17.7,47.2,[-495.8,504.6,-506.8,500.3,-502.8,508.0,-497.5,510.2]],[3,18.4,47.9,[34.7,-184.7,31.8,-185.7,25.9,-170.0,29.9,-169.4]],[1,0.6,46.6,[-96.9,-104.2,-153.5,-108.5,-152.8,-104.7,-158.6,-104.7,-158.9,-85.2,-150.0,-84.8,-150.0,-80.4,-96.9,-82.6]],[4,26.0,70.2,[-354.5,-349.4,-344.2,-339.5,-332.3,-352.0,-342.6,-361.8]],[1,20.3,49.8,[-142.8,-220.1,-146.7,-214.3,-137.2,-206.8,-132.7,-213.5,-142.2,-222.4]],[3,31.8,61.3,[56.7,-301.7,53.2,-296.9,61.2,-291.2,64.6,-296.4,61.9,-298.2,63.2,-300.0,60.5,-301.8,59.2,-300.0]],[4,42.4,71.9,[30.7,-267.4,27.2,-262.7,35.1,-257.0,38.6,-262.1,35.9,-263.9,37.2,-265.8,34.5,-267.6,33.2,-265.7]],[0,31.5,61.0,[88.3,-230.9,98.8,-245.0,87.3,-253.2,77.5,-239.2]],[4,8.1,37.6,[415.6,-586.0,424.3,-582.7,430.8,-600.1,422.1,-603.3]],[0,32.1,61.6,[-124.8,-271.9,-127.6,-266.7,-123.8,-265.0,-123.0,-262.7,-118.1,-260.0,-120.6,-259.6,-122.0,-256.7,-119.2,-255.5,-122.1,-249.1,-117.6,-247.0,-115.9,-250.5,-102.1,-244.6,-96.6,-256.8,-95.1,-256.1,-92.6,-261.0,-102.1,-264.6,-103.1,-261.8,-109.1,-263.7,-108.6,-265.1]],[5,58.8,94.8,[-104.4,-455.6,-108.2,-457.7,-126.3,-429.6,-123.4,-427.6,-130.9,-415.6,-128.4,-413.2,-131.3,-409.0,-128.3,-407.0,-115.0,-425.9,-96.9,-454.6,-102.8,-458.2]],[0,12.9,42.4,[-423.6,410.9,-421.9,429.1,-409.3,430.2,-410.1,408.8]],[5,25.4,59.5,[-477.3,-273.1,-488.1,-278.7,-496.9,-271.4,-496.8,-269.5,-480.3,-261.9,-476.1,-260.8,-477.3,-267.4]],[4,11.2,45.2,[-128.4,600.9,-82.6,581.9,-100.2,541.1,-132.0,548.9,-134.4,542.4,-144.5,545.0]],[3,26.5,67.3,[-311.3,-345.2,-272.1,-306.4,-241.7,-321.1,-254.5,-388.2]],[0,58.4,85.8,[-146.2,-423.6,-159.6,-402.0,-159.1,-399.3,-161.1,-400.1,-164.7,-394.3,-167.2,-388.1,-166.8,-373.2,-164.1,-369.5,-160.3,-366.7,-146.6,-389.4,-143.2,-391.7,-128.4,-413.2,-130.9,-415.6,-123.4,-427.6,-126.3,-429.6,-108.2,-457.7,-117.8,-463.3,-132.0,-440.3,-134.7,-439.6,-135.9,-437.5,-135.2,-434.9,-140.7,-425.2]],[3,12.9,46.9,[-193.2,580.7,-184.5,600.4,-148.1,590.6,-151.5,578.0,-149.2,577.2,-152.6,564.5,-154.7,565.1,-158.4,552.2,-183.1,559.1,-182.5,561.9,-188.4,563.3,-187.7,569.2,-194.8,570.9,-194.3,573.0,-196.0,574.0,-196.0,575.7,-194.9,576.9,-179.2,574.6,-176.5,585.8,-180.7,587.1,-183.3,579.2]],[2,-1.5,19.8,[234.5,-107.2,202.2,-97.6,201.3,-100.9,95.2,-72.0,90.6,-66.8,89.8,-62.1,91.1,-58.2,93.3,-55.1,97.3,-52.7,102.4,-52.1,255.7,-96.3,253.5,-103.0,248.7,-101.7,247.9,-104.7,242.7,-103.5,241.7,-105.7,235.4,-104.0]],[3,18.1,45.5,[-408.4,479.4,-365.2,479.2,-365.3,460.2,-408.5,460.4]],[4,-10.8,23.2,[-390.7,124.1,-390.5,130.1,-393.5,130.3,-392.7,139.4,-382.9,139.4,-380.7,138.4,-379.7,135.0,-380.7,123.2]],[2,46.1,91.1,[19.8,-339.3,13.4,-327.1,6.8,-322.1,17.6,-312.2,20.8,-316.2,20.3,-317.9,26.9,-327.5,29.0,-327.1,32.1,-330.6,31.3,-333.4]],[2,39.9,85.9,[35.9,-327.4,29.5,-315.1,22.8,-310.1,33.7,-300.3,36.8,-304.2,36.3,-305.9,43.0,-315.6,45.1,-315.2,48.1,-318.7,47.3,-321.4]],[2,34.2,81.2,[51.6,-315.4,45.1,-303.2,38.5,-298.2,49.4,-288.3,52.5,-292.3,52.0,-294.0,58.7,-303.6,60.8,-303.2,63.8,-306.7,63.1,-309.5]],[2,29.7,76.7,[67.6,-303.5,61.2,-291.2,54.5,-286.2,65.4,-276.4,68.5,-280.3,68.0,-282.0,74.7,-291.7,76.8,-291.3,79.9,-294.8,79.1,-297.5]],[2,44.2,112.2,[25.5,-281.2,19.1,-268.9,12.5,-264.0,23.3,-254.1,26.4,-258.1,26.0,-259.7,32.6,-269.4,34.7,-269.0,37.8,-272.5,37.0,-275.2]],[2,41.0,95.0,[41.6,-269.2,35.1,-257.0,28.5,-252.0,39.4,-242.1,42.5,-246.1,42.0,-247.8,48.7,-257.4,50.8,-257.0,53.8,-260.5,53.1,-263.3]],[0,14.2,48.2,[7.4,-106.3,7.6,-99.7,27.5,-101.9,26.7,-112.6]],[3,13.2,47.2,[-194.8,570.9,-194.3,573.0,-196.0,574.0,-196.0,575.7,-194.9,576.9,-179.2,574.6,-180.9,567.5]],[4,16.5,44.0,[296.3,-351.5,297.8,-349.4,291.5,-342.5,286.1,-318.0,297.8,-294.0,289.8,-275.0,324.3,-270.7,330.4,-255.5,310.6,-229.5,288.4,-232.2,280.2,-253.5,269.3,-238.7,282.6,-211.2,294.7,-211.9,328.3,-208.4,360.8,-253.6,353.8,-271.8,376.4,-300.0,368.6,-318.2,386.1,-340.5,377.8,-358.2,388.3,-373.0,375.2,-401.5,372.1,-402.5,370.0,-402.8,364.9,-403.4,363.3,-405.9,341.4,-380.2,330.8,-366.5,327.2,-361.8,316.8,-362.7,304.8,-363.8]],[0,28.0,64.0,[152.8,-205.2,153.0,-208.0,152.8,-210.9,152.3,-213.7,151.3,-216.3,150.1,-218.9,148.5,-221.3,146.7,-223.4,144.6,-225.4,142.7,-226.8,152.3,-239.6,145.8,-244.5,147.7,-247.0,136.7,-255.3,133.9,-257.4,136.3,-260.6,123.8,-270.0,121.9,-267.5,119.3,-269.5,121.2,-272.0,121.2,-274.1,100.9,-288.4,98.0,-288.3,96.6,-285.8,94.5,-287.2,93.4,-289.8,91.5,-290.0,89.8,-289.0,89.2,-287.3,89.5,-285.5,87.2,-282.0,70.1,-259.3,48.5,-230.7,46.4,-227.8,99.9,-187.5,98.2,-185.2,106.6,-178.9,116.4,-191.9,118.0,-190.7,120.0,-189.5,123.0,-188.0,125.7,-187.1,128.5,-186.6,131.3,-186.4,134.1,-186.6,136.9,-187.1,139.6,-188.0,141.3,-188.8,144.5,-190.8,146.7,-192.7,148.5,-194.9,150.1,-197.2,151.3,-199.8,152.3,-202.4]]];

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
    const osmParks = [[44.7,[2.3,-210.1,34.1,-196.9,49.2,-208.2,48.8,-210.7,23.5,-230.8,18.7,-231.6,13.3,-230.2,2.2,-216.3,1.1,-212.9]],[21.1,[408.8,-564.2,419.4,-571.3,439.8,-624.4,467.0,-663.6,461.5,-677.3,446.2,-677.2,445.7,-679.1,438.8,-679.7,433.6,-684.9,427.6,-687.4,423.5,-678.3,422.0,-681.0,403.6,-688.1,395.2,-682.9,383.1,-556.4,386.6,-550.3,386.6,-546.5,390.5,-544.4,400.4,-567.6]],[51.2,[-0.6,-425.5,47.1,-390.4,110.6,-341.8,116.2,-340.4,138.8,-370.3,144.1,-387.7,141.7,-397.7,134.4,-408.0,83.8,-441.1,55.1,-468.7,44.4,-457.2,21.5,-470.8]],[66.0,[-38.3,-329.6,-19.0,-320.8,7.9,-357.9,12.4,-354.8,15.9,-355.5,17.3,-358.5,16.7,-363.6,-19.2,-388.6,-40.9,-341.6]],[13.1,[-453.9,301.2,-449.9,330.9,-418.2,324.3,-412.3,321.6,-409.4,317.1,-412.1,300.8,-414.3,296.6]],[4.7,[-359.0,11.1,-364.1,-0.9,-364.1,0.9,-368.1,3.9]],[55.7,[53.4,-372.0,48.7,-365.7,50.4,-364.4,44.7,-356.6,56.0,-370.1]],[57.4,[43.6,-367.5,38.8,-361.3,43.5,-357.7,47.9,-363.5,46.1,-364.9,52.3,-373.0,51.0,-374.0,45.2,-366.4]],[47.4,[47.4,-342.5,48.7,-334.7,50.0,-332.8,64.6,-322.2,66.8,-321.6,73.8,-322.5]],[48.3,[62.5,-352.8,57.5,-346.7,62.1,-343.0,67.0,-349.3,65.5,-350.6,71.7,-358.4,70.0,-359.7,63.7,-351.9]],[54.6,[55.3,-394.7,63.7,-387.3,69.8,-376.8,73.7,-377.2,80.4,-375.7,80.1,-379.0,78.4,-382.5,72.1,-389.2,57.8,-396.1]],[53.5,[232.3,-348.8,232.6,-351.0,231.4,-353.1,229.1,-353.9,226.8,-353.1,225.6,-351.2,225.9,-348.9,227.4,-347.3,229.6,-346.9]],[40.1,[-455.2,549.2,-460.5,562.3,-427.2,576.0,-426.2,564.6,-429.6,563.6,-428.5,559.8]],[47.6,[-77.2,-262.6,-84.4,-243.0,-35.9,-223.3,-22.8,-259.8,-32.5,-263.7,-34.7,-258.3,-56.1,-267.0,-60.7,-255.6]],[35.8,[-206.8,-261.4,-192.6,-214.7,-190.0,-213.4,-165.9,-233.9,-153.7,-239.5,-143.7,-242.4,-135.8,-256.9,-186.6,-280.0,-195.7,-270.6]],[42.7,[63.9,-341.9,79.6,-329.7,85.0,-337.3,87.6,-336.2,91.5,-342.7,74.1,-355.5]],[63.4,[36.4,-362.1,42.5,-369.8,44.3,-368.9,48.8,-375.4,15.4,-399.6,4.6,-386.1]],[64.3,[-35.8,-331.0,-28.1,-323.3,-16.2,-318.8,1.2,-313.1,7.4,-304.5,12.3,-304.3,13.9,-305.6,13.7,-308.0,1.8,-316.0,-22.9,-326.3,-27.9,-329.8,-31.4,-334.0,-33.4,-333.7]],[46.5,[6.6,-218.8,7.6,-217.3,9.5,-221.7,13.5,-225.9,17.7,-226.4,22.6,-222.7,30.1,-224.5,22.3,-230.8,19.2,-231.2,12.9,-228.3]],[45.7,[18.9,-218.0,19.6,-220.2,18.9,-222.2,17.2,-223.5,15.1,-223.5,13.2,-222.2,12.6,-219.9,13.6,-217.7,15.7,-216.7]],[44.2,[23.2,-220.1,22.4,-217.1,20.0,-214.6,14.6,-213.8,12.1,-215.3,3.8,-213.0,2.0,-210.7,16.4,-205.6,18.6,-206.1,32.3,-221.2]],[43.8,[25.4,-201.3,33.9,-197.7,48.5,-208.4,48.2,-210.6,46.1,-212.3,44.8,-210.6,41.6,-212.6,43.2,-214.9,39.6,-217.6,38.0,-217.6]],[32.9,[71.7,-151.4,73.4,-146.4,77.1,-148.6,85.1,-159.8,83.7,-160.2,79.5,-158.0,76.6,-158.4,74.0,-162.9,71.5,-163.2,73.8,-152.1]],[30.9,[72.7,-169.0,76.4,-165.5,77.4,-166.6,79.5,-166.8,80.8,-165.5,86.2,-166.7,83.6,-177.6,80.7,-181.9]],[21.5,[506.2,-697.4,476.9,-656.0,479.2,-654.5,473.9,-647.2,471.7,-648.9,457.9,-629.6,443.6,-605.9,447.0,-604.9,444.5,-599.3,440.7,-600.4,425.8,-569.2,424.4,-545.7,430.6,-536.9,454.6,-603.3,477.7,-594.7,540.5,-626.4]],[8.3,[325.9,-274.3,327.3,-276.2,310.8,-278.0,308.3,-284.0,304.7,-284.2,301.6,-279.8,302.0,-277.2]],[38.9,[176.4,-187.1,186.7,-182.1,193.4,-181.9,198.8,-183.0,204.1,-185.8,206.9,-188.5,206.5,-190.1,202.1,-188.1,199.0,-188.5,195.7,-192.9,195.5,-195.7,196.4,-198.1,195.3,-200.1,195.4,-202.2,194.0,-203.2,186.2,-201.4]],[11.8,[378.9,-475.5,386.1,-495.2,381.2,-497.3,382.7,-501.5,378.4,-503.1,375.8,-475.6]]];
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
    const osmTrees = [[1,-131.5,35.6,-225.4,1.08],[1,-127.5,36.8,-231.3,0.93],[1,-138.9,35.1,-227.1,0.88],[0,-272.6,5.1,440.9,0.98],[0,-300.7,4.7,398.9,1.03],[0,-304.4,4.6,388.7,1.03],[0,-287.1,4.9,424.4,1.13],[0,-318.4,4.2,352.6,1.13],[0,-321.7,4.2,342.0,0.98],[0,-326.6,4.2,328.5,1.18],[0,-329.5,4.1,319.3,1.08],[0,-333.8,4.1,304.2,1.08],[0,-336.3,4.1,294.5,0.88],[0,-329.3,4.2,324.9,1.08],[0,-344.0,4.0,265.6,0.93],[1,-402.8,23.8,-142.7,1.13],[1,-377.7,22.9,-130.7,0.93],[1,-367.1,22.5,-131.4,0.93],[1,-331.0,23.2,-146.7,0.98],[1,-335.4,23.1,-143.1,0.88],[1,-338.7,22.6,-137.8,1.13],[1,-330.1,22.4,-138.7,1.08],[1,-296.3,20.8,-129.8,0.88],[1,-287.5,19.6,-124.9,1.18],[1,-277.5,20.1,-126.5,1.18],[1,-260.1,22.1,-130.9,1.18],[1,-249.4,21.2,-125.8,0.88],[1,-240.5,20.3,-123.6,0.98],[1,-223.4,19.0,-121.2,0.93],[1,-272.2,5.0,503.2,0.93],[1,-138.9,2.4,-32.3,0.93],[0,-179.5,2.3,-27.5,1.18],[0,-210.5,2.2,-22.7,1.03],[0,-204.0,2.2,-24.0,1.18],[0,-230.8,2.2,-21.1,1.08],[0,-241.2,2.2,-17.5,1.03],[0,-247.9,2.2,-18.9,0.98],[0,-255.3,2.2,-18.7,1.18],[0,-263.8,2.2,-17.8,1.08],[0,-277.9,2.1,-15.7,1.13],[1,-298.3,2.1,-11.5,1.03],[0,-287.6,2.1,-14.7,1.13],[1,-446.7,35.1,507.4,0.93],[1,-455.8,34.4,505.4,0.88],[1,-465.8,33.5,502.1,0.88],[1,-487.4,30.9,487.9,0.98],[1,-505.7,29.8,486.7,0.98],[1,7.4,68.6,-422.8,1.18],[1,26.3,67.4,-417.5,1.08],[1,88.3,43.2,-361.1,0.88],[1,105.9,41.0,-367.9,0.93],[1,70.0,53.9,-387.2,0.93],[1,82.6,61.1,-437.0,1.08],[1,86.4,57.9,-427.4,1.18],[1,89.1,58.1,-432.2,1.08],[1,95.1,54.7,-425.9,0.93],[1,102.9,51.2,-421.8,1.13],[1,103.9,49.4,-414.9,0.88],[1,111.5,47.3,-415.8,1.08],[1,121.1,43.5,-409.2,0.93],[1,129.7,40.9,-402.9,0.88],[1,139.4,42.5,-387.5,1.13],[1,136.8,42.6,-375.1,0.88],[1,241.6,31.3,-378.2,1.08],[1,226.6,46.7,-375.3,1.03],[1,242.4,28.3,-399.5,1.08],[1,265.0,18.6,-391.6,1.03],[1,256.7,24.7,-389.8,1.18],[1,277.4,27.3,-402.1,0.93],[1,247.8,32.1,-441.2,1.18],[1,243.4,32.7,-447.9,0.88],[1,248.4,33.5,-457.0,0.98],[1,235.0,39.0,-454.1,1.08],[1,212.2,41.3,-443.6,1.08],[1,226.8,39.8,-451.5,0.93],[1,204.3,42.1,-425.7,0.98],[1,199.0,42.2,-421.2,1.08],[1,195.5,42.2,-413.2,0.93],[1,191.9,42.2,-406.5,0.88],[1,206.7,42.2,-411.4,1.03],[1,271.6,29.3,-417.5,1.18],[1,266.6,30.3,-425.3,1.18],[1,261.4,30.1,-418.7,1.08],[1,273.3,28.0,-407.8,1.13],[1,280.0,26.0,-388.2,1.13],[1,280.0,26.4,-393.8,0.93],[1,254.8,24.5,-396.6,1.03],[1,247.4,25.5,-402.1,1.03],[1,229.2,41.5,-404.8,1.18],[1,211.3,39.5,-400.4,1.18],[1,266.5,23.7,-383.8,0.93],[1,247.2,29.4,-386.2,1.18],[1,216.4,43.4,-379.3,1.03],[0,-311.0,4.4,375.4,0.88],[0,-314.1,4.3,364.8,1.03],[0,-345.5,4.0,256.1,1.03],[0,-346.8,3.9,245.3,1.13],[0,-348.6,3.9,236.1,0.93],[0,-351.4,3.8,219.4,0.88],[0,-353.0,3.8,205.4,0.93],[0,-355.8,3.7,194.3,1.03],[0,-357.6,3.7,163.4,1.13],[0,-357.8,3.7,150.0,1.03],[0,-358.4,3.7,138.7,1.18],[0,-358.1,3.7,124.4,1.03],[0,-357.6,3.8,101.1,0.88],[0,-357.1,3.9,89.8,0.98],[0,-355.3,4.0,72.6,0.93],[0,-339.0,4.5,14.6,1.18],[0,-344.8,4.5,23.4,1.18],[0,-349.7,4.4,36.5,0.88],[1,134.9,43.1,-312.3,1.13],[1,135.9,43.1,-304.8,1.03],[1,160.9,39.5,-290.3,1.03],[1,159.2,40.6,-297.3,1.03],[1,148.4,40.5,-307.5,1.18],[1,129.9,43.1,-297.3,1.18],[1,142.7,39.4,-302.4,0.98],[1,152.0,38.9,-293.0,1.08],[1,141.6,43.1,-311.3,1.03],[1,154.4,40.8,-303.4,1.08],[1,145.9,42.5,-285.2,0.98],[1,151.0,42.2,-277.4,0.88],[1,134.4,42.9,-290.9,0.93],[1,139.8,42.7,-286.7,0.93],[1,148.8,39.6,-299.2,1.13],[1,35.7,54.1,-291.4,0.88],[1,31.7,55.6,-285.3,0.98],[1,38.6,53.7,-278.9,0.88],[1,47.5,51.4,-273.4,0.98],[1,45.6,51.0,-284.3,1.08],[1,49.4,50.0,-281.1,0.98],[1,30.5,55.7,-295.6,1.13],[1,19.4,59.2,-304.4,0.98],[1,383.6,11.2,-471.9,1.03],[1,389.5,11.4,-479.9,0.98],[1,384.1,11.4,-480.5,1.13],[1,389.1,11.4,-486.3,0.98],[1,388.8,11.6,-492.8,0.98],[1,395.8,9.1,-489.0,0.88],[1,394.6,9.3,-496.5,0.98],[1,414.8,16.6,-524.9,1.03],[1,410.0,15.4,-523.2,0.93],[1,413.4,15.7,-519.9,1.18],[1,418.1,18.2,-531.4,0.88],[1,323.2,8.2,-303.6,1.08],[1,237.7,16.4,-430.9,1.08],[1,232.7,27.9,-430.3,1.18],[1,233.6,27.2,-426.6,0.93],[1,242.7,16.0,-425.9,1.13],[1,231.7,28.5,-421.4,0.88],[1,211.4,42.1,-416.8,0.93],[1,213.4,42.1,-424.1,1.13],[1,223.6,36.8,-420.8,1.03],[1,219.4,41.5,-434.2,1.13],[1,233.3,40.1,-442.3,1.18],[1,253.4,30.5,-417.9,1.08],[1,-505.1,20.1,82.9,0.93],[1,-500.5,20.0,77.7,1.13]];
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
      // Merge 6 arched fronds per palm into 1 InstancedMesh (6 * palmList.length instances, 1 Draw Call!)
      const frondGeo = new THREE.BoxGeometry(0.55, 0.12, 3.3);
      frondGeo.translate(0, 0, 1.65);
      const frondIM = new THREE.InstancedMesh(frondGeo, new THREE.MeshLambertMaterial({ color: 0x2f853a }), palmList.length * 6);
      let fi = 0;
      palmList.forEach(([, tx, ty, tz, sc], i) => {
        const baseRot = i * 1.15;
        dm.rotation.set(0, baseRot, 0); dm.scale.set(sc, sc, sc);
        dm.position.set(tx, ty + 3.6 * sc, tz); dm.updateMatrix(); mTrunkIM.setMatrixAt(i, dm.matrix);
        for (let k = 0; k < 6; k++) {
          const ang = baseRot + (k / 6) * Math.PI * 2;
          dm.position.set(tx, ty + 7.1 * sc, tz);
          dm.rotation.order = 'YXZ';
          dm.rotation.set(0.32 + (k % 2) * 0.14, ang, 0);
          dm.scale.set(sc, sc, sc);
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
