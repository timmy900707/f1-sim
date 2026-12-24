import * as THREE from 'three';

// Official Las Vegas Strip Circuit centerline (us-2023.geojson, 99 unique points, CCW)
const rawCoords = [
  [-115.161202,36.109904],[-115.160589,36.110461],[-115.160459,36.110578],[-115.160366,36.110705],
  [-115.160335,36.110856],[-115.160414,36.110992],[-115.160543,36.111079],[-115.160775,36.111150],
  [-115.160996,36.111179],[-115.161209,36.111169],[-115.161408,36.111121],[-115.161844,36.110909],
  [-115.162247,36.110586],[-115.162402,36.110503],[-115.162741,36.110442],[-115.162924,36.110445],
  [-115.163255,36.110535],[-115.163438,36.110617],[-115.163608,36.110734],[-115.163890,36.111042],
  [-115.164004,36.111303],[-115.164082,36.119035],[-115.164023,36.119152],[-115.163908,36.119211],
  [-115.161934,36.119181],[-115.161342,36.119184],[-115.161033,36.119242],[-115.160908,36.119329],
  [-115.160559,36.119604],[-115.160402,36.119783],[-115.160282,36.119976],[-115.160195,36.120145],
  [-115.160143,36.120365],[-115.160107,36.120627],[-115.160117,36.120781],[-115.160225,36.120836],
  [-115.160511,36.120862],[-115.160611,36.120913],[-115.160697,36.121020],[-115.160731,36.121187],
  [-115.160715,36.121309],[-115.160438,36.121696],[-115.160390,36.121799],[-115.160274,36.121977],
  [-115.160316,36.122164],[-115.160541,36.122284],[-115.160959,36.122322],[-115.164089,36.122386],
  [-115.165245,36.122522],[-115.165627,36.122671],[-115.166049,36.123022],[-115.166411,36.123607],
  [-115.166965,36.124659],[-115.167321,36.124962],[-115.167690,36.125167],[-115.168065,36.125279],
  [-115.168652,36.125432],[-115.169318,36.125540],[-115.169409,36.125522],[-115.169496,36.125468],
  [-115.169564,36.125284],[-115.169633,36.125158],[-115.170324,36.124067],[-115.170754,36.123418],
  [-115.170978,36.123089],[-115.171208,36.122772],[-115.171605,36.122215],[-115.172013,36.121466],
  [-115.172229,36.120900],[-115.172466,36.120249],[-115.172625,36.119783],[-115.172744,36.119319],
  [-115.172839,36.118849],[-115.172940,36.118160],[-115.172965,36.117758],[-115.172991,36.117279],
  [-115.172980,36.115982],[-115.172974,36.115241],[-115.172971,36.114679],[-115.173104,36.111742],
  [-115.173144,36.110235],[-115.173145,36.109483],[-115.173181,36.108577],[-115.173118,36.108504],
  [-115.173032,36.108480],[-115.172826,36.108483],[-115.172674,36.108436],[-115.172332,36.108159],
  [-115.172033,36.108021],[-115.171635,36.107958],[-115.169902,36.107928],[-115.167635,36.107950],
  [-115.165770,36.107941],[-115.164859,36.107951],[-115.164113,36.108035],[-115.163333,36.108155],
  [-115.163130,36.108230],[-115.162966,36.108313],[-115.162835,36.108413]
];

// Overcut official Las Vegas elevation profile (0m ~ 20m gentle urban undulations)
const elevationProfile = [
  [0.00,  5.5], [0.04,  2.0], [0.08,  3.5], [0.14,  5.0], [0.21,  6.5],
  [0.28,  2.5], [0.34,  0.0], [0.42,  4.0], [0.48, 11.5], [0.53,  7.0],
  [0.58, 10.5], [0.65, 19.0], [0.71, 20.0], [0.76, 14.5], [0.83, 18.0],
  [0.90, 13.5], [0.96, 10.0], [1.00,  5.5]
];

// Street-circuit asphalt escape pockets at heavy braking zones ONLY
// [t0, t1, leftWallM, rightWallM, leftSurf, rightSurf] (1 = dark street asphalt runoff)
const runoffZones = [
  [0.028, 0.052,  8.4, 18.5, 1, 1], // T1 Heineken escape road
  [0.236, 0.258, 17.5,  8.4, 1, 1], // T5 Koval heavy braking zone
  [0.312, 0.334,  8.4, 15.0, 1, 1], // T7/T8 Sphere chicane
  [0.344, 0.364,  8.4, 16.0, 1, 1], // T9 Sphere exit
  [0.500, 0.524,  8.4, 18.0, 1, 1], // T12 onto Las Vegas Blvd (The Strip)
  [0.816, 0.842,  8.4, 20.0, 1, 1]  // T14 end of The Strip heavy braking
];

const trackConfig = {
  id: 'lasvegas',
  name: 'Las Vegas Strip',
  sectors: [0.240, 0.545],
  straightZones: [
    [0.095, 0.232], // Koval Lane straight (T4 -> T5)
    [0.365, 0.495], // Sands Ave (T9 -> T12)
    [0.530, 0.812], // The Strip 1.9km straight (T12 -> T14)
    [0.845, 1.000], // Harmon Ave -> T17 -> Pit Straight
    [0.000, 0.022]  // Pit Straight to T1 braking
  ],
  road: {
    totalWidth: 14.0,
    kerbStart: 5.9,
    roadEdge: 7.0,
    tileLength: 18
  },
  theme: {
    isNight: true,
    isStreet: true,
    exposure: 1.20,
    skyColor: 0x070d1e,
    fogColor: 0x101830,
    fogNear: 460,
    fogFar: 2250,
    skyGradient: [
      [0.00, '#030612'],
      [0.30, '#09122b'],
      [0.46, '#172348'],
      [0.51, '#28245e'],
      [0.56, '#1b2036'],
      [1.00, '#121624']
    ],
    // 2,000-lux F1 stadium night-race illumination (bright crisp asphalt & walls, dark night sky)
    lights: {
      hemiSky: 0xe0f2fe,
      hemiGround: 0x475569,
      hemiInt: 1.80,
      sunColor: 0xf8fafc,
      sunInt: 2.35,
      rimColor: 0xfef3c7,
      rimInt: 0.90
    },
    asphaltColor: '#3f4756',
    kerbA: '#ef4444',
    kerbB: '#f8fafc',
    grassColor: 0x222938,
    forestColor: 0x1a202e,
    ridgeColor: 0x283244,
    runoffGrass: 0x262e3e,
    runoffAsphalt: 0x353d4c,
    runoffStripA: 0xef4444,
    runoffStripB: 0x3b82f6,
    runoffGravel: 0x353d4c,
    treePalette: [0x15803d, 0x16a34a]
  },
  terrain: {
    size: 4600,
    baseRise: 2,
    waveAmp1: 1.5,
    waveAmp2: 0.8,
    waveAmp3: 0.4,
    hasTrees: false
  },
  pitBuilding: { sCenter: 0.4158, side: -1, length: 274, depth: 30.5, height: 19.5, garages: 11, gapFromEdge: 0.7, style: 'vegas' },
  pitLane: {
    side: -1,
    width: 12.5,
    speedLimitKmh: 80,
    boxLat: -3.6,
    fastLineLat: 0.2,
    entryOpenStartT: 0.9665,
    entryOpenEndT: 0.0692,
    exitOpenStartT: 0.0692,
    exitOpenEndT: 0.0692,
    entryMergeT: [0.963, 0.975],
    exitMergeT: [0.060, 0.073],
    keyS: {
      outerWallStart: 0.0251,
      outerWallEnd: 0.9715,
      innerWallStart: 0.100,
      innerWallEnd: 0.892,
      limitStart: 0.175,
      bldgStart: 0.190,
      boxCenter: 0.415,
      bldgEnd: 0.642,
      limitEnd: 0.700
    }
  },
  grid: {
    count: 20,
    startBackM: 14,
    spacingM: 8,
    latOffset: 2.75,
    poleSide: 1
  },
  // Full Official Las Vegas GP Grandstands (matched to official circuit seating map: PG1-5, HG1/HG3, SG1-8, Bellagio)
  grandstands: [
    // Heineken Silver Main Grandstand (Gold/Yellow)
    { name: 'PG1 Main Grandstand',    t: 0.008, side:  1, length: 210, extra: 14, color: 'gold' },
    { name: 'PG2 Turn 2 Stand',       t: 0.060, side:  1, length:  58, extra: 13, color: 'gold' },
    { name: 'PG3 Turn 3 Stand',       t: 0.075, side:  1, length:  36, extra: 13, color: 'gold' },
    { name: 'PG4 Turn 3-4 Stand',     t: 0.088, side:  1, length:  34, extra: 13, color: 'gold' },
    { name: 'PG5 Turn 4 Stand',       t: 0.102, side:  1, length:  36, extra: 13, color: 'gold' },
    // Grandstand West Harmon (Purple, inside/left of Harmon Ave approaching T17)
    { name: 'HG1 West Harmon South',  t: 0.885, side: -1, length:  72, extra: 13, color: 'purple' },
    { name: 'HG3 West Harmon North',  t: 0.938, side: -1, length:  85, extra: 13, color: 'purple' },
    // Grandstand T-Mobile / Sphere Zone (Blue/Cyan)
    { name: 'SG1 Sphere Straight',    t: 0.272, side:  1, length:  92, extra: 13, color: 'blue' },
    { name: 'SG2 Sphere T6 Entry',    t: 0.296, side:  1, length:  48, extra: 13, color: 'blue' },
    { name: 'SG3 Sphere T6 Apex',     t: 0.309, side:  1, length:  42, extra: 13, color: 'blue' },
    { name: 'SG4 Sphere T7',          t: 0.320, side:  1, length:  38, extra: 13, color: 'blue' },
    { name: 'SG5 Sphere T7-T8',       t: 0.336, side:  1, length:  38, extra: 14, color: 'blue' },
    { name: 'SG6 Sphere T8-T9',       t: 0.348, side:  1, length:  38, extra: 14, color: 'blue' },
    { name: 'SG7 Sphere T9 Exit',     t: 0.362, side:  1, length:  42, extra: 13, color: 'blue' },
    { name: 'SG8 Sphere Inner',       t: 0.276, side: -1, length:  56, extra: 13, color: 'blue' },
    // Bellagio Fountain Club
    { name: 'Bellagio Fountain Club', t: 0.755, side:  1, length: 105, extra: 13, color: 'gold' }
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

  // 1. Uniformly resample raw GeoJSON polyline at 3m spacing, then apply periodic Gaussian smoothing (sigma=14m)
  const nRaw = flatPts.length;
  const rawCum = new Float64Array(nRaw + 1);
  for (let i = 0; i < nRaw; i++) {
    const a = flatPts[i], b = flatPts[(i + 1) % nRaw];
    rawCum[i + 1] = rawCum[i] + Math.hypot(b[0] - a[0], b[1] - a[1]);
  }
  const rawLen = rawCum[nRaw];
  const spacing = 3.0;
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

  const sigmaM = 14.0;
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

  // 2. Arc-length LUT (4000 pts) & shift Start/Finish back 116m to match real Pit Building S/F line
  const sCum = new Float64Array(M + 1);
  for (let i = 1; i <= M; i++) {
    sCum[i] = sCum[i - 1] + Math.hypot(sx[i] - sx[i - 1], sz[i] - sz[i - 1]);
  }
  const totalCurveLen = sCum[M];
  const lutSize = 4000;
  const ds = totalCurveLen / lutSize;

  const tempX = new Float64Array(lutSize);
  const tempZ = new Float64Array(lutSize);
  let ptr = 0;
  for (let k = 0; k < lutSize; k++) {
    const targetD = (k / lutSize) * totalCurveLen;
    while (ptr < M - 1 && sCum[ptr + 1] < targetD) ptr++;
    const seg = sCum[ptr + 1] - sCum[ptr] || 1e-6;
    const f = (targetD - sCum[ptr]) / seg;
    tempX[k] = sx[ptr] + (sx[ptr + 1] - sx[ptr]) * f;
    tempZ[k] = sz[ptr] + (sz[ptr + 1] - sz[ptr]) * f;
  }

  const shiftK = Math.round((116.0 / totalCurveLen) * lutSize);
  const lutPos = new Array(lutSize);
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity, minZ = Infinity, maxZ = -Infinity;
  for (let k = 0; k < lutSize; k++) {
    const srcK = (k - shiftK + lutSize) % lutSize;
    const x = tempX[srcK], y = getElevation(k / lutSize), z = tempZ[srcK];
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

  const baseWall = 8.4;
  const rawLeftWall = new Float32Array(lutSize).fill(baseWall);
  const rawRightWall = new Float32Array(lutSize).fill(baseWall);
  const lutLeftSurf = new Uint8Array(lutSize).fill(1);
  const lutRightSurf = new Uint8Array(lutSize).fill(1);

  for (let k = 0; k < lutSize; k++) {
    const t = k / lutSize;
    if (t >= 0.974 || t <= 0.060) {
      rawLeftWall[k] = Math.max(rawLeftWall[k], 13.0);
    }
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
  const smR = 16;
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
    const inSeam = (tk >= 0.962 && tk <= 0.972) || (tk >= 0.065 && tk <= 0.074);
    accumAngle += Math.acos(Math.max(-1, Math.min(1, lutTan[k - 1].dot(lutTan[k]))));
    const distSince = (k - lastIdx) * ds;
    if (inSeam || distSince >= 16 || (accumAngle >= 0.022 && distSince >= 3.0)) {
      adaptiveIndices.push(k); lastIdx = k; accumAngle = 0;
    }
  }
  adaptiveIndices.push(0);

  // Independent DEAD-STRAIGHT LEFT-SIDE Pit Lane LUT
  function buildIndependentPitLut() {
    const tPt = (t, off) => {
      const idx = Math.floor((((t % 1) + 1) % 1) * lutSize) % lutSize;
      const p = lutPos[idx], r = lutRight[idx];
      return new THREE.Vector3(p.x + r.x * off, p.y, p.z + r.z * off);
    };
    const p0 = lutPos[0], tan0 = lutTan[0], r0 = lutRight[0];
    const sfPt = (along, leftD) => {
      const tEst = (((along / totalCurveLen) % 1) + 1) % 1;
      return new THREE.Vector3(
        p0.x + tan0.x * along - r0.x * leftD,
        getElevation(tEst),
        p0.z + tan0.z * along - r0.z * leftD
      );
    };

    const ctrlSpec = [
      [tPt(0.964,  -5.8), 0.15, 1.80],
      [tPt(0.970,  -9.0), 2.80, 2.80],
      [tPt(0.976, -13.2), 3.60, 3.40],
      [sfPt(-118.0, 17.2), 5.60, 4.40],
      [sfPt( -98.0, 17.5), 7.50, 5.00],
      [sfPt( -40.0, 17.5), 7.50, 5.00],
      [sfPt(  35.0, 17.5), 7.50, 5.00],
      [sfPt( 110.0, 17.5), 7.50, 5.00],
      [sfPt( 175.0, 17.5), 7.50, 5.00],
      [tPt(0.032, -18.0), 5.20, 4.60],
      [tPt(0.038, -18.0), 4.50, 4.50],
      [tPt(0.044, -18.0), 4.50, 4.50],
      [tPt(0.050, -17.5), 4.50, 4.50],
      [tPt(0.056, -15.5), 4.20, 4.20],
      [tPt(0.062, -11.5), 3.20, 3.20],
      [tPt(0.067,  -8.2), 2.00, 2.40],
      [tPt(0.072,  -5.8), 0.15, 1.80]
    ];

    const ctrlPos = ctrlSpec.map(c => c[0]);
    const pCurve = new THREE.CatmullRomCurve3(ctrlPos, false, 'centripetal');
    const denseN = 1400;
    const densePts = pCurve.getPoints(denseN);
    const pCum = new Float64Array(denseN + 1);
    for (let i = 1; i <= denseN; i++) pCum[i] = pCum[i - 1] + densePts[i].distanceTo(densePts[i - 1]);
    const pitLen = pCum[denseN];

    const N = 280;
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
    return { limit: arr[idx] - 1.1, surface: surf };
  }

  // =========================================================================
  // Las Vegas Night Landmarks, Official Fan Zones, Neon Skybridges & 2,000-Lux LED Rig
  // =========================================================================
  let sphereMesh = null;
  let fountainStreams = [];

  function createWindowFacadeTexture(baseHex, litHex, accentHex = null) {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 512;
    const ctx = c.getContext('2d');
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 256, 512);
    const cols = 12, rows = 36;
    const cw = 256 / cols, rh = 512 / rows;
    for (let r = 1; r < rows - 1; r++) {
      for (let col = 1; col < cols - 1; col++) {
        const rnd = ((r * 73 + col * 37) % 19) / 19;
        if (rnd > 0.24) {
          ctx.globalAlpha = 0.50 + 0.50 * rnd;
          ctx.fillStyle = (accentHex && r % 7 === 0) ? accentHex : litHex;
          ctx.fillRect(col * cw + 2, r * rh + 2, cw - 4, rh - 5);
        }
      }
    }
    ctx.globalAlpha = 1.0;
    if (accentHex) {
      ctx.fillStyle = accentHex;
      ctx.fillRect(0, 6, 256, 14);
      ctx.fillRect(0, 494, 256, 10);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.RepeatWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function createBannerTexture(text, bgHex, textHex, accentHex) {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = bgHex;
    ctx.fillRect(0, 0, 512, 128);
    ctx.fillStyle = accentHex;
    ctx.fillRect(0, 0, 512, 12);
    ctx.fillRect(0, 116, 512, 12);
    ctx.fillStyle = textHex;
    ctx.font = '900 44px -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 256, 66);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function createSphereTexture() {
    const c = document.createElement('canvas');
    c.width = 1024; c.height = 512;
    const ctx = c.getContext('2d');
    const bg = ctx.createLinearGradient(0, 0, 0, 512);
    bg.addColorStop(0.0, '#0ea5e9');
    bg.addColorStop(0.5, '#0284c7');
    bg.addColorStop(1.0, '#0369a1');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1024, 512);

    const blobs = [
      [180, 180, 95, 65, '#4ade80'], [240, 250, 75, 80, '#22c55e'],
      [480, 175, 115, 70, '#4ade80'], [540, 290, 85, 95, '#eab308'],
      [760, 195, 130, 80, '#22c55e'], [840, 330, 65, 50, '#facc15']
    ];
    blobs.forEach(([x, y, rx, ry, col]) => {
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0.25, 0, Math.PI * 2); ctx.fill();
    });
    ctx.fillStyle = 'rgba(255, 255, 255, 0.40)';
    for (let i = 0; i < 18; i++) {
      const cx = (i * 137) % 1024, cy = 80 + ((i * 89) % 340);
      ctx.beginPath(); ctx.ellipse(cx, cy, 70 + (i % 4) * 28, 12 + (i % 3) * 6, -0.1, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = 'rgba(0, 0, 0, 0.12)';
    for (let y = 0; y < 512; y += 6) ctx.fillRect(0, y, 1024, 2);

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function buildLandmarks(scene) {
    const grp = new THREE.Group();

    // 1. THE SPHERE + T-MOBILE ZONE FESTIVAL STAGE (T6-T9 interior @ +425, -455)
    const sphereBaseY = getElevation(0.32) - 2;
    const sphereGeo = new THREE.SphereGeometry(60, 32, 24);
    const sphereMat = new THREE.MeshBasicMaterial({ map: createSphereTexture() });
    sphereMesh = new THREE.Mesh(sphereGeo, sphereMat);
    sphereMesh.position.set(425, sphereBaseY + 46, -455);
    const sphereBase = new THREE.Mesh(
      new THREE.CylinderGeometry(58, 63, 14, 32),
      new THREE.MeshLambertMaterial({ color: 0x334155 })
    );
    sphereBase.position.set(425, sphereBaseY + 5, -455);
    const sphereHalo = new THREE.Mesh(
      new THREE.RingGeometry(63, 76, 36),
      new THREE.MeshBasicMaterial({ color: 0xe879f9, transparent: true, opacity: 0.48, side: THREE.DoubleSide })
    );
    sphereHalo.rotation.x = -Math.PI / 2;
    sphereHalo.position.set(425, sphereBaseY + 0.4, -455);
    grp.add(sphereMesh, sphereBase, sphereHalo);

    // T-Mobile Zone Magenta Fan Plaza & Live Music Stage (in front of Sphere @ +480, -375)
    const tmPlaza = new THREE.Mesh(
      new THREE.CircleGeometry(46, 24),
      new THREE.MeshBasicMaterial({ color: 0x701a75, transparent: true, opacity: 0.65 })
    );
    tmPlaza.rotation.x = -Math.PI / 2;
    tmPlaza.position.set(478, sphereBaseY + 0.5, -365);
    const tmStage = new THREE.Mesh(
      new THREE.BoxGeometry(28, 12, 10),
      new THREE.MeshBasicMaterial({ map: createBannerTexture('T-MOBILE ZONE', '#86198f', '#ffffff', '#f472b6') })
    );
    tmStage.position.set(480, sphereBaseY + 6.5, -375);
    tmStage.rotation.y = -0.65;
    grp.add(tmPlaza, tmStage);

    // 2. OFFICIAL FAN ZONES (Flamingo GA along Koval Straight + Caesars Palace Experience along The Strip)
    // Flamingo General Admission Zone (west/left of Koval Straight @ +140, +170)
    const flamY = getElevation(0.175) - 1.5;
    const flamPad = new THREE.Mesh(
      new THREE.PlaneGeometry(78, 210),
      new THREE.MeshBasicMaterial({ color: 0x166534, transparent: true, opacity: 0.72 })
    );
    flamPad.rotation.x = -Math.PI / 2;
    flamPad.position.set(145, flamY, 175);
    const flamScreen = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 11, 28),
      new THREE.MeshBasicMaterial({ map: createBannerTexture('FLAMINGO FAN ZONE', '#be185d', '#ffffff', '#4ade80') })
    );
    flamScreen.position.set(182, flamY + 8.5, 175);
    const tentMat = new THREE.MeshBasicMaterial({ color: 0xf472b6 });
    const tentBase = new THREE.MeshLambertMaterial({ color: 0xf8fafc });
    for (let zOff = -70; zOff <= 70; zOff += 35) {
      const tent = new THREE.Mesh(new THREE.BoxGeometry(16, 5, 16), tentBase);
      tent.position.set(145, flamY + 2.5, 175 + zOff);
      const roof = new THREE.Mesh(new THREE.ConeGeometry(12, 4, 4), tentMat);
      roof.position.set(145, flamY + 7.0, 175 + zOff); roof.rotation.y = Math.PI / 4;
      grp.add(tent, roof);
    }
    grp.add(flamPad, flamScreen);

    // Caesars Palace Experience Fan Zone (west/right of The Strip @ -640, +110)
    const caesY = getElevation(0.69) - 1.5;
    const caesPad = new THREE.Mesh(
      new THREE.PlaneGeometry(58, 165),
      new THREE.MeshBasicMaterial({ color: 0x15803d, transparent: true, opacity: 0.65 })
    );
    caesPad.rotation.x = -Math.PI / 2;
    caesPad.position.set(-642, caesY, 110);
    const caesScreen = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 11, 30),
      new THREE.MeshBasicMaterial({ map: createBannerTexture('CAESARS EXPERIENCE', '#92400e', '#fef08a', '#facc15') })
    );
    caesScreen.position.set(-615, caesY + 8.5, 110);
    grp.add(caesPad, caesScreen);

    // 3. OVERHEAD NEON SPONSOR SKYBRIDGES / GANTRIES (adds thrilling speed sensation along straights!)
    const bridges = [
      { t: 0.145, text: 'LAS VEGAS GP 2026', bg: '#701a75', fg: '#ffffff', acc: '#f472b6' },
      { t: 0.205, text: 'KOVAL STRAIGHT',    bg: '#0c4a6e', fg: '#e0f2fe', acc: '#38bdf8' },
      { t: 0.425, text: 'SPHERE · SANDS AVE',bg: '#1e1b4b', fg: '#f8fafc', acc: '#a855f7' },
      { t: 0.600, text: 'THE STRIP · F1',    bg: '#7f1d1d', fg: '#ffffff', acc: '#facc15' },
      { t: 0.715, text: 'CAESARS · BELLAGIO',bg: '#78350f', fg: '#fef3c7', acc: '#fbbf24' },
      { t: 0.905, text: 'WELCOME TO FABULOUS LAS VEGAS', bg: '#991b1b', fg: '#fef08a', acc: '#38bdf8' }
    ];
    const brPillarMat = new THREE.MeshLambertMaterial({ color: 0x334155 });
    bridges.forEach((br) => {
      const idx = Math.floor(br.t * lutSize) % lutSize;
      const p = lutPos[idx], tan = lutTan[idx];
      const lOut = lutLeftWall[idx] + 1.6;
      const rOut = lutRightWall[idx] + 1.6;
      const span = lOut + rOut;
      const midX = (rOut - lOut) * 0.5;
      const h = 9.2;

      const bg = new THREE.Group();
      const pGeo = new THREE.BoxGeometry(1.1, h, 1.1);
      const pL = new THREE.Mesh(pGeo, brPillarMat); pL.position.set(lOut, h * 0.5, 0);
      const pR = new THREE.Mesh(pGeo, brPillarMat); pR.position.set(-rOut, h * 0.5, 0);
      const bannerMat = new THREE.MeshBasicMaterial({ map: createBannerTexture(br.text, br.bg, br.fg, br.acc) });
      const beam = new THREE.Mesh(
        new THREE.BoxGeometry(span + 1.8, 2.5, 1.4),
        [brPillarMat, brPillarMat, brPillarMat, brPillarMat, bannerMat, bannerMat]
      );
      beam.position.set(-midX, h - 0.8, 0);
      bg.add(pL, pR, beam);
      bg.position.set(p.x, p.y, p.z);
      bg.rotation.y = Math.atan2(tan.x, tan.z);
      grp.add(bg);
    });

    // 4. ICONIC LAS VEGAS HOTELS, CASINOS & SKYLINE LANDMARKS (all verified clearance > 20m)
    const goldMat    = new THREE.MeshBasicMaterial({ map: createWindowFacadeTexture('#362511', '#fde047', '#f59e0b') });
    const warmMat    = new THREE.MeshBasicMaterial({ map: createWindowFacadeTexture('#29201a', '#fed7aa', '#fb923c') });
    const pinkMat    = new THREE.MeshBasicMaterial({ map: createWindowFacadeTexture('#2e1430', '#f9a8d4', '#ec4899') });
    const cyanMat    = new THREE.MeshBasicMaterial({ map: createWindowFacadeTexture('#131d33', '#93c5fd', '#38bdf8') });
    const copperMat  = new THREE.MeshBasicMaterial({ map: createWindowFacadeTexture('#331912', '#fdba74', '#ea580c') });
    const emeraldMat = new THREE.MeshBasicMaterial({ map: createWindowFacadeTexture('#064e3b', '#6ee7b7', '#10b981') });
    const roofDark   = new THREE.MeshLambertMaterial({ color: 0x1e293b });

    function addTower(x, z, w, h, d, rotY, mat, trimColor = null) {
      const y0 = 6.0;
      const box = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [mat, mat, roofDark, roofDark, mat, mat]);
      box.position.set(x, y0 + h * 0.5, z);
      box.rotation.y = rotY;
      grp.add(box);
      if (trimColor !== null) {
        const cap = new THREE.Mesh(new THREE.BoxGeometry(w + 1.4, 2.6, d + 1.4), new THREE.MeshBasicMaterial({ color: trimColor }));
        cap.position.set(x, y0 + h + 1.3, z);
        cap.rotation.y = rotY;
        grp.add(cap);
      }
    }

    // Palazzo, Venetian & St. Mark's Campanile Bell Tower
    addTower(-240, -760, 56, 145, 36, 0.35, goldMat, 0xfacc15);
    addTower(-420, -490, 68, 125, 42, 0.12, goldMat, 0xfbbf24);
    const campBase = new THREE.Mesh(new THREE.BoxGeometry(12, 82, 12), warmMat);
    campBase.position.set(-456, 47, -455);
    const campSpire = new THREE.Mesh(new THREE.ConeGeometry(9, 24, 4), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
    campSpire.position.set(-456, 100, -455); campSpire.rotation.y = Math.PI / 4;
    grp.add(campBase, campSpire);

    // Wynn & Encore
    addTower(-130, -1060, 74, 155, 30, -0.25, copperMat, 0xf97316);
    addTower( 130,  -830, 68, 145, 30, -0.15, copperMat, 0xf97316);
    // Treasure Island & Mirage
    addTower(-445, -880, 54, 105, 34, 0.25, warmMat, 0xfef08a);
    addTower(-575, -555, 62, 115, 36, 0.08, goldMat, 0xf59e0b);
    // Caesars Palace Towers + Colosseum
    addTower(-685, -150, 76, 130, 34, 0.02, warmMat, 0xfef3c7);
    addTower(-670, -245, 58, 115, 32, 0.02, warmMat, 0xfde68a);
    const colosseum = new THREE.Mesh(
      new THREE.CylinderGeometry(28, 30, 34, 24),
      new THREE.MeshBasicMaterial({ map: createWindowFacadeTexture('#362818', '#fde68a', '#f59e0b') })
    );
    colosseum.position.set(-655, 23, -20);
    grp.add(colosseum);
    // Flamingo Hotel
    addTower(-470, -40, 58, 95, 34, 0.0, pinkMat, 0xf472b6);
    // Bellagio Hotel + Lake & Fountains
    addTower(-795, 390, 44, 135, 110, 0.0, warmMat, 0xfde68a);
    const lake = new THREE.Mesh(
      new THREE.PlaneGeometry(72, 185),
      new THREE.MeshBasicMaterial({ color: 0x0284c7 })
    );
    lake.rotation.x = -Math.PI / 2;
    lake.position.set(-678, 15.2, 375);
    grp.add(lake);
    const jetMat = new THREE.MeshBasicMaterial({ color: 0xf0f9ff, transparent: true, opacity: 0.85 });
    for (let j = -5; j <= 5; j++) {
      const jet = new THREE.Mesh(new THREE.ConeGeometry(3.2, 34, 8), jetMat);
      jet.position.set(-672, 32, 375 + j * 14);
      grp.add(jet);
      fountainStreams.push({ mesh: jet, phase: j * 0.55 });
    }
    // Paris Hotel & Glowing Eiffel Tower
    addTower(-425, 455, 56, 110, 38, 0.0, warmMat, 0xfbbf24);
    const eiffelGrp = new THREE.Group();
    const eiffelMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24, wireframe: true });
    const eiffelGlow = new THREE.MeshBasicMaterial({ color: 0xfef08a });
    const eBase = new THREE.Mesh(new THREE.ConeGeometry(21, 56, 4, 4, true), eiffelMat);
    eBase.position.y = 28; eBase.rotation.y = Math.PI / 4;
    const eTop = new THREE.Mesh(new THREE.ConeGeometry(9.5, 78, 4, 6, true), eiffelMat);
    eTop.position.y = 95; eTop.rotation.y = Math.PI / 4;
    const eDeck = new THREE.Mesh(new THREE.BoxGeometry(16, 2.5, 16), eiffelGlow);
    eDeck.position.y = 56;
    const eBeacon = new THREE.Mesh(new THREE.SphereGeometry(2.6, 8, 8), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    eBeacon.position.y = 135;
    eiffelGrp.add(eBase, eTop, eDeck, eBeacon);
    eiffelGrp.position.set(-492, 15, 410);
    grp.add(eiffelGrp);

    // Aria / Vdara, Planet Hollywood & Cosmopolitan Towers
    addTower(-780, 610, 56, 160, 44, 0.15, cyanMat, 0x38bdf8);
    addTower(-485, 690, 52, 115, 65, 0.0, pinkMat, 0xa855f7);
    addTower(-705, 730, 42, 150, 42, 0.0, cyanMat, 0x38bdf8);
    addTower(-705, 810, 42, 145, 42, 0.0, cyanMat, 0x818cf8);

    // Southern Vegas Icons (visible from The Strip & Harmon Ave!):
    // MGM Grand (iconic bright emerald green tower)
    addTower(-340, 1195, 95, 140, 42, 0.0, emeraldMat, 0x34d399);
    // New York-New York cluster
    addTower(-740, 1180, 45, 145, 42, 0.1, warmMat, 0xfef08a);
    addTower(-690, 1215, 36, 115, 36, -0.1, copperMat, 0xf87171);
    // Luxor Pyramid + iconic vertical Sky Beam shooting into the night sky!
    const luxor = new THREE.Mesh(
      new THREE.ConeGeometry(78, 108, 4),
      new THREE.MeshBasicMaterial({ color: 0x1e293b })
    );
    luxor.position.set(-820, 60, 1480); luxor.rotation.y = Math.PI / 4;
    const luxorEdges = new THREE.Mesh(
      new THREE.ConeGeometry(78.6, 108.5, 4),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true })
    );
    luxorEdges.position.set(-820, 60, 1480); luxorEdges.rotation.y = Math.PI / 4;
    const skyBeam = new THREE.Mesh(
      new THREE.CylinderGeometry(10, 2.2, 950, 12, 1, true),
      new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.32, side: THREE.DoubleSide, depthWrite: false })
    );
    skyBeam.position.set(-820, 580, 1480);
    grp.add(luxor, luxorEdges, skyBeam);

    // 5. HIGH ROLLER FERRIS WHEEL
    const wheelGrp = new THREE.Group();
    const wheelRing = new THREE.Mesh(
      new THREE.TorusGeometry(62, 2.6, 10, 36),
      new THREE.MeshBasicMaterial({ color: 0xd946ef })
    );
    const wheelInner = new THREE.Mesh(
      new THREE.TorusGeometry(55, 1.2, 8, 36),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
    );
    const legGeo = new THREE.CylinderGeometry(1.8, 3.0, 84, 8);
    const legMat = new THREE.MeshLambertMaterial({ color: 0x475569 });
    const legL = new THREE.Mesh(legGeo, legMat); legL.position.set(-22, -36, 0); legL.rotation.z = -0.32;
    const legR = new THREE.Mesh(legGeo, legMat); legR.position.set( 22, -36, 0); legR.rotation.z =  0.32;
    wheelGrp.add(wheelRing, wheelInner, legL, legR);
    wheelGrp.position.set(-375, 88, -110);
    wheelGrp.rotation.y = 0.25;
    grp.add(wheelGrp);

    // 6. HIGH-DENSITY 2,000-LUX FIA NIGHT-RACE LED FLOODLIGHT POLES (every 24m + bright LED glow halos!)
    const poleSpots = [];
    const poleStep = Math.round(24 / ds);
    for (let k = 0; k < lutSize; k += poleStep) {
      const t = k / lutSize;
      const p = lutPos[k], r = lutRight[k], tan = lutTan[k];
      const yaw = Math.atan2(tan.x, tan.z);
      for (const side of [-1, 1]) {
        if (side === -1 && (t >= 0.960 || t <= 0.075)) continue;
        const wD = (side < 0 ? lutLeftWall[k] : lutRightWall[k]) + 1.0;
        poleSpots.push({
          x: p.x + r.x * side * wD,
          y: p.y,
          z: p.z + r.z * side * wD,
          yaw,
          side
        });
      }
    }

    const poleGeo = new THREE.CylinderGeometry(0.16, 0.22, 11.5, 6);
    const poleMat = new THREE.MeshLambertMaterial({ color: 0x475569 });
    const armGeo = new THREE.BoxGeometry(2.8, 0.22, 0.22);
    const ledGeo = new THREE.BoxGeometry(2.8, 0.34, 0.95);
    const ledMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const haloGeo = new THREE.CircleGeometry(2.1, 12);
    haloGeo.rotateX(Math.PI / 2);
    const haloMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthWrite: false });

    const polesIM = new THREE.InstancedMesh(poleGeo, poleMat, poleSpots.length);
    const armsIM  = new THREE.InstancedMesh(armGeo, poleMat, poleSpots.length);
    const ledsIM  = new THREE.InstancedMesh(ledGeo, ledMat, poleSpots.length);
    const halosIM = new THREE.InstancedMesh(haloGeo, haloMat, poleSpots.length);
    const dm = new THREE.Object3D();

    poleSpots.forEach((ps, i) => {
      dm.position.set(ps.x, ps.y + 5.75, ps.z);
      dm.rotation.set(0, ps.yaw, 0);
      dm.scale.set(1, 1, 1);
      dm.updateMatrix();
      polesIM.setMatrixAt(i, dm.matrix);

      const inX = -Math.cos(ps.yaw) * (-ps.side) * 1.2;
      const inZ =  Math.sin(ps.yaw) * (-ps.side) * 1.2;
      dm.position.set(ps.x + inX, ps.y + 11.3, ps.z + inZ);
      dm.updateMatrix();
      armsIM.setMatrixAt(i, dm.matrix);

      dm.position.set(ps.x + inX * 1.5, ps.y + 11.1, ps.z + inZ * 1.5);
      dm.updateMatrix();
      ledsIM.setMatrixAt(i, dm.matrix);

      dm.position.set(ps.x + inX * 1.5, ps.y + 10.85, ps.z + inZ * 1.5);
      dm.updateMatrix();
      halosIM.setMatrixAt(i, dm.matrix);
    });
    grp.add(polesIM, armsIM, ledsIM, halosIM);

    // 7. UPLIGHTED LAS VEGAS PALM TREES along The Strip & Koval/Harmon boulevards (InstancedMesh, zero lag!)
    const palmSpots = [];
    for (let k = 0; k < lutSize; k += Math.round(45 / ds)) {
      const t = k / lutSize;
      // Place palms along Koval (0.12..0.22), The Strip (0.55..0.80), and Harmon (0.86..0.94)
      const onStrip = (t >= 0.55 && t <= 0.80);
      const onKoval = (t >= 0.12 && t <= 0.22);
      const onHarm  = (t >= 0.86 && t <= 0.94);
      if (!onStrip && !onKoval && !onHarm) continue;
      const p = lutPos[k], r = lutRight[k];
      for (const side of [-1, 1]) {
        const wD = (side < 0 ? lutLeftWall[k] : lutRightWall[k]) + 5.0;
        palmSpots.push({ x: p.x + r.x * side * wD, y: p.y, z: p.z + r.z * side * wD });
      }
    }
    const pTrunkIM = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.22, 0.34, 8.5, 5), new THREE.MeshLambertMaterial({ color: 0x785a3a }), palmSpots.length);
    const pCrownIM = new THREE.InstancedMesh(new THREE.ConeGeometry(3.2, 3.2, 6), new THREE.MeshBasicMaterial({ color: 0x22c55e }), palmSpots.length);
    palmSpots.forEach((ps, i) => {
      dm.position.set(ps.x, ps.y + 4.2, ps.z); dm.rotation.set(0, i * 0.7, 0); dm.scale.set(1, 1, 1); dm.updateMatrix();
      pTrunkIM.setMatrixAt(i, dm.matrix);
      dm.position.set(ps.x, ps.y + 9.0, ps.z); dm.updateMatrix();
      pCrownIM.setMatrixAt(i, dm.matrix);
    });
    grp.add(pTrunkIM, pCrownIM);

    // 8. Distant Las Vegas skyline ambient blocks
    const skyBlocks = [
      [-860, -820, 55, 110, 55], [-850, -360, 60, 125, 50], [-880,  110, 55, 115, 55],
      [-860,  580, 60, 130, 55], [ 110, 1180, 70, 115, 55], [ 760,  780, 60,  95, 55],
      [ 810,  150, 65, 105, 55], [ 790, -520, 60, 110, 55], [ 520, -960, 75, 120, 50],
      [-560, -1180, 65, 130, 55]
    ];
    skyBlocks.forEach(([bx, bz, bw, bh, bd], idx) => {
      const mat = idx % 3 === 0 ? cyanMat : (idx % 3 === 1 ? goldMat : pinkMat);
      addTower(bx, bz, bw, bh, bd, (idx * 0.3) % 1.2, mat);
    });

    scene.add(grp);
  }

  function updateLandmarks(elapsed) {
    if (sphereMesh) {
      sphereMesh.rotation.y = elapsed * 0.08;
    }
    for (let i = 0; i < fountainStreams.length; i++) {
      const f = fountainStreams[i];
      const sc = 0.55 + 0.50 * Math.abs(Math.sin(elapsed * 1.6 + f.phase));
      f.mesh.scale.set(1, sc, 1);
      f.mesh.position.y = 15.2 + 17 * sc;
    }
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
    buildLandmarks,
    updateLandmarks
  };
}
