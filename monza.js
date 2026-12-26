import * as THREE from 'three';

// Official Autodromo Nazionale Monza centerline (it-1922.geojson, 124 unique points, clockwise, aligned to 2026 S/F)
const rawCoords = [
  [9.281223,45.618975],[9.281692,45.622832],[9.281905,45.624449],[9.281928,45.624515],
  [9.281994,45.624553],[9.282076,45.624562],[9.282177,45.624553],[9.282272,45.624548],
  [9.28236,45.624553],[9.28242,45.624586],[9.282467,45.624633],[9.282479,45.624675],
  [9.282479,45.624722],[9.282147,45.625604],[9.2821,45.625844],[9.282082,45.626061],
  [9.282106,45.626297],[9.28223,45.627447],[9.282278,45.627635],[9.282337,45.62781],
  [9.282426,45.627998],[9.282544,45.628201],[9.28268,45.628399],[9.282881,45.628621],
  [9.283088,45.628804],[9.283367,45.629012],[9.283669,45.629196],[9.284006,45.629365],
  [9.284367,45.629511],[9.284775,45.629653],[9.285184,45.629752],[9.285634,45.629841],
  [9.286143,45.629903],[9.286664,45.629936],[9.288694,45.630058],[9.29118,45.630162],
  [9.291328,45.630171],[9.291405,45.6302],[9.29147,45.630247],[9.291552,45.63045],
  [9.291588,45.630506],[9.291647,45.630544],[9.291748,45.630567],[9.292085,45.63061],
  [9.292452,45.630666],[9.292973,45.630784],[9.295299,45.631331],[9.2955,45.631364],
  [9.29569,45.631364],[9.295873,45.63134],[9.296003,45.631303],[9.296128,45.631251],
  [9.296246,45.631194],[9.296394,45.631081],[9.296477,45.630992],[9.296536,45.630883],
  [9.296566,45.630761],[9.296666,45.629988],[9.296856,45.628668],[9.29685,45.62855],
  [9.29682,45.628474],[9.296773,45.628408],[9.296696,45.628361],[9.296554,45.628295],
  [9.295033,45.62772],[9.293796,45.627235],[9.293026,45.626938],[9.292653,45.626787],
  [9.292233,45.62658],[9.291931,45.626419],[9.291671,45.626259],[9.290321,45.625448],
  [9.289363,45.62484],[9.287338,45.623596],[9.286119,45.622846],[9.285953,45.622728],
  [9.285888,45.622653],[9.285876,45.622578],[9.285876,45.622488],[9.285918,45.62229],
  [9.28593,45.622182],[9.28593,45.622026],[9.285912,45.621941],[9.285864,45.621833],
  [9.285793,45.621706],[9.285675,45.621578],[9.285515,45.621446],[9.285332,45.621338],
  [9.285184,45.621258],[9.285107,45.621196],[9.285048,45.621112],[9.284994,45.620956],
  [9.28487,45.620244],[9.28474,45.619485],[9.283734,45.612679],[9.283692,45.612434],
  [9.283651,45.61232],[9.283568,45.612203],[9.283455,45.612108],[9.283325,45.612023],
  [9.283142,45.611939],[9.282941,45.611887],[9.28271,45.611858],[9.282514,45.611868],
  [9.282331,45.611896],[9.282118,45.611953],[9.281911,45.612019],[9.281757,45.612094],
  [9.281573,45.612193],[9.281366,45.612349],[9.281224,45.61249],[9.2811,45.612641],
  [9.280993,45.61282],[9.280893,45.613018],[9.280816,45.613221],[9.28078,45.613395],
  [9.280739,45.613659],[9.280733,45.613923],[9.280727,45.614173],[9.280709,45.614668],
  [9.280697,45.615102],[9.280709,45.615573],[9.280786,45.61619],[9.281076,45.618142]
];

// Overcut official Monza elevation profile (0m ~ 20m gentle Royal Park undulations)
const elevationProfile = [
  [0.000,  3.7], [0.060,  3.8], [0.105,  2.2], [0.155, 10.6], [0.220, 11.4],
  [0.290, 11.0], [0.355, 15.0], [0.380, 13.0], [0.415, 20.0], [0.455, 10.5],
  [0.495,  8.6], [0.550, 15.8], [0.615, 12.2], [0.680,  6.5], [0.715,  4.5],
  [0.785,  3.0], [0.835,  3.8], [0.895,  0.2], [0.945,  1.0], [1.000,  3.7]
];

// Real OSM Monza gravel traps & asphalt escape zones
// [t0, t1, leftWallM, rightWallM, leftSurf, rightSurf] (0=grass, 1=asphalt/strip, 2=gravel)
const runoffZones = [
  [0.145, 0.175, 19.0, 18.0, 1, 2], // T1/T2 Prima Variante
  [0.215, 0.315, 22.0, 11.5, 2, 0], // T3 Curva Grande outer gravel
  [0.358, 0.388, 17.5, 16.5, 2, 1], // T4/T5 Variante della Roggia
  [0.418, 0.460, 23.0, 11.5, 2, 0], // T6 Lesmo 1 outer gravel
  [0.478, 0.512, 23.0, 11.5, 2, 0], // T7 Lesmo 2 outer gravel
  [0.668, 0.695, 12.5, 24.0, 0, 2], // T8 Ascari entry outer gravel
  [0.692, 0.722, 20.0, 20.0, 2, 2], // T9/T10 Ascari exit gravel
  [0.878, 0.945, 24.0, 11.5, 2, 0]  // T11 Curva Alboreto (Parabolica) wide gravel
];

const trackConfig = {
  id: 'monza',
  name: 'Autodromo Nazionale Monza',
  // Official Monza S1 / S2 splits (calibrated to 2026 Gasly Q3 Pole 1:21.786)
  sectors: [0.355, 0.665],
  // 2026 FIA Straight Mode 4 official zones
  straightZones: [
    [0.000, 0.135], // Zone 1: Main Straight (to T1 braking)
    [0.200, 0.345], // Zone 2: Curva Grande -> Variante della Roggia
    [0.518, 0.658], // Zone 3: Lesmo 2 -> Serraglio Bridge -> Ascari
    [0.735, 0.865], // Zone 4: Ascari exit -> Back Straight -> Parabolica
    [0.938, 1.000]  // Zone 1: Parabolica exit -> S/F line
  ],
  road: {
    totalWidth: 14.4, // 12.0m asphalt + 2x1.2m Italian flag kerbs
    kerbStart: 6.0,
    roadEdge: 7.2,
    tileLength: 18
  },
  theme: {
    isNight: false,
    isStreet: false,
    exposure: 1.06,
    skyColor: 0x5ca4e6,
    fogColor: 0xc2dcf2,
    fogNear: 380,
    fogFar: 1850,
    asphaltColor: '#3a404a',
    // Iconic 2026 Monza Italian tricolor kerbs (Green / White / Red)
    kerbA: '#16a34a',
    kerbB: '#dc2626',
    grassColor: 0x3b6e2e,
    forestColor: 0x254b1e,
    ridgeColor: 0x457335,
    runoffGrass: 0x3f7332,
    runoffAsphalt: 0x3b424d,
    runoffStripA: 0x16a34a,
    runoffStripB: 0xdc2626,
    runoffGravel: 0xc4bca8,
    treePalette: [0x1f5126, 0x2c6430, 0x18421f, 0x387336]
  },
  terrain: {
    size: 4200,
    baseRise: 4.5,
    waveAmp1: 3.0,
    waveAmp2: 1.4,
    waveAmp3: 0.6,
    hasTrees: false // Built from real OSM Parco di Monza forest polygons in buildLandmarks()
  },
  // Real Palazzina Box (232m, RIGHT side of Pit Lane)
  pitBuilding: { sCenter: 0.475, side: 1, length: 232, depth: 24.0, height: 13.5, garages: 11, gapFromEdge: 0.7 },
  // Dead-straight RIGHT-SIDE Pit Lane (~710m, 80 km/h limit, audited 0.0-0.44m seams)
  pitLane: {
    side: 1,
    width: 12.4,
    speedLimitKmh: 80,
    boxLat: 3.1,
    fastLineLat: -0.4,
    entryOpenStartT: 0.9587,
    entryOpenEndT: 0.0717,
    exitOpenStartT: 0.0717,
    exitOpenEndT: 0.0717,
    entryMergeT: [0.953, 0.966],
    exitMergeT: [0.064, 0.078],
    pitEntrySpawnT: 0.946,
    keyS: {
      outerWallStart: 0.0394,
      outerWallEnd: 0.9570,
      innerWallStart: 0.115,
      innerWallEnd: 0.885,
      limitStart: 0.205,
      bldgStart: 0.312,
      boxCenter: 0.475,
      bldgEnd: 0.638,
      limitEnd: 0.755
    }
  },
  grid: {
    count: 20,
    startBackM: 14,
    spacingM: 8,
    latOffset: 2.8,
    poleSide: -1
  },
  grandstands: [
    { name: 'Tribuna Vedano (24/25)', t: 0.962, side: -1, length: 120, extra: 12, color: 'blue' },
    { name: 'Tribuna Laterale Destra (26-30)', t: 0.008, side: -1, length: 185, extra: 12, color: 'blue' },
    { name: 'Tribuna Centrale (1-4)', t: 0.044, side: -1, length: 75, extra: 13, color: 'blue' },
    { name: 'Tribuna Laterale Sinistra', t: 0.062, side: -1, length: 72, extra: 12, color: 'blue' },
    { name: 'Tribuna Piscina (5/7)', t: 0.082, side: -1, length: 80, extra: 12, color: 'gold' },
    { name: 'Tribuna Alta Velocita 6A', t: 0.112, side: +1, length: 82, extra: 13, color: 'blue' },
    { name: 'Tribuna Alta Velocita 6B', t: 0.130, side: +1, length: 74, extra: 15, color: 'blue' },
    { name: 'Tribuna Prima Variante 8A/8B', t: 0.145, side: -1, length: 85, extra: 14, color: 'gold' },
    { name: 'Tribuna Prima Variante 8Bis', t: 0.180, side: -1, length: 75, extra: 15, color: 'gold' },
    { name: 'Tribuna Seconda Variante (9/10)', t: 0.382, side: +1, length: 46, extra: 14, color: 'blue' },
    { name: 'Tribuna Lesmo 1 (34)', t: 0.440, side: -1, length: 55, extra: 13, color: 'blue' },
    { name: 'Tribuna Serraglio (11)', t: 0.585, side: +1, length: 62, extra: 13, color: 'blue' },
    { name: 'Tribuna Ascari Entry (12/13)', t: 0.664, side: +1, length: 62, extra: 16, color: 'blue' },
    { name: 'Tribuna Ascari Exit (16/17)', t: 0.738, side: +1, length: 72, extra: 13, color: 'blue' },
    { name: 'Tribuna Ascari Outer (17A/B)', t: 0.730, side: -1, length: 70, extra: 13, color: 'blue' },
    { name: 'Tribuna Laterale Parabolica 21E', t: 0.838, side: -1, length: 76, extra: 12, color: 'red' },
    { name: 'Tribuna Laterale Parabolica 21C', t: 0.858, side: -1, length: 76, extra: 12, color: 'red' },
    { name: 'Tribuna Parabolica 22', t: 0.885, side: -1, length: 74, extra: 14, color: 'red' },
    { name: 'Tribuna Parabolica Interna 23', t: 0.935, side: +1, length: 66, extra: 13, color: 'gold' }
  ],
  cornerSpawns: [
    { name: 'T1 Prima Variante (減速彎)',  t: 0.112 },
    { name: 'T4 Variante della Roggia',    t: 0.322 },
    { name: 'T6–T7 Lesmo 1 & 2',           t: 0.405 },
    { name: 'Serraglio 歷史跨橋 → Ascari', t: 0.595 },
    { name: 'T11 Curva Alboreto (尾彎)',   t: 0.835 }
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

  // 1. Uniform 1.5m resampling + periodic Gaussian smoothing (sigma=8.0m) calibrated to 2026 Monza telemetry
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

  const sigmaM = 8.0;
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

  // 2. Arc-length LUT (4000 pts) & shift S/F back 285m to match real Palazzina Box / Timing Line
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

  const shiftK = Math.round((285.0 / totalCurveLen) * lutSize);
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

  const baseWall = 11.2;
  const rawLeftWall = new Float32Array(lutSize).fill(baseWall);
  const rawRightWall = new Float32Array(lutSize).fill(baseWall);
  const lutLeftSurf = new Uint8Array(lutSize);
  const lutRightSurf = new Uint8Array(lutSize);

  for (let k = 0; k < lutSize; k++) {
    const t = k / lutSize;
    const sk = lutSignedKappa[k];
    const extra = Math.min(6.5, Math.abs(sk) * 550);
    if (sk > 0.002) rawLeftWall[k] = Math.max(rawLeftWall[k], baseWall + extra);
    if (sk < -0.002) rawRightWall[k] = Math.max(rawRightWall[k], baseWall + extra);

    for (const [t0, t1, lW, rW, lS, rS] of runoffZones) {
      if (t >= t0 && t <= t1) {
        rawLeftWall[k] = Math.max(rawLeftWall[k], lW);
        rawRightWall[k] = Math.max(rawRightWall[k], rW);
        if (lS > lutLeftSurf[k]) lutLeftSurf[k] = lS;
        if (rS > lutRightSurf[k]) lutRightSurf[k] = rS;
      }
    }
  }

  const lutLeftWall = new Float32Array(lutSize);
  const lutRightWall = new Float32Array(lutSize);
  const smR = 20;
  for (let k = 0; k < lutSize; k++) {
    let sumL = 0, sumR = 0;
    for (let j = -smR; j <= smR; j++) {
      const idx = (k + j + lutSize) % lutSize;
      sumL += rawLeftWall[idx]; sumR += rawRightWall[idx];
    }
    lutLeftWall[k] = sumL / (smR * 2 + 1);
    lutRightWall[k] = sumR / (smR * 2 + 1);
  }

  // Tight chicane inner-wall anti-fold clamping (T1 Prima Variante & T4/5 Roggia)
  for (let k = 0; k < lutSize; k++) {
    const sk = lutSignedKappa[k];
    const absK = Math.abs(sk);
    if (absK > 0.032) {
      const safeInner = Math.max(8.2, 0.72 / absK);
      if (sk > 0) lutRightWall[k] = Math.min(lutRightWall[k], safeInner);
      else lutLeftWall[k] = Math.min(lutLeftWall[k], safeInner);
    }
  }

  // Dense seam sampling around Pit Entry & Exit so guardrails NEVER skip a seam step!
  const adaptiveIndices = [0];
  let lastIdx = 0, accumAngle = 0;
  for (let k = 1; k < lutSize; k++) {
    const tk = k / lutSize;
    const inSeam = (tk >= 0.954 && tk <= 0.964) || (tk >= 0.067 && tk <= 0.077);
    accumAngle += Math.acos(Math.max(-1, Math.min(1, lutTan[k - 1].dot(lutTan[k]))));
    const distSince = (k - lastIdx) * ds;
    if (inSeam || distSince >= 16 || (accumAngle >= 0.022 && distSince >= 3.0)) {
      adaptiveIndices.push(k); lastIdx = k; accumAngle = 0;
    }
  }
  adaptiveIndices.push(0);

  // Dead-straight RIGHT-SIDE Pit Lane LUT aligned with real Monza Palazzina Box
  function buildIndependentPitLut() {
    const tPt = (t, off) => {
      const idx = Math.floor((((t % 1) + 1) % 1) * lutSize) % lutSize;
      const p = lutPos[idx], r = lutRight[idx];
      return new THREE.Vector3(p.x + r.x * off, p.y, p.z + r.z * off);
    };
    const p0 = lutPos[0], tan0 = lutTan[0], r0 = lutRight[0];
    const sfPt = (along, rightD) => {
      const tEst = (((along / totalCurveLen) % 1) + 1) % 1;
      return new THREE.Vector3(
        p0.x + tan0.x * along + r0.x * rightD,
        getElevation(tEst),
        p0.z + tan0.z * along + r0.z * rightD
      );
    };

    const ctrlSpec = [
      [tPt(0.954,  6.2), 1.80, 0.15],
      [tPt(0.960,  9.5), 2.80, 2.80],
      [tPt(0.967, 13.8), 3.60, 3.80],
      [sfPt(-140.0, 17.5), 4.60, 5.40],
      [sfPt(-100.0, 17.8), 5.20, 7.20],
      [sfPt( -20.0, 17.8), 5.20, 7.20],
      [sfPt(  75.0, 17.8), 5.20, 7.20],
      [sfPt( 170.0, 17.8), 5.20, 7.20],
      [sfPt( 250.0, 17.8), 5.20, 7.20],
      [sfPt( 310.0, 17.2), 4.40, 5.20],
      [tPt(0.062, 13.8), 3.60, 3.60],
      [tPt(0.070,  9.5), 2.80, 2.60],
      [tPt(0.077,  6.2), 1.80, 0.15]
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
  // Authentic Monza Landmarks: Historic Banking Overpass, Suspended Podio,
  // Sponsor Footbridges, Paddock Buildings & Real OSM Royal Park Forest
  // =========================================================================
  function createBannerTex(text, bgHex, fgHex, accHex) {
    const c = document.createElement('canvas');
    c.width = 1024; c.height = 160;
    const ctx = c.getContext('2d');
    ctx.fillStyle = bgHex; ctx.fillRect(0, 0, 1024, 160);
    if (accHex) {
      ctx.fillStyle = accHex;
      ctx.fillRect(0, 0, 1024, 14);
      ctx.fillRect(0, 146, 1024, 14);
    }
    ctx.fillStyle = fgHex;
    ctx.font = '900 54px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text, 512, 82, 920);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function createConcreteBankingTex() {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#9ca3af'; ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = 'rgba(55, 65, 81, 0.35)'; ctx.lineWidth = 2;
    for (let y = 0; y <= 256; y += 32) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(256, y); ctx.stroke(); }
    ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.fillRect(0, 0, 12, 256); ctx.fillRect(244, 0, 12, 256);
    for (let i = 0; i < 600; i++) {
      ctx.fillStyle = (i % 2 === 0) ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.08)';
      ctx.fillRect((i * 53) % 256, (i * 97) % 256, 3, 3);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.ClampToEdgeWrapping; tex.wrapT = THREE.RepeatWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function createPaddockFacadeTex(isModern) {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = isModern ? '#e2e8f0' : '#d6cfc2'; ctx.fillRect(0, 0, 256, 256);
    const rows = isModern ? 4 : 3;
    const rh = 256 / rows;
    for (let r = 0; r < rows; r++) {
      ctx.fillStyle = isModern ? '#1e293b' : '#334155';
      ctx.fillRect(8, r * rh + 14, 240, rh * 0.48);
      if (isModern) {
        ctx.fillStyle = '#dc2626'; ctx.fillRect(0, r * rh, 256, 5);
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function buildLandmarks(scene) {
    const grp = new THREE.Group();
    const dm = new THREE.Object3D();

    // 1. HISTORIC HIGH-SPEED BANKING (Sopraelevata Nord & Sud) + SERRAGLIO OVERPASS BRIDGE
    // Solid 3D elevated concrete ribbon (232 dense points, 100% above terrain, smoothly leveled into Serraglio Bridge)
    const bankPts = [[-525.4,11.24,-191.7,0.48],[-521.93,11.78,-204.3,0.48],[-518.47,12.29,-216.9,0.48],[-515.0,12.73,-229.5,0.48],[-511.35,13.12,-239.9,0.48],[-507.7,13.46,-250.3,0.48],[-502.63,13.76,-262.3,0.48],[-497.57,14.04,-274.3,0.48],[-492.5,14.24,-286.3,0.48],[-486.4,14.36,-296.85,0.48],[-480.3,14.41,-307.4,0.48],[-472.85,14.43,-318.45,0.48],[-465.4,14.44,-329.5,0.48],[-458.63,14.45,-338.23,0.48],[-451.87,14.45,-346.97,0.48],[-445.1,14.48,-355.7,0.48],[-434.55,14.57,-366.55,0.48],[-424.0,14.79,-377.4,0.48],[-413.95,15.2,-385.7,0.48],[-403.9,15.77,-394.0,0.48],[-392.85,16.41,-401.8,0.48],[-381.8,16.75,-409.6,0.48],[-369.0,17.04,-417.3,0.48],[-356.2,17.27,-425.0,0.48],[-345.65,17.43,-430.3,0.48],[-335.1,17.55,-435.6,0.48],[-322.23,17.65,-440.73,0.48],[-309.37,17.73,-445.87,0.48],[-296.5,17.78,-451.0,0.48],[-285.85,17.81,-453.95,0.482],[-275.2,17.86,-456.9,0.489],[-261.4,17.91,-459.8,0.5],[-255.8,17.93,-460.8,0.511],[-250.5,17.92,-461.5,0.518],[-245.2,17.75,-462.2,0.52],[-239.0,17.67,-462.7,0.52],[-232.8,17.71,-463.2,0.52],[-228.2,17.84,-463.4,0.52],[-213.9,18.02,-463.7,0.52],[-202.8,18.23,-463.4,0.52],[-187.8,18.43,-462.6,0.52],[-177.2,18.61,-461.5,0.52],[-162.7,18.8,-459.4,0.52],[-148.9,18.98,-456.8,0.52],[-134.0,19.16,-453.5,0.52],[-124.6,19.26,-451.05,0.52],[-115.2,19.34,-448.6,0.52],[-102.2,19.41,-445.0,0.52],[-90.6,19.46,-441.3,0.52],[-79.8,19.49,-437.4,0.52],[-69.2,19.46,-432.9,0.52],[-56.3,19.37,-426.7,0.52],[-43.8,19.23,-420.2,0.52],[-36.15,18.8,-415.85,0.52],[-28.5,18.26,-411.5,0.52],[-17.2,17.98,-404.3,0.505],[-9.4,18.23,-398.5,0.424],[-2.8,19.05,-393.1,0.312],[8.8,20.09,-382.4,0.093],[16.7,20.9,-374.5,0.008],[22.15,21.44,-368.6,0.0],[27.6,21.44,-362.7,0.0],[34.5,21.44,-354.6,0.0],[41.4,21.44,-346.5,0.0],[48.1,21.44,-337.9,0.0],[54.8,20.51,-329.3,0.031],[61.9,19.29,-317.4,0.162],[69.0,17.9,-305.5,0.322],[73.7,16.82,-294.4,0.409],[78.4,16.38,-283.3,0.42],[84.57,16.51,-268.7,0.42],[90.73,16.87,-254.1,0.42],[96.9,16.99,-239.5,0.42],[99.27,17.05,-224.75,0.42],[101.63,17.09,-210.0,0.42],[104.0,17.13,-195.25,0.42],[106.37,17.18,-180.5,0.419],[108.73,17.21,-165.75,0.415],[111.1,17.22,-151.0,0.4],[111.02,17.03,-135.3,0.373],[110.94,16.82,-119.6,0.335],[110.86,16.61,-103.9,0.294],[110.78,16.4,-88.2,0.253],[110.7,16.18,-72.5,0.213],[109.58,15.96,-58.3,0.176],[108.47,15.75,-44.1,0.14],[107.35,15.53,-29.9,0.105],[106.23,15.33,-15.7,0.071],[105.12,15.18,-1.5,0.039],[104.0,15.06,12.7,0.016],[102.17,14.95,27.85,0.004],[100.35,13.69,43.0,0.001],[98.53,12.84,58.15,0.0],[96.7,12.46,73.3,0.0],[94.81,12.32,88.92,0.0],[92.93,12.23,104.53,0.0],[91.04,12.12,120.15,0.0],[89.15,11.97,135.76,0.0],[87.27,11.72,151.38,0.0],[85.38,11.46,167.0,0.0],[83.49,11.19,182.61,0.0],[81.61,10.88,198.23,0.0],[79.72,10.54,213.85,0.0],[77.84,9.6,229.46,0.0],[75.95,8.84,245.08,0.0],[74.06,8.28,260.69,0.0],[72.18,7.83,276.31,0.0],[70.29,7.42,291.93,0.0],[68.4,7.03,307.54,0.0],[66.52,6.69,323.16,0.0],[64.63,6.42,338.78,0.0],[62.74,6.24,354.39,0.0],[60.86,6.12,370.01,0.0],[58.97,6.03,385.62,0.0],[57.08,5.96,401.24,0.0],[55.2,5.89,416.86,0.0],[53.31,5.82,432.47,0.0],[51.42,5.76,448.09,0.0],[49.54,5.69,463.71,0.0],[47.65,5.62,479.32,0.0],[45.76,5.55,494.94,0.0],[43.88,5.51,510.55,0.0],[41.99,5.49,526.17,0.0],[40.11,5.52,541.79,0.0],[38.22,5.59,557.4,0.0],[36.33,5.67,573.02,0.0],[34.45,5.76,588.64,0.0],[32.56,5.86,604.25,0.0],[30.67,5.96,619.87,0.0],[28.79,6.06,635.48,0.0],[26.9,6.18,651.1,0.0],[25.11,6.29,666.22,0.0],[23.32,6.39,681.34,0.0],[21.54,6.49,696.46,0.0],[19.75,6.59,711.58,0.0],[17.96,6.7,726.69,0.0],[16.17,6.82,741.81,0.0],[14.39,6.95,756.93,0.0],[12.6,7.09,772.05,0.0],[10.81,7.24,787.17,0.0],[9.02,7.39,802.29,0.0],[7.24,7.54,817.41,0.0],[5.45,7.67,832.52,0.0],[3.66,7.78,847.64,0.0],[1.88,7.86,862.76,0.0],[0.09,7.92,877.88,0.0],[-1.7,7.94,893.0,0.0],[-3.07,7.96,905.73,0.0],[-4.43,8.0,918.47,0.004],[-5.8,8.14,931.2,0.027],[-8.4,8.41,946.7,0.09],[-9.9,8.81,953.8,0.186],[-11.9,9.29,966.22,0.281],[-13.9,9.57,978.65,0.356],[-15.9,9.7,991.08,0.412],[-17.9,9.69,1003.5,0.452],[-21.58,9.58,1016.87,0.472],[-25.27,9.4,1030.23,0.479],[-28.95,9.19,1043.6,0.48],[-32.63,8.96,1056.97,0.48],[-36.32,8.71,1070.33,0.48],[-40.0,8.48,1083.7,0.48],[-46.86,8.23,1098.14,0.48],[-53.72,7.98,1112.58,0.48],[-60.58,7.71,1127.02,0.48],[-67.44,7.46,1141.46,0.48],[-74.3,7.26,1155.9,0.48],[-82.78,7.11,1167.05,0.48],[-91.27,6.99,1178.2,0.48],[-99.75,6.89,1189.35,0.48],[-108.23,6.82,1200.5,0.48],[-116.72,6.79,1211.65,0.48],[-125.2,6.84,1222.8,0.48],[-137.67,6.94,1230.45,0.48],[-150.13,7.07,1238.1,0.48],[-162.6,7.19,1245.75,0.48],[-175.07,7.31,1253.4,0.48],[-187.53,7.42,1261.05,0.48],[-200.0,7.52,1268.7,0.48],[-214.7,7.6,1273.8,0.48],[-229.4,7.65,1278.9,0.48],[-244.1,7.65,1284.0,0.48],[-258.8,7.62,1289.1,0.48],[-273.5,7.57,1294.2,0.479],[-288.62,7.5,1295.12,0.477],[-303.74,7.41,1296.04,0.474],[-318.86,7.3,1296.96,0.471],[-333.98,7.17,1297.88,0.467],[-349.1,7.04,1298.8,0.46],[-363.3,6.89,1297.83,0.45],[-377.5,6.73,1296.87,0.439],[-391.7,6.58,1295.9,0.428],[-405.27,6.45,1292.55,0.42],[-418.85,6.33,1289.2,0.413],[-432.43,6.21,1285.85,0.407],[-446.0,6.1,1282.5,0.403],[-457.23,6.0,1277.0,0.401],[-468.47,5.91,1271.5,0.4],[-479.7,5.82,1266.0,0.4],[-490.17,5.71,1259.27,0.4],[-500.63,5.6,1252.53,0.4],[-511.1,5.5,1245.8,0.4],[-520.07,5.4,1238.4,0.4],[-529.03,5.3,1231.0,0.4],[-538.0,5.21,1223.6,0.4],[-547.23,5.12,1214.87,0.4],[-556.47,5.05,1206.13,0.4],[-565.7,4.99,1197.4,0.4],[-573.1,4.92,1188.2,0.4],[-580.5,4.83,1179.0,0.4],[-587.9,4.72,1169.8,0.4],[-593.53,4.59,1160.57,0.4],[-599.17,4.44,1151.33,0.4],[-604.8,4.26,1142.1,0.4],[-612.1,4.07,1130.2,0.4],[-619.4,3.86,1118.3,0.4],[-624.0,3.66,1103.47,0.4],[-628.6,3.51,1088.63,0.4],[-633.2,3.45,1073.8,0.4],[-637.05,3.45,1059.2,0.4],[-640.9,3.47,1044.6,0.4],[-643.23,3.51,1033.27,0.4],[-645.57,3.55,1021.93,0.4],[-647.9,3.59,1010.6,0.4],[-648.3,3.62,999.1,0.4],[-648.7,3.66,987.6,0.4],[-649.1,3.69,976.1,0.4],[-649.35,3.72,960.55,0.4],[-649.6,3.75,945.0,0.4],[-649.4,3.77,933.13,0.4],[-649.2,3.78,921.27,0.4],[-649.0,3.8,909.4,0.4]];
    const topPos = [], topUv = [], topIdx = [];
    const wallPos = [], wallIdx = [];
    const botPos = [], botIdx = [];
    const halfBW = 6.6;
    const deckThick = 1.35;
    let bDist = 0;

    // Precompute cross-section corners (L=outer high edge, R=inner low edge)
    const bCols = [];
    for (let i = 0; i < bankPts.length; i++) {
      const [x, y, z, tilt] = bankPts[i];
      const pPrev = bankPts[Math.max(0, i - 1)];
      const pNext = bankPts[Math.min(bankPts.length - 1, i + 1)];
      const tx = pNext[0] - pPrev[0], tz = pNext[2] - pPrev[2];
      const tl = Math.hypot(tx, tz) || 1;
      const rx = -tz / tl, rz = tx / tl;
      if (i > 0) bDist += Math.hypot(x - pPrev[0], z - pPrev[2]);
      const dyBank = Math.sin(tilt) * halfBW;
      const dxBank = Math.cos(tilt) * halfBW;

      const lx = x - rx * dxBank, ly = y + dyBank, lz = z - rz * dxBank;
      const rxP = x + rx * dxBank, ry = y - dyBank, rzP = z + rz * dxBank;
      const base = topPos.length / 3;
      // Top concrete roadway (upward-facing normals!)
      topPos.push(lx, ly, lz, rxP, ry, rzP);
      topUv.push(0, bDist / 16, 1, bDist / 16);
      if (i > 0) topIdx.push(base - 2, base - 1, base, base - 1, base + 1, base);

      // Underside soffit (deckThick below top surface, properly lit downward-facing normals)
      const bBase = botPos.length / 3;
      botPos.push(lx, ly - deckThick, lz, rxP, ry - deckThick, rzP);
      if (i > 0) botIdx.push(bBase - 2, bBase, bBase - 1, bBase - 1, bBase, bBase + 1);

      if (i > 0) {
        const pl = bCols[i - 1];
        // Outer concrete fascia/parapet wall (left side, outward normal)
        const wlBase = wallPos.length / 3;
        wallPos.push(
          pl.lx, pl.ly + 0.55, pl.lz,   lx, ly + 0.55, lz,
          pl.lx, pl.ly - deckThick, pl.lz, lx, ly - deckThick, lz
        );
        wallIdx.push(wlBase, wlBase + 2, wlBase + 1, wlBase + 1, wlBase + 2, wlBase + 3);

        // Inner concrete fascia/parapet wall (right side, outward normal)
        const wrBase = wallPos.length / 3;
        wallPos.push(
          pl.rxP, pl.ry + 0.45, pl.rzP,   rxP, ry + 0.45, rzP,
          pl.rxP, pl.ry - deckThick, pl.rzP, rxP, ry - deckThick, rzP
        );
        wallIdx.push(wrBase, wrBase + 1, wrBase + 2, wrBase + 1, wrBase + 3, wrBase + 2);
      }
      bCols.push({ x, y, z, lx, ly, lz, rxP, ry, rzP, rx, rz, dist: bDist });
    }

    const topGeo = new THREE.BufferGeometry();
    topGeo.setAttribute('position', new THREE.Float32BufferAttribute(topPos, 3));
    topGeo.setAttribute('uv', new THREE.Float32BufferAttribute(topUv, 2));
    topGeo.setIndex(topIdx); topGeo.computeVertexNormals();
    grp.add(new THREE.Mesh(topGeo, new THREE.MeshLambertMaterial({ map: createConcreteBankingTex() })));

    const sideConcMat = new THREE.MeshLambertMaterial({ color: 0x9ca3af, side: THREE.DoubleSide });
    const wallGeo = new THREE.BufferGeometry();
    wallGeo.setAttribute('position', new THREE.Float32BufferAttribute(wallPos, 3));
    wallGeo.setIndex(wallIdx); wallGeo.computeVertexNormals();
    grp.add(new THREE.Mesh(wallGeo, sideConcMat));

    const botGeo = new THREE.BufferGeometry();
    botGeo.setAttribute('position', new THREE.Float32BufferAttribute(botPos, 3));
    botGeo.setIndex(botIdx); botGeo.computeVertexNormals();
    grp.add(new THREE.Mesh(botGeo, new THREE.MeshLambertMaterial({ color: 0x6b7280, side: THREE.DoubleSide })));

    // Concrete viaduct support piers along the elevated banking (clear of F1 track crossing!)
    const pierPts = [];
    let lastPierDist = -999;
    for (let i = 1; i < bCols.length - 1; i++) {
      const c = bCols[i];
      if (c.dist - lastPierDist < 28) continue;
      // Skip directly over the modern Serraglio track (handled by dedicated wide bridge abutments!)
      if (Math.hypot(c.x - 36.91, c.z - -351.77) < 24.0) continue;
      lastPierDist = c.dist;
      pierPts.push([c.lx * 0.72 + c.x * 0.28, c.ly - deckThick, c.lz * 0.72 + c.z * 0.28]);
      pierPts.push([c.rxP * 0.72 + c.x * 0.28, c.ry - deckThick, c.rzP * 0.72 + c.z * 0.28]);
    }
    if (pierPts.length > 0) {
      const pierH = 12.0;
      const pierIM = new THREE.InstancedMesh(
        new THREE.BoxGeometry(1.15, pierH, 1.15),
        new THREE.MeshLambertMaterial({ color: 0x7c8594 }),
        pierPts.length
      );
      pierPts.forEach(([px, pyTop, pz], idx) => {
        dm.rotation.set(0, 0, 0);
        dm.scale.set(1, 1, 1);
        dm.position.set(px, pyTop - pierH * 0.5 + 0.15, pz);
        dm.updateMatrix();
        pierIM.setMatrixAt(idx, dm.matrix);
      });
      grp.add(pierIM);
    }

    // Dedicated Serraglio Historic Overpass Bridge Abutments & Heritage Signboard (exact flush alignment at t=0.617!)
    {
      const kBr = Math.floor(0.617 * lutSize) % lutSize;
      const lOut = lutLeftWall[kBr] + 2.8;
      const rOut = lutRightWall[kBr] + 2.8;
      const span = lOut + rOut + 8.0;
      const hClear = 7.90;
      const brGrp = new THREE.Group();
      const concMat = new THREE.MeshLambertMaterial({ color: 0xb8bec6 });
      const darkConc = new THREE.MeshLambertMaterial({ color: 0x64748b });
      const signMat = new THREE.MeshBasicMaterial({ map: createBannerTex('AUTODROMO NAZIONALE MONZA · 1922', '#065f46', '#facc15', '#dc2626') });
      // Structural concrete girder flush with the flat banking span (halfBW=6.6 -> depth=13.2m)
      const deck = new THREE.Mesh(new THREE.BoxGeometry(span, deckThick - 0.14, halfBW * 2 - 0.12), concMat);
      deck.position.set(0, hClear + deckThick * 0.5, 0);
      // Heritage Monza green/gold/red signboards mounted cleanly in front of deck edges (between & proud of piers!)
      const signW = lOut + rOut - 0.6;
      const fasciaF = new THREE.Mesh(new THREE.BoxGeometry(signW, 1.85, 0.28), [concMat, concMat, concMat, concMat, signMat, signMat]);
      fasciaF.position.set(0, hClear + 0.98, -(halfBW + 0.24));
      const fasciaB = new THREE.Mesh(new THREE.BoxGeometry(signW, 1.85, 0.28), [concMat, concMat, concMat, concMat, signMat, signMat]);
      fasciaB.position.set(0, hClear + 0.98,  (halfBW + 0.24));
      // Heavy concrete bridge abutments tucked cleanly behind the guardrails
      const pierL = new THREE.Mesh(new THREE.BoxGeometry(3.0, hClear + 0.2, halfBW * 2 - 0.8), darkConc);
      pierL.position.set( lOut + 1.8, hClear * 0.5, 0);
      const pierR = new THREE.Mesh(new THREE.BoxGeometry(3.0, hClear + 0.2, halfBW * 2 - 0.8), darkConc);
      pierR.position.set(-rOut - 1.8, hClear * 0.5, 0);
      brGrp.add(deck, fasciaF, fasciaB, pierL, pierR);
      brGrp.position.set(36.91, 12.19, -351.77);
      brGrp.rotation.y = -0.86523;
      grp.add(brGrp);
    }

    // 2. ICONIC SUSPENDED CIRCULAR PODIUM (Podio overhanging main straight beside Palazzina Box, 7.0m headroom!)
    {
      const kPd = Math.floor(0.001 * lutSize) % lutSize;
      const pPd = lutPos[kPd], tanPd = lutTan[kPd];
      const pdGrp = new THREE.Group();
      const whiteM = new THREE.MeshLambertMaterial({ color: 0xf8fafc });
      const redM = new THREE.MeshLambertMaterial({ color: 0xdc2626 });
      const greenM = new THREE.MeshLambertMaterial({ color: 0x16a34a });
      const steelM = new THREE.MeshLambertMaterial({ color: 0x334155 });
      // Circular cantilevered podium deck at local -X = right side (+9.2m from centerline), y = 7.0m clear
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 5.2, 0.9, 24), whiteM);
      disc.position.set(-9.2, 7.2, 0);
      const rail = new THREE.Mesh(new THREE.TorusGeometry(5.3, 0.22, 8, 24), redM);
      rail.rotation.x = Math.PI / 2; rail.position.set(-9.2, 8.2, 0);
      const ringG = new THREE.Mesh(new THREE.TorusGeometry(5.55, 0.18, 6, 24), greenM);
      ringG.rotation.x = Math.PI / 2; ringG.position.set(-9.2, 6.85, 0);
      const roof = new THREE.Mesh(new THREE.CylinderGeometry(5.8, 5.8, 0.4, 24), whiteM);
      roof.position.set(-9.2, 11.4, 0);
      // Skywalk connecting Podio right back into Palazzina Box (clear above Pit Lane!)
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(16.0, 1.2, 4.2), steelM);
      bridge.position.set(-18.5, 7.2, 0);
      const podSign = new THREE.Mesh(
        new THREE.BoxGeometry(0.3, 1.3, 9.0),
        new THREE.MeshBasicMaterial({ map: createBannerTex('GRAN PREMIO D\'ITALIA · MONZA', '#0f172a', '#ffffff', '#16a34a') })
      );
      podSign.position.set(-3.7, 11.2, 0);
      pdGrp.add(disc, rail, ringG, roof, bridge, podSign);
      pdGrp.position.set(pPd.x, pPd.y, pPd.z);
      pdGrp.rotation.y = Math.atan2(tanPd.x, tanPd.z);
      grp.add(pdGrp);
    }

    // 3. OVERHEAD SPONSOR GANTRIES & BACK-STRAIGHT PEDESTRIAN FOOTBRIDGES (all >= 8.2m clear headroom!)
    const bridges = [
      { t: 0.088, text: 'PIRELLI · GRAN PREMIO D\'ITALIA', bg: '#facc15', fg: '#dc2626', acc: '#111827' },
      { t: 0.275, text: 'ROLEX · MONZA',                  bg: '#065f46', fg: '#facc15', acc: '#047857' },
      { t: 0.764, text: 'ARAMCO · F1 2026',               bg: '#0284c7', fg: '#ffffff', acc: '#22c55e' },
      { t: 0.815, text: 'PIRELLI P ZERO',                 bg: '#b91c1c', fg: '#ffffff', acc: '#facc15' },
      { t: 0.948, text: 'PIT ENTRY ↘ 80 KM/H',            bg: '#0f172a', fg: '#38bdf8', acc: '#16a34a' }
    ];
    const brPillarMat = new THREE.MeshLambertMaterial({ color: 0x334155 });
    bridges.forEach((br) => {
      const idx = Math.floor(br.t * lutSize) % lutSize;
      const p = lutPos[idx], tan = lutTan[idx];
      const lOut = lutLeftWall[idx] + 1.4;
      const rOut = lutRightWall[idx] + 1.4;
      const span = lOut + rOut;
      const midX = (rOut - lOut) * 0.5;
      const h = 8.8;
      const bg = new THREE.Group();
      const pGeo = new THREE.BoxGeometry(1.0, h, 1.0);
      const pL = new THREE.Mesh(pGeo, brPillarMat); pL.position.set( lOut, h * 0.5, 0);
      const pR = new THREE.Mesh(pGeo, brPillarMat); pR.position.set(-rOut, h * 0.5, 0);
      const bMat = new THREE.MeshBasicMaterial({ map: createBannerTex(br.text, br.bg, br.fg, br.acc) });
      const beam = new THREE.Mesh(new THREE.BoxGeometry(span + 1.6, 2.2, 1.3), [brPillarMat, brPillarMat, brPillarMat, brPillarMat, bMat, bMat]);
      beam.position.set(-midX, h - 0.6, 0);
      bg.add(pL, pR, beam);
      bg.position.set(p.x, p.y, p.z);
      bg.rotation.y = Math.atan2(tan.x, tan.z);
      grp.add(bg);
    });

    // 4. PADDOCK 1 & 2 CONCRETE APRONS + REAL OSM AUTODROMO BUILDINGS
    const padApronMat = new THREE.MeshLambertMaterial({ color: 0x4b5563, side: THREE.DoubleSide });
    const paddockPads = [[-534.2,348.9,-536.7,369.4,-542.6,368.7,-546.3,368.2,-546.6,370.1,-572.0,612.6,-546.8,614.0,-545.8,603.0,-547.9,603.0,-547.7,596.2,-557.3,595.0,-556.1,584.5,-489.0,591.5,-463.2,380.0,-506.8,350.5],[-474.4,589.5,-433.1,593.5,-397.0,585.5,-379.8,578.8,-361.4,403.0,-450.4,391.0]];
    paddockPads.forEach((flat) => {
      const nP = flat.length >> 1;
      if (nP < 3) return;
      const sh = new THREE.Shape();
      for (let i = 0; i < nP; i++) {
        if (i === 0) sh.moveTo(flat[i * 2], -flat[i * 2 + 1]);
        else sh.lineTo(flat[i * 2], -flat[i * 2 + 1]);
      }
      sh.closePath();
      const m = new THREE.Mesh(new THREE.ShapeGeometry(sh), padApronMat);
      m.rotation.x = -Math.PI / 2;
      m.position.y = 3.1;
      grp.add(m);
    });

    const bldgMats = [
      new THREE.MeshLambertMaterial({ map: createPaddockFacadeTex(true) }),
      new THREE.MeshLambertMaterial({ map: createPaddockFacadeTex(false) })
    ];
    const roofMat = new THREE.MeshLambertMaterial({ color: 0x94a3b8 });
    const paddockBldgs = [[1,13.3,21.3,[658.5,-1176.4,650.6,-1176.2,650.8,-1165.5,658.7,-1165.6]],[1,11.0,19.0,[718.2,-1107.4,723.2,-1088.4,742.4,-1093.5,737.4,-1112.4]],[1,16.7,24.7,[357.5,-1091.8,359.4,-1079.8,373.2,-1082.0,371.3,-1094.0]],[1,16.7,24.7,[346.2,-1158.3,357.5,-1091.8,364.1,-1093.0,352.8,-1159.4]],[1,17.7,25.7,[365.7,-1139.6,368.9,-1118.7,389.1,-1121.7,386.0,-1142.6]],[1,17.9,25.9,[377.4,-1192.8,358.2,-1189.4,366.9,-1140.4,386.1,-1143.8]],[1,17.2,25.2,[357.3,-1138.0,365.7,-1139.6,361.7,-1160.4,353.3,-1158.7]],[1,18.7,26.7,[420.8,-1150.4,400.8,-1147.0,409.0,-1099.2,429.0,-1102.6]],[1,18.1,26.1,[390.0,-1098.4,392.7,-1084.1,410.0,-1087.3,407.3,-1101.6]],[1,17.5,25.5,[375.6,-1090.2,377.4,-1081.2,392.4,-1084.0,390.7,-1093.1]],[1,17.5,25.5,[346.9,-1187.2,351.8,-1160.2,361.6,-1162.0,356.8,-1189.0]],[1,18.3,26.3,[388.9,-1145.1,396.5,-1102.4,407.1,-1104.3,399.5,-1147.0]],[1,12.2,20.2,[652.9,-1137.2,654.0,-1128.8,664.3,-1130.2,666.4,-1114.1,672.7,-1114.9,669.5,-1139.4]],[1,18.7,26.7,[398.5,-1195.1,404.9,-1160.5,393.2,-1158.3,395.2,-1147.9,420.7,-1152.7,412.3,-1197.6]],[1,13.0,21.0,[169.7,-532.3,167.6,-520.0,177.8,-518.2,179.9,-530.5]],[1,11.4,19.4,[-100.2,-1054.7,-101.4,-996.5,-59.4,-995.6,-58.2,-1053.8]],[1,2.6,10.6,[-520.6,239.2,-521.8,251.6,-457.2,258.0,-456.0,245.6]],[1,2.5,12.7,[-394.4,278.4,-379.4,308.4,-360.5,281.8,-375.2,252.0]],[1,2.1,10.1,[-430.2,327.8,-436.6,379.6,-385.5,385.9,-379.2,334.0]],[1,2.6,10.6,[-531.2,287.9,-459.2,295.3,-458.5,288.5,-530.5,281.0]],[1,2.3,10.3,[-596.0,632.0,-597.0,644.3,-581.2,645.6,-580.2,633.3]],[0,2.4,10.4,[-569.6,620.0,-570.3,635.1,-559.5,635.6,-554.8,635.8,-554.6,631.9,-532.3,633.0,-531.8,621.7]],[1,2.6,10.6,[-532.4,315.9,-532.8,320.9,-512.6,322.5,-512.2,317.5]],[1,2.6,10.6,[-522.8,295.6,-523.3,301.1,-510.2,302.4,-509.7,296.8]],[1,2.6,10.6,[-493.9,315.7,-495.3,330.6,-486.3,331.4,-484.9,316.5]],[1,2.6,10.6,[-509.7,317.3,-510.1,322.5,-500.0,323.3,-499.6,318.1]],[1,2.9,10.9,[-424.9,189.2,-426.2,199.0,-410.1,201.0,-408.9,191.2]],[1,2.6,10.6,[-435.3,249.2,-436.3,258.3,-421.4,260.0,-422.6,270.4,-411.3,271.7,-410.1,261.7,-405.7,262.2,-404.6,252.7]],[1,2.6,10.6,[-536.9,242.4,-538.3,254.6,-530.9,255.4,-529.5,243.3]],[1,9.8,17.8,[-233.8,-992.1,-233.9,-985.8,-227.5,-985.7,-227.5,-983.4,-218.6,-983.4,-218.5,-992.2,-222.2,-992.2,-222.1,-1002.8,-219.1,-1002.7,-218.9,-1021.9,-249.9,-1022.2,-250.1,-1003.1,-243.8,-1003.0,-243.9,-992.2]],[1,10.0,18.0,[-441.9,-910.6,-450.2,-909.8,-449.4,-900.4,-441.1,-901.1]],[1,9.9,17.9,[-448.6,-958.9,-448.8,-952.4,-445.4,-952.3,-441.3,-952.2,-424.3,-951.7,-424.1,-958.2,-440.8,-958.7,-444.0,-958.8]],[1,10.4,18.4,[704.7,-1057.0,705.0,-1050.7,713.6,-1050.7,713.3,-1057.0]],[1,12.9,20.9,[673.0,-1172.6,672.8,-1167.5,679.6,-1167.5,679.6,-1172.6]],[1,2.7,10.7,[-684.5,-134.3,-687.3,-118.7,-675.2,-116.6,-672.5,-132.3]],[1,11.6,19.6,[-65.7,-1092.6,-86.9,-1092.6,-87.2,-1056.8,-71.2,-1057.1,-71.9,-1085.6,-65.3,-1085.3]],[1,2.3,10.3,[-646.4,618.8,-649.7,618.4,-652.9,647.9,-649.6,648.3]]];
    const wBuckets = [{ pos: [], uv: [], idx: [] }, { pos: [], uv: [], idx: [] }];
    const rBucket = { pos: [], idx: [] };
    for (let bi = 0; bi < paddockBldgs.length; bi++) {
      const [sid, yBot, yTop, flat] = paddockBldgs[bi];
      const nP = flat.length >> 1;
      if (nP < 3) continue;
      const wb = wBuckets[sid % 2];
      const contour = new Array(nP);
      for (let i = 0; i < nP; i++) {
        const x0 = flat[i * 2], z0 = flat[i * 2 + 1];
        const j = (i + 1) % nP;
        const x1 = flat[j * 2], z1 = flat[j * 2 + 1];
        contour[i] = new THREE.Vector2(x0, -z0);
        const el = Math.hypot(x1 - x0, z1 - z0);
        if (el < 0.2) continue;
        const b = wb.pos.length / 3;
        wb.pos.push(x0, yBot, z0, x1, yBot, z1, x0, yTop, z0, x1, yTop, z1);
        wb.uv.push(0, 0, el / 14, 0, 0, 1, el / 14, 1);
        wb.idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
      }
      const tris = THREE.ShapeUtils.triangulateShape(contour, []);
      if (tris && tris.length > 0) {
        const rb = rBucket.pos.length / 3;
        for (let i = 0; i < nP; i++) rBucket.pos.push(flat[i * 2], yTop + 0.05, flat[i * 2 + 1]);
        for (let ti = 0; ti < tris.length; ti++) {
          const tri = tris[ti];
          rBucket.idx.push(rb + tri[0], rb + tri[1], rb + tri[2]);
        }
      }
    }
    wBuckets.forEach((wb, si) => {
      if (wb.idx.length === 0) return;
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(wb.pos, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(wb.uv, 2));
      g.setIndex(wb.idx); g.computeVertexNormals();
      grp.add(new THREE.Mesh(g, bldgMats[si]));
    });
    if (rBucket.idx.length > 0) {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(rBucket.pos, 3));
      g.setIndex(rBucket.idx); g.computeVertexNormals();
      grp.add(new THREE.Mesh(g, roofMat));
    }

    // 5. REAL OSM PARCO DI MONZA FOREST (1,749 clearance-audited deciduous/pine trees in 3 InstancedMeshes = 60 FPS!)
    const trees = [[-402.4,3.7,182.7,0.99],[-431.7,3.6,201.4,1.22],[-405.8,3.5,209.5,1.13],[-432.0,3.5,214.6,1.09],[-443.4,3.7,186.1,1.08],[-487.6,3.3,216.6,1.3],[-487.6,3.1,181.4,1.35],[567.0,11.0,-548.5,0.99],[535.2,11.6,-571.5,1.23],[531.8,12.6,-525.6,1.05],[527.3,12.0,-564.0,1.38],[556.1,11.4,-551.5,1.36],[-292.6,10.5,-1054.5,1.22],[-135.6,11.1,-963.6,1.28],[-127.0,11.3,-964.6,1.16],[-110.3,11.5,-964.9,1.31],[-173.4,10.8,-965.1,1.12],[-93.8,11.8,-965.1,1.07],[-119.4,11.4,-965.1,1.04],[-102.4,11.6,-974.5,1.01],[-150.3,11.0,-976.1,1.16],[-65.3,12.3,-985.6,1.12],[-95.8,11.8,-985.7,1.23],[-84.2,12.0,-986.2,0.91],[-108.0,11.5,-986.5,1.12],[-206.2,10.6,-997.4,1.08],[-129.1,11.3,-989.4,1.0],[-109.4,11.6,-1006.4,1.2],[-268.1,10.5,-1054.4,1.12],[-267.5,10.5,-1045.4,1.05],[-292.7,10.5,-1045.9,1.0],[-286.5,10.5,-1045.9,1.34],[-286.5,10.5,-1054.7,1.3],[-276.3,10.5,-1045.5,1.2],[-491.0,10.7,-946.0,1.07],[-507.2,10.7,-962.9,1.37],[-529.4,10.7,-936.1,1.18],[-553.4,10.7,-936.5,1.12],[-558.4,10.7,-968.4,1.35],[-557.2,10.7,-954.9,1.06],[-572.1,10.7,-963.3,1.25],[719.0,10.4,-1019.1,1.06],[752.6,10.9,-1045.4,1.03],[664.9,12.3,-1098.5,1.25],[696.1,12.3,-1115.8,1.01],[728.4,12.3,-1133.7,1.15],[658.5,13.3,-1144.8,1.19],[680.8,13.3,-1150.7,0.99],[648.7,14.4,-1199.2,1.27],[674.9,14.0,-1207.6,1.17],[754.9,11.4,-1074.5,1.21],[727.8,10.7,-1028.3,1.09],[611.8,15.1,-1187.9,1.11],[668.6,14.0,-1204.4,1.15],[719.4,10.9,-1037.7,1.13],[656.4,13.6,-1155.3,1.24],[684.2,14.0,-1211.9,1.19],[-276.3,10.5,-1054.4,1.11],[-406.4,3.2,276.9,0.9],[-436.5,3.2,271.8,1.3],[-436.9,3.1,276.7,1.16],[-428.4,3.2,272.8,1.06],[-423.9,3.2,273.1,1.15],[-417.3,3.2,273.4,0.95],[-413.7,3.2,274.0,1.35],[-416.5,3.2,278.4,1.39],[-421.4,3.2,277.9,0.93],[-426.5,3.1,277.5,1.08],[-819.1,2.9,490.6,1.12],[-825.5,2.9,549.0,1.17],[-819.7,2.8,584.9,1.25],[-822.9,2.6,624.1,0.91],[-830.9,2.5,641.9,1.07],[-832.5,2.2,670.7,1.33],[-830.6,2.2,678.3,1.4],[-823.5,1.7,719.4,1.19],[-830.4,1.7,727.1,1.12],[-821.2,1.4,748.5,1.11],[-826.9,0.9,786.1,0.98],[-817.3,0.8,803.0,1.39],[-818.2,0.4,838.5,1.02],[-818.0,0.3,849.1,1.11],[-831.5,0.2,878.3,0.9],[-815.6,0.2,892.7,1.17],[-818.0,0.2,919.1,1.24],[-824.3,0.2,955.9,1.3],[-818.3,0.2,980.6,1.23],[-792.2,3.0,230.7,1.15],[-792.6,3.0,249.1,1.45],[-792.4,3.0,287.9,1.43],[-800.4,3.0,306.3,1.2],[-805.0,3.0,336.6,0.87],[-806.0,3.0,359.4,1.47],[-805.4,3.0,384.8,1.38],[-795.3,2.9,400.1,1.11],[-810.9,2.9,419.9,1.09],[-809.5,2.9,438.1,1.02],[-801.0,2.9,476.2,1.23],[-800.1,2.9,500.7,1.4],[-802.2,2.9,520.8,1.45],[-809.5,2.9,544.8,1.35],[-802.4,2.9,571.7,1.4],[-795.5,2.8,591.4,1.32],[-796.7,2.7,612.2,0.86],[-791.7,2.5,637.9,1.04],[-806.0,2.4,660.6,1.23],[-800.6,2.2,684.2,0.9],[-791.1,2.0,700.7,1.45],[-810.5,1.6,734.7,1.36],[-797.6,1.2,762.8,0.91],[-793.5,0.9,785.7,1.46],[-790.8,0.7,811.8,1.37],[-791.5,0.5,835.1,1.25],[-800.4,0.3,855.1,1.27],[-798.4,0.3,868.4,0.95],[-802.6,0.2,898.3,1.29],[-790.9,0.2,921.8,1.38],[-803.5,0.2,955.2,0.91],[-798.4,0.2,975.0,1.39],[-808.7,0.1,999.1,1.41],[-797.0,0.1,1015.7,1.4],[-806.4,0.1,1037.9,0.91],[-769.5,1.4,-27.7,0.99],[-775.9,1.8,37.6,1.24],[-779.4,2.1,69.9,1.34],[-770.9,2.3,96.6,1.3],[-773.8,2.5,116.0,1.26],[-767.6,2.6,132.7,1.09],[-785.4,2.9,167.6,0.9],[-768.6,2.9,179.6,1.49],[-784.4,3.0,201.3,1.36],[-779.2,3.0,229.4,0.98],[-783.9,3.0,261.9,1.23],[-771.1,3.0,275.9,1.17],[-768.4,3.0,310.9,1.24],[-773.2,3.0,317.9,1.07],[-775.6,3.0,349.4,1.05],[-772.8,3.0,369.2,1.44],[-782.9,2.9,403.1,1.17],[-772.2,2.9,420.7,1.08],[-774.0,2.9,456.1,1.3],[-786.8,2.9,461.0,0.99],[-779.9,2.9,487.7,1.47],[-781.7,2.9,517.8,0.94],[-780.9,2.9,543.5,1.12],[-785.3,2.9,571.7,1.48],[-782.3,2.9,584.9,1.34],[-777.9,2.8,605.2,0.88],[-767.1,2.5,643.2,1.18],[-783.9,2.3,671.0,1.09],[-780.4,2.0,692.5,1.38],[-786.7,1.8,711.6,1.08],[-767.3,1.6,730.8,1.05],[-773.7,1.1,766.8,1.27],[-775.7,1.1,774.9,1.02],[-770.8,0.8,799.2,1.46],[-767.8,0.5,833.4,1.05],[-768.3,0.3,860.7,1.33],[-784.2,0.2,880.9,1.38],[-782.4,0.2,897.7,1.14],[-767.4,0.1,991.6,1.39],[-786.9,0.1,1027.1,1.05],[-779.4,0.0,1054.4,1.11],[-776.2,-0.0,1073.0,0.86],[-744.3,9.0,-279.4,1.0],[-749.1,2.4,-104.5,1.05],[-757.7,1.6,-73.5,1.42],[-760.3,1.4,-52.4,1.3],[-753.7,1.4,-35.5,1.06],[-748.5,1.5,-10.4,1.29],[-748.9,1.7,24.4,1.29],[-761.5,1.7,32.9,1.23],[-762.6,2.0,61.7,1.05],[-759.5,2.1,77.3,0.86],[-759.7,2.5,119.6,1.06],[-744.0,2.6,126.4,1.24],[-752.3,2.8,161.4,1.4],[-755.2,3.0,186.0,0.99],[-747.1,3.0,207.3,0.9],[-757.1,3.0,223.2,1.33],[-754.9,3.0,255.1,1.25],[-755.5,3.0,288.5,1.34],[-749.9,3.0,295.5,1.09],[-755.4,3.0,330.8,0.9],[-760.3,3.0,356.6,1.1],[-757.0,3.0,366.5,0.9],[-754.6,2.9,397.8,1.48],[-757.6,2.9,558.3,1.04],[-745.1,2.9,586.7,1.06],[-746.2,2.7,619.9,1.06],[-752.9,2.5,639.8,1.32],[-760.4,2.3,667.8,0.91],[-751.1,2.0,695.7,0.96],[-747.3,1.9,708.4,1.0],[-752.6,1.7,728.3,1.14],[-752.1,0.1,1008.4,1.29],[-757.5,0.1,1020.9,0.92],[-755.9,-0.0,1052.9,1.11],[-746.6,-0.0,1066.8,1.25],[-761.6,-0.1,1087.1,1.12],[-724.5,10.2,-463.7,0.89],[-721.6,10.2,-438.8,1.46],[-720.7,9.8,-397.2,1.47],[-723.7,9.8,-375.0,1.26],[-732.2,9.8,-338.9,1.27],[-724.2,9.8,-325.8,0.86],[-730.7,9.4,-293.0,1.44],[-732.8,9.0,-274.2,1.42],[-734.0,8.1,-245.7,1.42],[-726.3,7.6,-233.2,1.27],[-721.1,5.1,-173.0,0.99],[-722.3,2.2,-100.7,0.9],[-729.5,1.9,-90.3,1.04],[-733.4,1.5,-58.0,1.06],[-734.4,1.4,-26.0,0.89],[-729.7,1.5,-6.5,0.97],[-729.8,1.6,11.4,1.41],[-738.1,1.7,29.6,1.16],[-724.7,2.0,70.2,1.18],[-719.4,2.2,90.1,1.47],[-721.7,2.5,118.7,0.87],[-721.2,2.6,137.8,0.94],[-737.4,2.7,150.8,1.17],[-737.7,2.9,180.9,0.96],[-738.2,3.0,198.6,0.91],[-720.8,3.0,233.8,1.27],[-719.1,3.0,255.8,1.46],[-725.8,3.0,277.5,1.3],[-730.3,3.0,296.3,0.89],[-729.7,2.9,576.0,1.39],[-722.4,2.9,581.8,1.14],[-739.1,2.7,621.7,1.02],[-730.4,2.6,633.2,0.91],[-719.6,2.4,664.0,1.15],[-723.3,2.2,686.4,1.4],[-722.6,2.0,700.9,1.17],[-738.4,1.6,732.3,1.09],[-738.0,0.0,1030.1,1.29],[-723.6,-0.0,1050.3,1.05],[-725.5,-0.1,1078.4,1.45],[-697.4,10.6,-750.0,1.32],[-695.7,10.6,-664.7,1.33],[-706.8,10.6,-625.7,0.89],[-700.1,10.5,-600.2,1.31],[-707.7,10.5,-575.9,1.37],[-701.3,10.5,-566.1,1.34],[-696.6,10.4,-534.6,1.1],[-695.1,10.3,-522.4,1.06],[-694.8,10.2,-432.6,1.05],[-710.0,10.1,-422.1,0.99],[-711.2,9.8,-397.4,1.36],[-704.4,9.8,-375.0,1.39],[-706.2,9.8,-352.5,1.26],[-714.0,9.8,-331.1,1.36],[-708.8,9.5,-294.9,1.14],[-694.8,9.3,-281.8,1.49],[-701.0,7.9,-239.3,0.97],[-709.1,7.6,-233.2,1.49],[-709.2,6.4,-206.5,1.2],[-697.1,5.1,-176.5,0.86],[-708.5,4.1,-150.7,1.16],[-710.8,3.3,-132.5,1.13],[-714.9,2.4,-102.9,1.4],[-711.7,1.7,-75.4,1.11],[-709.7,1.5,-55.9,0.97],[-708.9,1.4,-27.0,1.13],[-695.5,1.4,-14.0,1.0],[-704.2,1.6,20.9,1.37],[-710.3,1.7,32.4,1.07],[-706.9,1.9,56.3,0.96],[-714.4,2.6,139.1,0.97],[-706.7,2.8,157.3,0.88],[-696.6,2.9,178.1,1.24],[-709.9,3.0,208.4,1.4],[-711.4,3.0,229.0,1.19],[-701.9,2.9,439.1,1.03],[-694.8,2.9,571.7,1.3],[-698.7,2.9,581.7,1.37],[-698.9,2.8,617.9,1.44],[-713.8,2.6,630.2,1.45],[-706.7,2.3,671.7,1.16],[-706.3,2.1,692.9,1.15],[-711.5,1.9,709.2,0.98],[-696.7,1.5,741.8,0.93],[-702.5,0.2,912.3,1.25],[-710.3,0.2,919.8,1.03],[-705.3,0.2,944.8,0.85],[-699.0,0.1,975.8,1.32],[-707.0,0.1,993.0,1.25],[-706.6,0.0,1018.1,1.4],[-695.3,-0.1,1052.4,1.43],[-703.0,-0.1,1065.5,1.4],[-700.3,-0.1,1087.4,1.49],[-681.2,10.6,-801.9,0.9],[-671.6,10.6,-770.8,1.4],[-681.1,10.6,-755.9,1.32],[-671.0,10.6,-724.2,0.91],[-672.6,10.6,-657.7,1.34],[-682.1,10.6,-643.4,1.24],[-685.4,10.6,-616.8,1.3],[-678.6,10.5,-590.5,0.88],[-674.5,10.4,-557.4,0.93],[-675.2,10.4,-539.7,1.36],[-671.6,10.2,-462.1,1.28],[-671.6,10.2,-449.0,1.25],[-676.7,10.1,-419.7,1.23],[-682.0,9.8,-402.2,1.1],[-691.1,9.8,-365.0,1.43],[-687.5,9.8,-337.4,1.01],[-690.6,9.8,-325.1,1.14],[-674.0,9.5,-295.8,0.9],[-686.8,9.0,-268.8,1.17],[-678.7,8.7,-256.7,1.23],[-684.6,7.9,-234.6,1.09],[-679.0,6.4,-199.8,1.05],[-681.8,5.6,-180.9,1.16],[-675.1,4.1,-150.6,1.14],[-687.5,3.6,-135.0,1.34],[-685.2,2.4,-101.3,0.95],[-688.2,1.7,-74.4,1.28],[-688.1,1.4,-49.1,1.4],[-679.8,1.4,-36.1,0.99],[-684.2,1.5,-5.4,0.98],[-675.8,1.6,24.2,1.32],[-689.5,1.7,33.6,0.93],[-678.1,2.4,114.4,1.21],[-688.9,2.6,138.7,1.45],[-672.7,2.8,168.1,1.42],[-676.7,2.9,176.0,1.5],[-682.2,3.0,346.7,1.32],[-678.1,3.0,371.6,0.99],[-674.1,2.9,401.6,1.49],[-687.2,2.9,432.1,1.47],[-672.4,2.9,445.0,1.36],[-681.2,2.9,477.1,1.02],[-685.9,2.8,619.6,0.95],[-677.3,2.7,628.8,0.87],[-674.1,2.4,667.2,1.04],[-675.8,2.2,682.8,1.21],[-675.3,2.0,704.3,1.09],[-677.1,0.3,855.5,1.41],[-673.9,0.2,870.8,1.23],[-677.2,0.2,901.9,1.03],[-688.1,0.2,931.8,0.86],[-680.4,0.1,960.7,1.32],[-687.7,0.1,981.7,1.28],[-675.2,0.1,993.9,1.46],[-677.3,-0.0,1017.2,1.07],[-687.5,-0.0,1036.6,0.9],[-688.0,-0.1,1078.2,1.25],[-647.5,10.5,-863.5,1.26],[-664.9,10.6,-801.0,0.94],[-660.6,10.6,-782.6,1.33],[-653.9,10.6,-746.5,1.43],[-664.9,10.6,-719.4,1.4],[-660.7,10.6,-657.2,0.91],[-659.2,10.5,-602.8,1.18],[-662.2,10.5,-584.4,0.94],[-654.2,10.4,-554.4,0.88],[-665.4,10.4,-542.4,0.96],[-662.2,10.3,-484.3,1.04],[-658.1,10.2,-460.5,1.44],[-657.7,10.2,-444.5,1.28],[-662.1,10.1,-422.8,0.95],[-661.3,9.8,-392.2,1.26],[-651.9,9.8,-342.7,1.47],[-647.4,9.8,-322.0,1.11],[-650.0,9.7,-307.1,1.33],[-650.0,9.0,-265.4,0.86],[-654.6,8.5,-251.3,0.89],[-650.9,7.6,-227.2,1.22],[-659.7,6.6,-205.5,1.37],[-650.3,5.9,-184.6,1.18],[-664.2,4.6,-161.2,0.93],[-651.0,3.1,-123.6,1.14],[-663.5,2.9,-115.1,0.9],[-648.4,2.1,-84.9,0.93],[-648.2,1.4,-48.7,1.13],[-660.4,1.4,-38.9,1.23],[-662.4,1.4,-14.6,1.45],[-665.9,1.5,8.3,0.9],[-666.4,1.7,30.4,1.45],[-654.6,2.9,179.0,1.33],[-657.9,3.0,199.0,1.12],[-664.7,3.0,228.8,1.01],[-649.4,3.0,297.7,1.12],[-648.8,3.0,323.3,1.26],[-652.4,3.0,352.6,1.49],[-665.8,3.0,366.6,1.49],[-655.6,3.0,396.0,1.46],[-666.5,2.9,444.7,1.39],[-665.6,0.2,919.1,0.89],[-626.3,10.5,-871.5,1.47],[-625.5,10.6,-671.8,1.1],[-630.3,10.5,-565.3,1.25],[-640.7,10.4,-539.6,1.38],[-640.3,10.3,-509.3,1.31],[-628.0,10.3,-498.9,1.39],[-637.8,10.2,-472.1,0.92],[-631.0,10.2,-437.0,1.26],[-637.8,9.8,-322.3,1.28],[-639.7,9.6,-296.9,1.0],[-627.5,9.1,-272.9,1.17],[-632.6,8.7,-252.6,1.41],[-642.7,7.9,-230.1,1.05],[-639.4,6.4,-197.6,0.87],[-630.7,5.3,-172.5,1.03],[-637.5,4.6,-154.3,1.07],[-637.6,3.3,-126.4,1.03],[-628.9,2.7,-108.1,1.4],[-623.8,1.9,-76.5,1.08],[-630.8,1.5,-51.7,1.09],[-632.0,1.4,-41.0,1.17],[-638.5,1.5,6.8,0.91],[-642.7,1.6,30.7,1.48],[-631.1,-0.1,1016.7,0.86],[-606.0,10.5,-887.7,1.17],[-609.2,10.5,-877.9,1.11],[-600.8,10.5,-855.5,1.15],[-599.9,10.5,-821.2,1.25],[-606.9,10.6,-681.6,1.12],[-616.6,10.5,-559.1,1.04],[-614.6,10.4,-528.2,1.08],[-613.9,10.3,-517.9,1.27],[-608.7,10.3,-488.0,1.06],[-603.7,9.8,-335.3,1.36],[-606.2,9.8,-325.8,0.9],[-612.7,9.7,-306.9,1.4],[-603.8,9.1,-269.8,1.22],[-606.4,8.7,-249.7,0.9],[-599.0,8.1,-231.7,0.88],[-608.6,7.1,-209.2,1.1],[-602.2,5.6,-179.1,1.01],[-608.4,4.8,-159.8,1.07],[-619.1,1.7,-64.8,1.24],[-617.4,-0.2,1066.8,1.04],[-601.9,-0.3,1092.2,1.04],[-587.3,10.5,-875.0,1.25],[-590.7,10.5,-851.8,1.07],[-574.9,10.5,-832.1,0.88],[-591.3,10.6,-796.8,0.96],[-583.1,10.6,-773.8,1.03],[-578.3,10.6,-744.2,1.02],[-588.1,10.6,-728.4,1.07],[-577.3,10.6,-695.4,1.16],[-581.1,10.6,-690.5,1.3],[-594.9,10.5,-569.7,1.32],[-586.7,9.8,-325.1,0.99],[-579.0,9.7,-303.6,1.41],[-587.9,8.1,-230.9,1.29],[-582.7,6.4,-194.7,1.25],[-586.8,5.9,-178.9,1.05],[-588.5,0.2,870.3,1.47],[-574.8,-0.0,983.3,1.43],[-595.0,-0.3,1079.6,1.12],[-577.6,-0.4,1095.6,1.1],[-590.7,-0.4,1123.1,0.98],[-576.0,-0.5,1149.4,1.21],[-554.5,10.5,-871.9,1.48],[-557.7,10.5,-839.8,1.19],[-559.5,10.5,-815.4,1.41],[-565.0,10.5,-803.8,1.35],[-560.2,10.6,-786.8,1.49],[-560.6,10.6,-759.1,1.3],[-554.6,10.6,-732.5,1.31],[-565.7,10.6,-699.3,1.16],[-564.9,10.6,-691.3,1.07],[-559.1,10.5,-562.7,1.27],[-561.7,1.2,759.4,1.4],[-551.0,1.0,773.9,1.25],[-562.9,0.5,820.6,1.46],[-563.1,0.3,854.8,1.35],[-559.1,0.2,886.0,0.89],[-570.5,0.2,896.2,1.26],[-562.4,-0.1,1005.5,1.38],[-559.8,-0.4,1100.9,1.44],[-561.7,-0.4,1119.5,1.49],[-552.7,-0.5,1142.6,1.05],[-565.7,-0.5,1163.5,0.89],[-535.7,10.5,-889.1,1.01],[-530.2,10.5,-874.3,1.06],[-531.9,10.5,-842.2,1.24],[-528.2,10.5,-830.5,0.89],[-535.3,10.5,-802.2,0.9],[-530.0,10.6,-769.7,1.17],[-540.6,10.6,-762.2,1.41],[-527.8,10.6,-725.7,1.11],[-543.3,10.6,-707.5,0.95],[-546.5,10.6,-667.1,1.22],[-537.3,10.6,-636.3,1.05],[-542.7,10.6,-609.4,0.88],[-539.7,10.5,-556.3,1.05],[-528.2,1.4,-14.1,0.87],[-526.9,2.0,77.2,0.87],[-546.8,2.3,114.4,1.02],[-537.5,1.6,730.0,1.48],[-533.7,1.1,762.8,1.26],[-543.7,0.9,786.4,0.98],[-544.3,0.7,805.5,1.18],[-536.1,0.4,839.5,1.08],[-532.4,0.3,850.8,1.36],[-534.1,0.2,877.4,1.12],[-527.0,-0.3,999.0,1.41],[-546.7,-0.3,1025.7,1.27],[-536.2,-0.4,1038.1,1.01],[-527.0,-0.5,1128.2,1.23],[-528.6,-0.5,1145.0,1.22],[-539.2,-0.5,1172.2,0.95],[-543.3,-0.5,1193.7,1.33],[-503.5,10.5,-867.1,1.02],[-510.0,10.5,-854.7,1.14],[-511.1,10.5,-827.2,1.17],[-512.5,10.5,-808.9,1.02],[-511.4,10.5,-775.4,1.46],[-522.4,10.6,-744.8,0.94],[-503.0,3.3,-113.5,1.16],[-505.7,1.5,-43.6,1.32],[-521.0,1.4,-8.8,1.09],[-507.9,1.6,43.1,1.44],[-509.3,1.8,65.7,1.09],[-512.5,2.0,79.1,1.36],[-522.3,2.2,102.9,1.12],[-512.0,1.6,729.4,1.49],[-504.3,1.2,757.8,1.03],[-510.6,0.8,790.1,1.27],[-506.0,0.6,813.5,0.95],[-513.3,0.5,825.5,0.89],[-521.1,0.3,864.1,1.4],[-504.7,0.2,871.7,1.02],[-517.7,0.2,901.3,1.39],[-515.6,-0.5,1037.4,1.47],[-514.5,-0.6,1141.2,1.25],[-513.0,-0.6,1162.1,0.93],[-520.3,-0.6,1192.6,1.32],[-520.9,-0.6,1215.9,1.35],[-493.8,10.4,-868.9,1.05],[-488.0,10.5,-841.4,0.98],[-492.8,10.5,-823.7,0.86],[-486.3,10.5,-808.8,1.47],[-490.6,10.6,-629.0,1.04],[-481.5,10.6,-608.5,1.18],[-489.0,10.5,-595.2,1.26],[-491.8,10.5,-559.5,1.35],[-491.4,10.4,-545.2,1.21],[-490.0,10.4,-518.8,1.3],[-481.3,10.2,-484.4,1.37],[-488.1,10.2,-458.5,1.47],[-488.9,10.1,-437.7,0.94],[-497.0,6.9,-198.0,0.97],[-482.9,5.3,-158.3,1.01],[-493.0,3.8,-128.8,1.22],[-484.3,3.3,-113.5,1.26],[-495.1,2.4,-86.6,0.87],[-498.4,1.7,-59.1,1.12],[-494.9,1.4,-23.6,1.44],[-485.7,1.4,-15.7,1.09],[-487.2,1.4,5.1,1.04],[-489.9,1.8,70.3,1.1],[-483.0,2.0,90.6,1.22],[-490.4,2.2,106.8,1.37],[-493.3,2.3,125.0,1.26],[-492.4,3.0,743.9,0.86],[-483.3,3.0,768.5,1.15],[-487.3,2.9,785.0,0.99],[-483.9,2.7,813.1,1.43],[-485.1,2.6,823.3,0.92],[-491.4,2.2,857.8,1.0],[-485.3,1.9,879.5,1.23],[-494.9,-0.5,1038.0,0.87],[-491.7,-0.6,1143.4,1.06],[-483.8,-0.6,1175.0,1.12],[-484.2,-0.6,1187.2,0.99],[-496.8,-0.6,1218.1,1.43],[-492.8,-0.6,1237.5,1.17],[-458.5,10.4,-866.1,0.88],[-463.8,10.4,-843.4,1.41],[-457.4,10.6,-666.4,1.47],[-468.8,10.6,-637.6,1.08],[-473.9,10.6,-604.8,1.28],[-471.8,10.5,-592.5,1.3],[-456.1,10.5,-564.7,1.37],[-464.3,10.4,-545.8,0.86],[-459.3,10.3,-506.4,1.19],[-463.4,10.2,-489.9,0.99],[-462.2,10.2,-467.8,0.97],[-467.4,10.1,-439.3,0.87],[-455.5,10.0,-418.9,1.17],[-465.2,9.9,-399.2,1.16],[-467.2,9.9,-372.9,1.26],[-458.8,9.8,-296.7,1.14],[-459.1,9.8,-272.5,1.46],[-460.2,8.8,-241.8,1.29],[-461.3,8.3,-227.6,1.38],[-456.9,7.4,-204.9,0.92],[-474.7,6.4,-184.2,1.09],[-472.3,5.3,-157.7,1.26],[-472.7,4.1,-128.8,1.42],[-471.8,3.3,-115.4,1.29],[-474.4,2.2,-77.2,1.26],[-473.9,1.7,-53.2,1.32],[-464.6,1.4,-23.3,0.97],[-458.5,1.4,-6.3,0.89],[-458.7,1.5,15.8,1.01],[-456.0,1.6,41.4,1.11],[-459.0,1.8,63.6,1.3],[-472.3,2.2,112.4,1.1],[-465.7,2.3,125.3,0.94],[-473.7,3.0,744.2,1.46],[-473.1,3.0,752.2,0.91],[-465.2,3.0,774.9,1.4],[-467.7,2.8,809.8,1.22],[-455.8,2.5,837.7,1.36],[-474.8,2.3,852.8,1.28],[-466.2,2.1,870.6,0.98],[-461.8,1.8,892.8,1.19],[-459.6,-0.6,1050.1,0.93],[-458.3,-0.6,1138.3,1.15],[-472.5,-0.6,1168.3,1.19],[-462.4,-0.6,1186.9,1.17],[-472.8,-0.6,1222.2,1.14],[-472.3,-0.6,1241.0,1.35],[-438.9,10.4,-865.5,0.92],[-446.7,10.5,-756.7,0.92],[-440.0,10.5,-730.9,1.32],[-447.6,10.6,-712.4,0.93],[-432.8,10.6,-677.3,1.42],[-447.6,10.6,-661.6,1.33],[-445.4,10.6,-636.7,1.12],[-441.4,10.6,-616.7,1.46],[-438.8,10.5,-577.3,1.24],[-448.2,10.5,-551.6,1.34],[-433.7,10.4,-533.7,0.86],[-431.6,10.4,-522.4,0.89],[-443.8,10.3,-492.6,1.19],[-438.6,10.1,-458.8,1.49],[-435.1,10.0,-432.9,1.47],[-438.3,10.0,-421.6,0.95],[-449.6,9.9,-390.3,1.45],[-432.9,9.8,-341.9,1.16],[-434.3,9.8,-315.8,1.45],[-434.6,9.8,-301.0,1.46],[-440.9,9.8,-283.0,1.31],[-442.0,9.0,-249.4,1.36],[-439.4,8.3,-228.0,0.97],[-438.1,7.4,-199.4,0.86],[-444.2,6.1,-171.6,1.44],[-437.2,5.1,-147.6,1.14],[-446.5,4.3,-131.5,1.08],[-436.5,3.1,-105.4,1.3],[-435.5,2.4,-82.9,0.92],[-434.1,1.7,-50.0,1.04],[-442.6,1.4,-31.6,0.89],[-444.6,1.4,-2.0,1.14],[-436.4,1.4,8.9,1.5],[-433.7,1.6,40.6,1.45],[-432.3,1.8,65.4,1.36],[-433.3,3.7,92.5,1.34],[-441.8,2.4,132.8,1.16],[-446.4,2.6,149.1,1.2],[-433.6,3.0,737.9,1.42],[-448.8,3.0,767.4,1.13],[-444.9,2.9,792.5,0.92],[-450.4,2.8,801.0,1.38],[-438.0,2.5,838.2,1.31],[-431.4,2.3,862.6,1.19],[-434.7,1.9,885.1,0.93],[-449.8,-0.6,1147.6,1.41],[-446.6,-0.6,1170.3,1.27],[-431.8,-0.6,1192.3,1.16],[-447.5,-0.6,1207.9,0.96],[-450.7,-0.6,1240.0,1.41],[-434.1,-0.6,1257.9,1.16],[-413.7,10.5,-779.5,0.9],[-420.7,10.5,-749.3,1.3],[-414.1,10.5,-734.7,1.07],[-412.7,10.6,-699.0,1.39],[-417.9,10.6,-673.7,1.4],[-407.3,10.6,-666.0,1.06],[-413.9,10.6,-630.0,1.15],[-425.0,10.6,-602.0,1.11],[-423.6,10.6,-593.6,1.25],[-421.3,10.5,-556.8,0.96],[-422.0,10.4,-539.5,1.1],[-418.9,10.4,-513.1,1.28],[-422.5,10.3,-494.1,1.5],[-414.0,10.2,-472.4,1.19],[-420.5,10.0,-435.4,0.87],[-410.1,10.0,-422.5,1.03],[-411.0,9.8,-341.0,1.17],[-411.9,9.8,-315.8,1.28],[-421.3,9.8,-288.6,1.31],[-426.8,9.8,-269.6,1.29],[-410.9,9.8,-255.6,0.97],[-413.0,8.5,-226.6,1.2],[-407.1,7.6,-202.8,0.94],[-422.8,5.9,-167.5,0.87],[-409.3,5.6,-157.7,1.36],[-417.2,4.3,-128.7,0.88],[-414.6,3.1,-101.2,1.06],[-422.9,2.4,-77.3,1.0],[-413.1,1.8,-58.4,1.18],[-426.4,1.5,-35.3,1.0],[-426.8,1.4,-9.3,0.87],[-421.0,3.7,6.5,1.29],[-425.4,3.7,45.1,1.14],[-417.6,3.7,68.6,0.9],[-419.4,3.7,81.5,1.16],[-422.1,3.6,135.2,1.35],[-416.3,3.5,162.7,0.96],[-415.1,3.0,739.7,1.27],[-416.8,3.0,768.0,1.07],[-425.2,2.9,792.5,1.29],[-414.0,2.9,798.6,1.36],[-420.7,2.0,880.1,1.04],[-407.3,-0.6,1147.4,0.93],[-414.9,-0.6,1174.7,1.36],[-409.5,-0.6,1188.2,1.49],[-424.8,-0.6,1214.8,1.44],[-410.4,-0.6,1238.6,1.2],[-415.6,-0.6,1264.7,0.9],[-392.6,10.3,-927.7,1.36],[-393.8,10.3,-897.4,1.37],[-391.1,10.4,-821.5,1.2],[-396.8,10.4,-796.7,1.3],[-389.5,10.4,-778.7,1.05],[-390.2,10.5,-749.8,1.43],[-399.3,10.5,-724.8,1.03],[-394.0,10.5,-708.7,1.46],[-396.9,10.6,-686.0,1.1],[-397.4,10.6,-654.4,1.45],[-387.8,10.6,-625.7,0.95],[-395.0,10.6,-615.1,1.37],[-397.2,10.6,-591.3,1.17],[-386.7,10.5,-570.1,1.06],[-396.2,10.5,-544.3,1.03],[-395.4,10.3,-504.3,1.38],[-391.6,10.2,-481.1,1.2],[-393.7,10.1,-458.2,1.44],[-391.8,10.0,-447.8,1.22],[-397.4,9.9,-369.5,1.47],[-385.7,9.8,-342.9,1.48],[-393.5,9.8,-317.8,1.21],[-391.8,9.8,-302.3,0.86],[-398.9,9.8,-275.1,0.95],[-387.1,9.8,-241.3,1.12],[-387.1,8.3,-218.5,1.21],[-384.3,7.1,-193.5,0.91],[-391.5,6.1,-168.6,1.33],[-399.0,5.3,-150.6,1.11],[-397.7,4.1,-124.2,0.96],[-388.5,5.7,-107.0,1.17],[-398.5,2.5,-82.8,1.49],[-389.8,3.8,-49.5,1.41],[-388.5,3.8,-41.2,1.33],[-393.9,3.8,-3.4,1.2],[-400.9,3.7,13.6,0.94],[-387.2,3.7,37.8,1.44],[-400.1,3.7,60.3,0.96],[-401.4,3.7,80.5,0.87],[-394.1,3.6,124.9,0.96],[-402.4,3.5,162.8,1.03],[-383.4,2.9,683.0,1.25],[-397.3,-0.6,1157.8,0.96],[-398.6,-0.6,1198.2,0.85],[-394.5,-0.6,1224.2,1.44],[-400.9,-0.6,1243.6,1.42],[-399.3,-0.6,1257.5,1.29],[-367.4,10.4,-815.9,1.15],[-372.1,10.4,-793.5,1.18],[-368.0,10.4,-783.6,1.36],[-363.2,10.4,-752.2,1.09],[-367.3,10.5,-722.8,1.29],[-360.9,10.5,-706.7,1.27],[-367.5,10.6,-678.3,1.17],[-367.8,10.6,-659.2,1.2],[-373.5,10.6,-625.2,1.06],[-361.3,10.6,-602.8,1.31],[-366.5,10.5,-579.3,1.33],[-368.2,10.5,-571.0,1.14],[-372.3,10.4,-527.7,1.08],[-365.5,10.4,-518.2,1.48],[-359.2,10.2,-488.0,1.5],[-371.2,10.1,-475.1,1.45],[-373.8,10.0,-440.3,1.45],[-367.9,9.9,-392.4,1.25],[-370.4,9.9,-370.4,1.29],[-359.9,9.8,-336.9,1.08],[-372.9,9.8,-321.2,1.38],[-363.9,9.8,-304.9,1.46],[-370.3,9.8,-278.1,1.24],[-371.4,9.8,-244.4,1.35],[-361.5,5.7,-219.3,1.5],[-374.4,7.6,-200.3,1.13],[-362.5,5.7,-173.4,1.17],[-364.6,5.7,-154.0,1.46],[-369.9,5.7,-132.6,1.17],[-370.3,5.7,-105.8,1.32],[-370.1,5.7,-81.3,0.9],[-363.6,3.9,-47.9,1.31],[-361.4,3.8,-37.0,1.44],[-377.3,3.8,0.6,1.43],[-358.8,3.8,11.7,0.87],[-363.3,3.7,31.1,1.34],[-371.4,3.7,55.4,1.06],[-377.1,3.7,86.5,1.03],[-373.9,3.7,100.5,1.35],[-362.9,3.6,135.7,1.23],[-363.8,3.5,168.2,1.39],[-367.4,-0.5,1149.1,1.4],[-361.2,-0.5,1158.2,1.39],[-376.8,-0.6,1213.0,1.01],[-376.9,-0.6,1241.5,1.28],[-348.7,10.3,-937.4,1.05],[-354.8,10.3,-817.9,0.93],[-353.8,10.3,-806.5,0.86],[-349.5,10.4,-786.9,1.1],[-339.2,10.4,-747.5,1.26],[-351.3,10.5,-720.0,1.22],[-353.7,10.5,-702.0,1.49],[-336.3,10.5,-684.9,0.94],[-336.2,10.6,-657.3,1.43],[-339.7,10.6,-629.1,1.45],[-336.6,10.6,-599.3,1.02],[-338.4,10.6,-594.9,1.44],[-341.7,10.5,-558.8,0.92],[-347.7,10.5,-544.2,1.45],[-342.1,10.4,-522.2,1.1],[-353.7,10.2,-485.1,1.31],[-354.6,10.1,-467.6,0.89],[-338.9,9.9,-383.2,1.0],[-337.3,9.9,-369.0,1.28],[-338.5,9.8,-352.7,0.91],[-349.6,9.8,-315.2,0.97],[-338.9,9.8,-294.8,1.24],[-353.4,9.8,-269.2,1.23],[-340.0,9.8,-252.6,1.27],[-354.8,5.8,-225.8,1.06],[-335.9,5.7,-195.5,1.49],[-346.5,5.7,-181.8,1.25],[-342.1,5.7,-157.9,1.21],[-353.2,5.7,-120.5,0.9],[-335.9,5.7,-104.6,1.3],[-342.9,5.7,-88.8,1.3],[-342.5,4.0,-62.7,1.35],[-335.3,3.9,-34.7,1.37],[-351.3,3.8,-12.4,1.44],[-348.3,3.8,16.6,0.92],[-336.7,3.7,40.3,0.96],[-342.3,3.7,72.1,1.0],[-350.1,3.7,78.3,1.04],[-351.0,3.6,143.6,1.16],[-337.0,-0.4,1088.4,1.27],[-335.7,-0.4,1109.3,1.02],[-335.8,-0.4,1135.1,1.18],[-335.4,-0.5,1159.5,0.9],[-349.4,-0.5,1183.4,0.85],[-345.2,-0.6,1214.2,1.49],[-336.4,-0.6,1228.5,1.14],[-351.1,-0.6,1260.0,1.08],[-313.6,10.3,-855.4,1.2],[-320.2,10.3,-817.7,1.22],[-325.0,10.3,-809.1,1.16],[-329.9,10.4,-769.9,1.16],[-320.2,10.4,-758.3,1.39],[-315.4,10.4,-736.3,1.46],[-323.3,10.4,-712.5,0.92],[-316.7,10.5,-686.5,1.31],[-315.9,10.5,-667.4,1.4],[-314.8,10.6,-635.2,1.33],[-320.9,10.6,-608.3,0.96],[-320.9,10.6,-592.0,1.38],[-328.2,10.5,-560.8,1.38],[-312.3,10.4,-534.8,1.13],[-321.3,10.4,-505.0,1.39],[-320.7,10.1,-480.8,1.03],[-329.5,10.0,-455.6,1.41],[-317.4,9.9,-414.2,0.95],[-326.6,9.9,-397.9,1.45],[-329.6,9.9,-377.9,1.03],[-321.8,9.8,-347.7,1.09],[-318.3,9.8,-324.5,1.22],[-320.7,9.8,-299.7,0.97],[-328.4,9.8,-277.6,1.43],[-311.1,5.9,-257.4,1.45],[-325.0,5.8,-231.0,0.91],[-327.2,5.8,-209.3,1.04],[-311.2,5.7,-169.1,1.37],[-315.7,5.7,-153.9,1.04],[-322.5,5.7,-127.1,1.19],[-320.1,5.7,-109.0,0.95],[-318.5,5.7,-77.1,1.49],[-324.2,-0.3,1079.8,1.34],[-329.1,-0.3,1091.0,1.13],[-311.3,-0.4,1123.6,1.39],[-327.4,-0.4,1144.0,1.32],[-325.1,-0.5,1175.7,1.0],[-313.7,-0.5,1196.5,1.46],[-314.5,-0.5,1217.9,1.26],[-327.3,-0.6,1230.3,1.12],[-300.2,10.2,-876.8,0.85],[-288.1,10.2,-849.2,0.9],[-288.8,10.2,-822.0,1.48],[-304.0,10.3,-803.6,1.0],[-299.8,10.3,-783.2,0.96],[-294.4,10.3,-761.7,1.07],[-298.1,10.4,-719.7,1.23],[-301.2,10.4,-709.7,1.39],[-291.3,10.4,-680.2,1.28],[-296.5,10.6,-647.3,1.49],[-305.0,10.6,-607.1,1.31],[-306.2,10.5,-563.9,0.87],[-293.2,9.9,-391.3,1.39],[-294.4,9.9,-365.4,1.17],[-306.5,9.8,-343.3,1.25],[-289.2,6.6,-317.8,1.2],[-295.4,6.2,-297.1,1.35],[-292.8,6.1,-271.5,1.11],[-291.6,6.0,-248.7,1.01],[-300.2,5.9,-234.0,0.93],[-289.0,5.8,-195.7,1.0],[-306.6,5.8,-186.4,0.98],[-290.3,5.7,-161.1,0.96],[-292.3,5.7,-122.5,1.41],[-291.6,-0.2,1075.7,1.27],[-292.3,-0.3,1091.5,1.42],[-291.1,-0.4,1124.4,1.13],[-298.8,-0.4,1150.2,1.46],[-289.1,-0.4,1167.5,0.95],[-295.2,-0.5,1185.1,1.42],[-287.9,-0.5,1216.3,1.28],[-304.1,-0.5,1233.3,1.43],[-278.5,10.2,-882.7,1.05],[-276.5,10.2,-839.7,0.99],[-282.5,10.2,-817.5,1.17],[-281.3,10.2,-807.1,1.48],[-279.4,10.3,-779.8,1.43],[-263.3,10.3,-743.6,0.9],[-282.4,10.3,-721.9,1.38],[-277.7,10.3,-711.1,0.87],[-270.3,10.4,-682.1,1.43],[-271.1,7.2,-342.7,1.16],[-280.4,6.7,-322.7,1.4],[-282.3,6.5,-302.8,1.05],[-281.7,6.2,-269.5,1.18],[-272.0,6.1,-249.7,1.21],[-270.5,6.0,-234.5,1.28],[-265.4,5.9,-207.7,0.99],[-281.6,5.8,-185.0,0.99],[-276.0,5.7,-156.3,0.91],[-267.0,5.7,-131.0,1.24],[-268.3,-0.2,1070.3,1.2],[-268.4,-0.3,1087.9,0.96],[-269.2,-0.3,1115.6,1.23],[-264.5,-0.4,1135.0,1.36],[-268.9,-0.4,1172.5,0.97],[-278.7,-0.4,1188.4,1.47],[-281.8,-0.5,1208.0,0.85],[-244.5,10.2,-889.7,1.09],[-250.3,10.2,-866.6,1.07],[-256.1,10.2,-847.0,1.03],[-252.2,10.2,-825.0,1.15],[-244.2,10.2,-792.5,1.39],[-251.7,10.2,-773.2,1.01],[-248.8,10.2,-760.0,1.44],[-253.2,10.3,-732.7,1.43],[-247.6,10.3,-700.2,1.41],[-257.6,7.7,-359.7,0.89],[-249.4,7.4,-335.8,1.47],[-248.1,7.3,-325.1,1.21],[-254.5,6.9,-305.8,1.3],[-256.3,6.6,-279.3,1.46],[-258.5,6.2,-244.3,1.0],[-247.0,6.2,-230.6,1.17],[-248.1,5.9,-194.0,0.92],[-244.5,5.8,-174.8,1.29],[-240.5,-0.2,1087.5,1.43],[-249.6,-0.3,1123.1,0.98],[-244.6,-0.4,1144.9,1.02],[-239.6,-0.4,1171.5,1.39],[-258.1,-0.4,1193.8,1.23],[-224.3,10.2,-868.0,1.28],[-219.9,10.2,-839.8,1.34],[-229.9,10.2,-816.1,1.28],[-220.4,10.2,-793.5,1.45],[-226.7,10.2,-784.7,1.27],[-218.9,10.2,-759.0,1.04],[-233.6,10.2,-730.0,1.5],[-225.8,8.6,-385.2,1.13],[-214.8,8.5,-363.9,1.44],[-222.0,7.9,-338.0,1.18],[-226.0,7.7,-325.2,1.41],[-230.6,6.4,-240.6,1.23],[-224.1,6.3,-219.4,0.87],[-225.2,6.2,-201.5,0.94],[-218.3,6.0,-179.2,0.87],[-216.8,-0.2,1085.2,0.96],[-217.6,-0.3,1127.4,1.03],[-234.9,-0.3,1132.8,1.33],[-206.3,10.2,-891.9,1.45],[-192.1,10.3,-867.8,1.27],[-210.4,10.2,-849.1,1.13],[-196.5,10.2,-825.7,0.94],[-199.1,10.2,-810.1,0.97],[-205.4,10.2,-768.5,0.88],[-191.0,10.2,-746.4,1.46],[-196.2,10.2,-729.8,1.37],[-196.5,9.3,-398.8,0.93],[-197.0,9.0,-379.1,1.11],[-207.7,8.2,-346.2,1.42],[-195.4,6.9,-241.7,1.3],[-206.3,6.5,-217.9,1.07],[-200.8,-0.1,1086.1,1.36],[-173.4,10.4,-900.2,1.22],[-168.6,10.4,-879.6,1.06],[-169.1,10.4,-852.8,1.05],[-182.3,10.3,-824.8,1.32],[-185.1,10.3,-810.7,1.4],[-171.6,10.3,-784.5,1.46],[-181.5,10.3,-757.5,1.3],[-168.5,10.3,-727.6,1.32],[-183.3,10.1,-433.1,1.25],[-181.2,9.8,-415.5,1.49],[-179.6,9.4,-386.1,1.25],[-186.8,9.0,-367.7,1.33],[-175.3,8.8,-337.8,1.09],[-175.5,7.7,-266.3,0.99],[-168.1,7.4,-245.4,1.31],[-169.1,7.0,-216.0,0.97],[-154.7,10.6,-902.8,1.03],[-153.6,10.6,-874.6,0.95],[-146.2,10.6,-845.3,1.0],[-148.2,10.6,-833.8,0.91],[-149.4,10.5,-796.4,1.08],[-151.5,10.5,-771.0,1.24],[-143.1,10.6,-762.9,1.33],[-154.6,10.5,-731.0,1.31],[-144.3,10.3,-412.6,1.31],[-154.2,9.9,-398.9,1.31],[-161.9,9.6,-374.3,0.86],[-161.0,9.0,-337.8,1.4],[-159.6,8.8,-326.6,1.09],[-162.5,8.3,-301.8,0.87],[-157.2,8.1,-279.3,1.42],[-158.2,7.7,-253.5,1.19],[-151.2,7.4,-225.2,1.12],[-157.8,7.0,-207.6,1.24],[-129.0,10.8,-893.1,1.0],[-135.0,10.8,-873.2,1.1],[-119.3,10.9,-849.8,1.33],[-137.2,10.7,-829.7,1.5],[-123.0,10.8,-794.9,0.94],[-122.7,10.8,-779.0,0.88],[-131.2,10.7,-749.7,1.13],[-127.8,10.7,-720.2,0.91],[-134.9,10.7,-437.2,1.43],[-137.7,10.4,-412.3,1.11],[-132.5,10.1,-383.3,1.05],[-128.5,9.9,-366.9,1.38],[-131.6,9.6,-339.4,0.99],[-119.4,9.4,-321.2,0.95],[-118.7,9.0,-291.3,1.25],[-125.2,8.5,-268.4,0.9],[-121.7,8.5,-258.6,0.88],[-114.5,11.1,-899.2,1.22],[-113.5,11.1,-877.6,0.92],[-108.3,11.1,-853.7,0.97],[-114.3,11.0,-828.7,0.87],[-95.0,11.2,-792.3,1.28],[-110.0,11.0,-774.2,1.32],[-102.6,11.1,-748.3,1.11],[-101.4,11.1,-730.0,1.11],[-108.9,10.9,-425.9,1.07],[-104.1,10.6,-390.9,0.99],[-97.5,10.5,-372.5,1.31],[-112.1,10.1,-352.4,1.08],[-111.6,9.4,-313.3,1.24],[-95.0,9.4,-293.1,1.08],[-105.6,8.9,-272.8,1.5],[-83.1,11.5,-893.1,1.36],[-88.0,11.4,-870.0,0.92],[-83.2,11.5,-843.8,1.08],[-84.4,11.4,-828.0,1.46],[-77.7,11.5,-798.0,1.37],[-76.2,11.5,-773.3,1.25],[-86.5,11.3,-746.3,0.93],[-74.9,11.4,-736.8,1.15],[-71.1,11.4,-521.1,0.87],[-90.4,10.8,-395.5,1.0],[-89.3,10.6,-375.3,0.9],[-85.8,10.3,-344.4,1.27],[-72.6,10.3,-329.5,1.01],[-82.7,9.6,-288.6,1.03],[-81.3,9.4,-279.1,1.48],[-51.4,12.2,-964.3,1.33],[-55.0,12.1,-914.8,1.34],[-55.3,12.0,-904.0,1.27],[-54.5,12.0,-879.9,1.36],[-51.0,12.0,-842.7,1.23],[-47.7,12.1,-831.8,1.45],[-62.8,11.8,-804.2,0.91],[-60.8,11.8,-786.7,1.2],[-58.0,11.8,-751.5,1.35],[-50.8,11.6,-542.8,1.1],[-47.6,11.1,-390.4,1.37],[-57.9,10.9,-368.9,0.87],[-57.6,10.8,-353.2,1.18],[-62.7,10.5,-331.4,1.2],[-24.6,12.5,-960.9,1.11],[-40.7,12.2,-907.3,1.28],[-33.1,12.3,-874.5,1.25],[-40.1,12.2,-841.7,0.9],[-30.4,12.3,-832.6,1.42],[-23.3,12.3,-804.1,1.02],[-24.5,12.3,-767.5,1.36],[-36.1,12.1,-759.3,1.33],[-27.7,12.2,-737.7,1.21],[-31.9,11.8,-570.3,1.08],[-30.3,11.6,-530.8,1.11],[-33.1,11.6,-521.4,0.89],[-34.6,11.2,-386.6,0.98],[-42.5,11.0,-366.7,1.42],[-37.1,10.9,-349.2,1.23],[-41.7,10.6,-319.9,1.46],[-10.7,12.8,-968.5,1.37],[-0.8,12.9,-901.9,1.0],[-9.4,12.7,-874.0,1.35],[-15.2,12.5,-843.0,1.37],[-13.9,12.5,-825.1,1.43],[-9.5,12.6,-805.2,1.17],[-1.9,12.7,-783.6,1.24],[-3.0,12.6,-749.1,0.86],[-16.8,12.0,-577.0,1.27],[-8.8,11.9,-560.2,1.05],[-11.4,11.7,-532.8,1.08],[-7.2,11.6,-509.5,1.07],[-13.0,11.2,-366.9,1.34],[-6.7,11.2,-347.9,1.29],[20.0,13.3,-961.7,1.39],[18.0,13.2,-900.9,1.05],[11.0,13.1,-878.9,1.32],[12.4,13.1,-849.4,1.29],[10.3,13.0,-835.0,1.29],[12.6,13.0,-811.2,1.0],[9.5,12.9,-770.9,0.92],[15.5,13.0,-746.6,1.35],[17.8,12.3,-579.8,1.07],[8.0,12.0,-551.7,0.98],[5.9,11.9,-543.2,0.96],[18.0,11.7,-506.1,1.22],[49.0,13.6,-984.8,1.49],[41.5,13.6,-975.5,1.12],[32.3,13.4,-917.7,1.01],[29.4,13.3,-905.3,1.48],[36.4,13.4,-876.8,1.23],[41.4,13.5,-839.2,1.06],[41.2,13.4,-829.4,1.49],[40.2,13.4,-805.5,1.49],[43.0,13.4,-774.5,1.21],[45.7,13.4,-744.1,1.27],[32.7,12.7,-614.2,1.34],[33.2,12.4,-576.7,0.92],[41.8,12.3,-561.7,0.94],[35.6,12.0,-533.4,1.22],[34.2,11.9,-513.5,0.94],[42.1,11.5,-425.5,1.49],[30.9,11.4,-391.7,1.34],[53.9,13.7,-986.8,1.12],[61.6,13.8,-966.4,1.09],[58.9,13.7,-919.3,1.01],[65.4,13.8,-888.9,1.11],[53.4,13.6,-879.0,1.2],[60.2,13.7,-848.6,1.27],[55.7,13.6,-830.6,1.2],[55.8,13.6,-796.8,1.19],[66.1,13.7,-784.4,1.46],[72.8,13.8,-750.2,1.09],[59.3,13.2,-625.2,1.47],[59.5,12.9,-604.7,1.01],[63.1,12.7,-582.0,1.32],[72.0,12.6,-561.3,1.14],[66.1,12.4,-538.8,1.46],[69.3,12.2,-514.2,1.24],[64.5,11.6,-432.4,1.26],[69.2,11.6,-408.7,0.99],[71.1,11.4,-355.5,0.96],[96.7,14.1,-1002.7,0.85],[88.8,14.0,-969.4,1.06],[85.0,14.0,-922.7,1.3],[97.2,14.1,-905.8,1.04],[78.1,13.9,-874.7,1.49],[80.0,13.9,-842.0,1.21],[80.0,13.9,-828.4,0.93],[87.2,13.9,-803.9,1.43],[88.1,13.9,-781.0,0.94],[79.6,13.8,-755.2,1.05],[84.3,13.8,-665.5,1.34],[93.3,13.5,-623.7,1.3],[80.0,13.2,-600.7,1.31],[90.7,13.2,-589.5,1.05],[89.0,12.8,-555.0,1.15],[82.1,12.6,-540.4,1.02],[94.7,12.4,-503.9,1.15],[88.4,12.0,-464.1,0.92],[95.5,12.0,-449.6,1.11],[78.1,11.7,-424.7,1.16],[92.4,11.4,-337.9,0.93],[91.9,11.4,-320.3,1.33],[120.9,14.2,-1010.6,0.87],[119.9,14.2,-995.4,1.42],[118.8,14.2,-979.2,1.18],[115.7,14.1,-902.7,1.44],[109.7,14.1,-878.1,1.48],[115.0,14.1,-856.5,1.03],[106.8,14.1,-833.7,1.09],[104.8,14.1,-795.9,1.01],[121.0,14.1,-779.1,1.06],[120.1,14.1,-746.6,1.18],[104.5,14.1,-674.4,1.09],[117.9,14.1,-662.6,0.95],[105.5,13.7,-624.8,1.24],[111.9,13.6,-615.6,1.45],[117.3,13.4,-585.1,1.31],[103.2,13.0,-555.0,1.31],[103.5,12.8,-537.9,1.47],[109.8,12.6,-505.2,1.33],[116.8,12.4,-479.6,1.39],[116.8,12.3,-463.3,1.43],[100.9,12.0,-445.7,1.01],[120.7,11.8,-399.2,1.19],[102.5,11.6,-376.7,1.03],[115.1,11.5,-354.9,1.35],[109.7,11.4,-322.7,1.12],[101.6,11.4,-298.2,1.45],[114.2,11.4,-272.2,1.24],[108.4,11.3,-257.3,1.28],[118.6,11.2,-209.9,0.94],[126.6,14.2,-1009.8,1.09],[129.6,14.2,-993.5,1.32],[129.2,14.2,-975.3,1.41],[131.3,14.2,-917.4,1.02],[130.9,14.2,-906.6,1.13],[132.4,14.2,-880.4,1.3],[127.1,14.2,-854.2,0.97],[139.4,14.2,-835.5,1.35],[132.2,14.2,-801.8,1.2],[131.5,14.2,-774.2,1.23],[139.6,14.2,-754.4,1.19],[144.3,14.6,-721.6,1.46],[134.0,14.4,-700.4,1.15],[128.4,14.4,-687.7,1.22],[127.1,14.2,-662.9,0.91],[127.0,13.9,-626.8,1.27],[133.6,13.8,-615.0,1.47],[125.0,13.4,-575.5,1.22],[135.3,13.3,-561.3,1.22],[136.4,13.1,-528.6,1.23],[135.1,12.9,-517.4,1.03],[128.6,12.6,-493.6,1.39],[125.8,12.3,-459.1,1.02],[140.3,12.0,-410.6,1.27],[142.6,11.9,-389.7,1.44],[143.7,11.7,-360.6,1.2],[130.3,11.6,-344.9,1.45],[129.4,11.5,-318.8,1.14],[130.3,11.4,-303.0,1.37],[138.2,11.4,-277.8,1.32],[143.2,11.4,-254.3,1.32],[142.8,11.4,-228.8,0.89],[136.0,11.3,-203.7,1.46],[125.6,11.1,-182.4,1.01],[166.9,12.8,-1016.0,1.43],[164.4,14.1,-985.6,1.29],[156.5,14.2,-893.6,1.11],[155.7,14.2,-865.2,1.3],[151.1,14.2,-851.0,1.25],[164.5,14.1,-827.9,1.23],[161.1,14.2,-794.9,0.95],[153.1,14.2,-786.9,1.21],[154.0,14.2,-750.9,1.44],[153.9,14.7,-720.0,1.25],[164.0,14.7,-710.2,1.36],[149.0,14.4,-673.3,1.35],[154.1,14.3,-652.0,1.5],[164.0,14.4,-642.6,1.16],[169.1,14.1,-603.0,1.35],[151.7,13.8,-585.1,0.92],[165.7,13.8,-562.5,1.42],[162.0,12.4,-432.2,0.88],[160.1,12.3,-409.9,1.23],[160.4,12.1,-394.8,1.23],[153.3,11.8,-363.1,1.37],[167.1,11.7,-337.0,1.0],[162.9,11.6,-326.9,1.1],[163.3,11.5,-300.7,1.24],[161.4,11.5,-278.5,1.05],[155.3,11.4,-255.2,1.22],[185.2,12.4,-1154.0,1.23],[175.4,12.7,-1018.8,1.38],[189.4,12.7,-1003.1,0.91],[182.9,13.8,-914.6,1.1],[177.6,13.9,-890.0,1.42],[193.2,13.7,-880.1,1.24],[176.2,14.0,-841.1,1.16],[192.3,13.8,-824.8,1.23],[190.0,13.8,-810.6,0.86],[186.0,13.9,-775.9,1.23],[177.2,14.1,-745.2,1.23],[181.1,14.8,-722.8,1.13],[182.0,14.8,-704.3,1.02],[190.4,14.7,-684.5,1.17],[192.1,14.6,-654.3,1.15],[174.7,14.4,-636.4,1.46],[184.9,14.4,-616.3,0.9],[185.8,14.2,-593.1,1.44],[176.2,12.6,-442.7,0.98],[188.4,12.6,-418.9,1.1],[178.8,12.3,-393.9,1.23],[189.6,12.1,-359.4,0.88],[185.8,12.0,-351.4,0.88],[180.1,11.7,-315.6,1.35],[177.1,11.6,-305.4,1.42],[181.8,11.5,-276.0,0.85],[215.6,12.3,-1159.5,1.19],[198.2,12.6,-1017.3,1.42],[208.0,13.5,-919.2,1.15],[212.5,13.6,-901.8,1.05],[201.0,13.7,-875.9,1.2],[211.2,13.6,-857.3,1.23],[198.3,13.7,-831.6,0.85],[202.1,13.7,-801.6,1.13],[211.0,13.7,-784.6,1.28],[197.7,13.8,-759.1,1.36],[210.1,14.9,-721.2,1.1],[210.4,14.9,-703.4,1.07],[214.2,14.8,-677.1,1.37],[203.7,14.7,-651.2,0.97],[209.6,14.7,-642.4,1.39],[210.0,14.5,-614.6,1.4],[211.9,14.4,-594.9,0.96],[205.0,14.1,-568.6,1.23],[208.2,13.2,-462.6,0.88],[208.4,13.0,-435.4,1.14],[207.6,12.8,-418.8,1.01],[207.5,12.6,-390.1,1.4],[199.2,12.3,-375.4,0.96],[216.3,12.3,-349.9,0.94],[214.9,11.8,-298.1,1.08],[211.1,11.7,-281.3,1.31],[202.0,11.5,-240.3,0.96],[205.0,11.5,-223.8,1.27],[239.6,12.9,-1202.7,1.39],[230.1,12.2,-1175.2,1.28],[238.8,12.3,-1159.0,1.33],[227.4,12.2,-1128.0,1.07],[228.1,12.2,-1116.4,0.95],[223.8,12.3,-1098.3,1.38],[236.3,12.2,-1065.5,1.1],[225.4,13.4,-927.1,1.26],[224.5,13.5,-892.2,1.33],[223.1,13.6,-866.6,1.45],[226.6,13.6,-844.0,0.95],[228.9,13.6,-822.5,1.41],[229.7,13.6,-791.3,1.3],[221.1,13.6,-767.6,1.42],[231.2,15.0,-750.0,1.14],[221.4,14.9,-731.2,1.0],[227.9,14.9,-712.1,1.05],[224.2,14.9,-687.7,0.89],[238.0,14.9,-658.2,1.23],[225.4,14.7,-623.4,1.43],[237.4,14.7,-614.7,0.96],[237.3,14.5,-584.0,1.48],[230.3,13.6,-471.2,1.48],[235.5,12.6,-371.6,1.36],[226.8,12.3,-344.5,1.01],[221.6,11.8,-287.9,1.3],[251.6,13.3,-1204.7,1.17],[263.8,13.5,-1191.2,1.01],[262.5,13.3,-1169.1,1.1],[249.4,12.3,-1113.3,1.03],[251.9,12.2,-1089.2,0.88],[255.2,12.2,-1075.1,1.01],[264.3,12.2,-1035.1,1.34],[247.1,13.3,-941.4,0.95],[253.6,13.4,-913.0,1.27],[254.5,13.4,-904.0,1.37],[247.2,13.5,-877.5,1.13],[259.8,13.5,-858.5,0.9],[263.0,13.5,-824.7,1.33],[254.8,13.5,-806.2,0.94],[246.9,13.6,-783.5,1.13],[253.2,15.0,-758.2,1.49],[260.9,15.0,-725.7,0.94],[263.7,15.0,-703.2,1.2],[262.0,15.0,-679.1,0.91],[259.0,14.9,-659.0,1.06],[261.1,14.9,-630.2,1.42],[245.5,14.8,-612.0,0.95],[250.5,14.6,-581.3,0.94],[264.5,14.4,-516.9,0.88],[249.3,14.0,-494.5,1.08],[253.4,13.3,-417.2,1.01],[253.4,13.2,-399.6,1.24],[249.1,12.8,-373.6,0.98],[261.7,12.8,-353.1,1.45],[252.0,12.4,-324.2,1.4],[258.3,12.3,-305.2,0.94],[288.4,15.2,-1210.2,1.03],[275.6,14.0,-1187.0,1.17],[271.6,12.7,-1090.8,1.45],[284.6,12.9,-1058.2,1.28],[272.4,12.2,-944.3,1.06],[284.1,13.3,-915.0,1.08],[283.7,13.3,-892.4,1.12],[271.5,13.4,-868.1,1.04],[284.9,13.4,-843.3,1.16],[270.6,13.5,-819.2,0.93],[288.7,13.5,-806.2,1.41],[269.8,14.9,-775.3,1.43],[287.0,14.9,-749.6,1.27],[287.0,14.9,-739.5,0.88],[269.2,15.0,-696.4,1.42],[271.2,15.0,-683.9,1.13],[282.0,15.0,-658.0,1.37],[289.1,15.0,-638.3,1.09],[274.3,14.9,-604.2,1.09],[275.7,13.7,-432.1,1.16],[288.0,13.6,-409.0,1.33],[274.1,13.3,-392.4,1.43],[279.2,12.8,-340.2,1.02],[282.8,12.6,-312.5,1.17],[270.9,12.3,-289.6,1.05],[296.7,15.5,-1210.3,1.36],[294.0,14.9,-1189.5,1.33],[307.1,15.2,-1157.2,1.39],[298.8,12.3,-939.5,1.48],[311.7,12.5,-928.5,0.98],[306.4,12.3,-896.9,0.93],[312.7,13.3,-866.4,1.2],[313.1,13.4,-841.0,0.96],[312.8,13.4,-829.6,1.13],[308.8,13.4,-810.5,1.46],[309.5,14.4,-767.8,1.45],[298.8,14.6,-755.3,1.15],[292.9,14.9,-725.6,0.85],[298.9,14.9,-706.3,0.97],[309.0,14.9,-680.0,1.22],[305.5,15.0,-657.5,1.24],[305.5,15.0,-639.2,0.94],[301.8,14.9,-601.0,1.49],[311.5,14.4,-461.6,1.42],[295.7,14.0,-443.2,1.38],[299.1,13.8,-407.6,1.36],[311.3,13.5,-370.6,0.88],[308.0,13.2,-346.5,1.35],[312.1,13.0,-318.2,1.2],[318.6,16.2,-1179.1,1.32],[332.8,16.5,-1156.7,1.43],[329.1,13.3,-971.5,1.03],[337.1,13.5,-953.5,1.25],[330.2,12.7,-911.4,1.07],[330.3,12.5,-888.1,0.88],[326.5,12.5,-874.9,1.07],[320.9,13.4,-854.1,0.97],[334.1,13.4,-831.4,1.2],[331.9,13.4,-809.8,0.98],[327.7,13.9,-778.8,0.86],[325.9,14.2,-760.6,0.92],[321.9,14.6,-720.8,1.13],[329.5,14.6,-702.7,1.38],[322.1,14.9,-685.0,1.4],[331.2,14.9,-654.4,1.22],[331.3,15.0,-627.6,1.36],[320.3,14.4,-455.6,1.48],[320.8,13.8,-392.5,1.18],[317.8,13.5,-366.1,1.21],[331.8,13.5,-347.0,0.95],[358.0,18.1,-1191.8,0.97],[349.3,14.6,-999.9,1.46],[346.7,14.0,-962.2,1.34],[358.6,14.3,-949.3,1.15],[355.6,13.8,-914.9,1.23],[345.2,13.1,-893.2,1.49],[347.2,13.1,-882.3,1.16],[357.1,12.9,-843.0,1.5],[349.2,12.9,-815.7,1.4],[358.8,12.7,-802.1,1.07],[352.0,13.3,-787.3,1.27],[344.4,13.8,-759.0,1.1],[350.8,14.1,-724.9,1.2],[356.1,14.2,-706.3,1.04],[354.0,14.4,-687.8,1.05],[355.2,14.6,-656.1,0.93],[355.5,14.8,-631.4,1.5],[352.3,14.2,-399.1,1.29],[353.7,13.9,-366.6,1.01],[372.3,18.9,-1228.0,0.92],[373.2,18.7,-1200.0,0.9],[369.1,15.9,-1013.5,1.24],[371.1,15.9,-1001.1,1.21],[385.0,16.2,-978.0,1.04],[368.1,14.6,-945.5,1.04],[378.3,14.6,-912.3,1.34],[365.6,13.8,-901.9,1.04],[379.4,14.0,-879.7,1.14],[367.1,13.5,-858.7,1.14],[374.8,11.7,-830.1,0.91],[374.9,12.1,-807.9,1.14],[366.0,12.9,-775.4,1.39],[371.7,13.1,-757.6,1.17],[376.9,13.3,-738.7,1.06],[376.2,13.8,-700.0,1.05],[366.1,14.3,-673.4,1.39],[384.5,14.2,-658.6,1.15],[372.4,14.9,-576.5,1.22],[373.9,15.0,-542.9,0.85],[365.8,15.0,-523.5,1.0],[373.0,14.7,-423.8,0.89],[399.8,19.2,-1238.5,1.07],[395.2,19.1,-1209.9,1.24],[403.7,17.6,-1018.3,1.12],[397.9,17.1,-1001.4,1.24],[408.0,17.1,-971.6,1.36],[405.4,16.5,-937.6,1.08],[398.3,15.9,-918.3,0.9],[404.7,15.9,-903.7,1.23],[392.6,14.6,-875.7,1.42],[403.8,14.9,-857.9,1.19],[393.0,11.3,-833.1,1.35],[391.2,11.7,-801.9,1.48],[398.3,11.9,-785.0,0.97],[391.4,12.7,-752.0,1.22],[396.4,12.9,-728.8,0.92],[404.9,12.9,-707.5,1.36],[408.7,13.3,-686.3,0.96],[405.1,13.6,-660.6,1.22],[399.8,14.7,-560.4,1.29],[401.3,15.0,-474.8,1.24],[389.8,14.9,-450.6,1.49],[431.0,18.5,-1008.7,1.14],[429.0,18.3,-997.5,1.06],[423.7,17.6,-965.0,1.42],[428.2,17.6,-944.0,1.44],[415.5,16.8,-926.8,0.89],[426.3,16.8,-899.3,0.99],[430.0,16.5,-875.2,0.98],[424.5,9.9,-854.4,0.98],[427.0,10.5,-815.4,1.12],[416.1,10.9,-811.5,1.34],[433.1,10.9,-780.5,0.97],[414.5,11.9,-755.5,1.1],[423.0,11.9,-734.3,1.31],[416.7,12.7,-702.1,0.9],[413.7,12.9,-690.9,1.13],[423.0,13.9,-605.9,0.91],[426.1,14.1,-587.9,1.18],[422.1,14.5,-553.1,1.01],[431.3,14.9,-457.0,1.32],[421.6,15.0,-446.5,1.46],[455.9,19.1,-1095.1,0.98],[452.5,19.1,-1032.0,0.88],[445.6,19.0,-1012.7,1.17],[449.2,19.0,-1001.5,0.93],[444.5,18.5,-973.4,1.09],[439.9,18.1,-955.5,1.06],[452.5,18.1,-915.7,1.45],[446.9,17.9,-903.2,1.48],[452.7,9.2,-877.0,0.93],[445.6,9.5,-843.9,0.92],[442.8,10.1,-819.2,1.14],[452.2,10.1,-797.3,1.32],[440.8,10.7,-778.9,1.38],[437.9,11.1,-754.9,0.93],[451.5,11.1,-732.9,1.3],[448.5,11.7,-705.1,0.92],[449.8,12.9,-625.8,1.02],[447.6,13.3,-607.1,1.5],[445.9,13.6,-587.6,1.18],[437.6,14.1,-568.2,1.11],[449.1,14.7,-479.3,1.27],[461.8,19.2,-1045.5,0.9],[466.4,19.2,-1007.6,0.91],[481.2,19.2,-991.4,1.31],[465.2,19.1,-973.4,1.07],[471.8,19.0,-944.8,1.23],[478.9,19.0,-930.1,1.38],[477.5,9.2,-888.7,0.93],[462.0,9.2,-882.4,0.98],[474.9,8.8,-853.6,1.01],[479.4,8.9,-832.2,1.23],[463.6,9.7,-800.8,1.42],[471.9,9.9,-772.6,1.06],[474.8,10.1,-752.4,1.27],[468.6,10.7,-732.9,1.26],[469.9,11.1,-703.1,0.98],[473.4,12.7,-602.8,0.99],[475.3,12.9,-580.8,1.2],[478.6,14.1,-496.8,1.26],[486.8,18.3,-1108.9,1.18],[492.4,19.0,-1034.4,1.44],[497.2,19.0,-1008.1,1.2],[491.2,19.1,-984.7,1.11],[487.6,19.2,-965.9,1.22],[499.9,9.7,-945.5,1.21],[491.2,9.6,-924.6,1.11],[499.7,9.4,-904.8,1.15],[490.8,9.0,-867.4,0.93],[500.7,8.7,-844.1,1.3],[490.9,8.7,-824.4,1.04],[490.8,9.0,-798.2,0.97],[502.3,9.0,-773.9,1.11],[491.1,9.5,-759.8,1.27],[502.8,9.7,-720.9,1.01],[491.6,10.3,-715.2,1.38],[490.8,11.3,-652.2,1.47],[503.5,11.3,-627.5,1.06],[490.5,13.8,-496.6,1.39],[517.8,17.2,-1128.0,1.2],[522.5,16.9,-1117.4,1.16],[528.0,17.2,-1043.8,1.39],[525.0,17.8,-1026.7,0.98],[529.1,10.1,-999.2,1.17],[522.5,9.7,-959.9,0.85],[525.8,9.6,-936.0,1.18],[521.0,9.5,-921.2,1.15],[523.4,9.4,-905.7,1.01],[520.9,8.9,-864.5,1.43],[517.5,8.8,-854.8,1.02],[514.2,8.5,-829.7,1.4],[528.1,8.3,-798.1,1.41],[513.3,8.7,-785.7,1.43],[525.3,8.9,-744.5,1.32],[512.7,9.2,-738.8,1.21],[522.0,10.3,-660.9,1.46],[528.6,10.5,-626.0,1.36],[515.9,13.1,-498.6,1.21],[533.1,16.6,-1144.9,1.45],[538.9,15.2,-1036.6,1.37],[541.2,13.7,-1021.6,1.04],[538.8,10.1,-998.9,1.05],[543.4,9.8,-979.3,0.99],[545.6,9.7,-955.2,1.17],[549.1,9.5,-925.0,1.29],[540.7,9.2,-893.5,1.37],[534.0,9.0,-877.3,1.42],[534.2,8.7,-849.4,1.39],[534.7,8.3,-819.9,1.17],[552.1,8.2,-807.8,0.94],[538.3,8.3,-786.7,1.17],[533.2,8.6,-760.1,1.33],[534.4,8.9,-732.7,1.3],[543.2,9.4,-677.3,1.37],[534.1,9.7,-665.8,1.03],[539.9,10.3,-626.7,1.27],[548.7,10.1,-617.3,1.28],[569.0,15.6,-1164.6,1.09],[567.2,15.6,-1145.1,1.25],[563.3,15.6,-1122.6,0.99],[558.8,14.1,-1056.9,1.07],[571.9,12.6,-1042.5,0.87],[576.3,11.1,-1026.7,0.94],[565.4,10.1,-1001.1,0.96],[570.9,9.7,-966.1,1.1],[568.0,9.6,-940.6,1.0],[559.7,9.5,-927.8,1.27],[565.5,9.2,-892.5,0.89],[567.8,9.0,-878.7,1.08],[562.6,8.7,-849.4,1.12],[572.6,8.5,-832.6,0.97],[572.8,8.2,-808.6,1.47],[565.2,7.9,-786.2,1.21],[557.0,8.2,-759.0,1.04],[560.3,8.9,-686.5,1.03],[558.8,9.4,-650.1,1.23],[567.0,9.2,-639.6,0.95],[592.8,15.2,-1176.2,0.95],[590.3,14.8,-1156.4,1.23],[589.0,14.8,-1131.6,0.99],[584.1,14.4,-1103.4,1.4],[590.2,9.7,-971.2,1.45],[584.6,9.6,-938.7,1.12],[585.0,9.0,-872.5,1.08],[582.6,8.7,-849.3,1.45],[598.9,8.5,-834.8,1.08],[597.2,8.2,-810.5,1.16],[581.8,7.8,-779.6,1.28],[582.5,8.7,-650.9,1.3],[592.3,8.6,-641.1,1.36],[593.5,9.0,-608.6,1.24],[601.1,9.4,-567.7,0.98],[606.0,14.4,-1154.6,1.27],[611.7,14.1,-1140.6,1.22],[618.9,13.3,-1115.1,1.3],[617.9,7.9,-696.9,0.96],[611.7,8.0,-685.5,1.07],[618.4,8.1,-661.7,1.43],[608.9,8.4,-636.0,1.4],[620.7,8.9,-565.5,1.18],[634.3,13.3,-1132.0,1.33],[644.4,12.6,-1113.3,1.48],[644.4,12.0,-1085.5,1.43],[647.6,7.8,-689.6,1.41],[637.3,7.9,-658.6,1.34],[632.7,8.1,-630.5,1.38],[631.1,8.3,-610.6,1.49],[645.9,8.2,-590.1,1.22],[649.0,8.4,-567.9,1.12],[668.9,7.8,-698.2,1.47],[657.4,7.8,-674.4,1.06],[664.6,7.8,-652.1,1.22],[663.9,7.8,-638.8,1.12],[666.4,7.9,-617.0,1.0],[657.9,8.1,-583.5,1.03],[659.7,8.3,-556.2,0.99],[678.4,7.8,-685.0,1.11],[687.6,7.8,-650.6,0.87],[689.4,7.8,-628.2,1.06],[681.1,7.9,-605.6,1.42],[688.0,7.9,-577.8,1.22],[682.0,7.9,-570.9,1.47],[744.1,9.4,-924.1,1.3],[740.5,8.8,-881.3,1.23],[743.1,8.3,-831.1,1.25],[741.3,7.9,-775.2,1.09],[766.5,9.3,-921.7,1.27],[758.7,9.0,-892.9,0.92],[765.1,8.7,-871.2,1.02],[749.6,7.9,-776.0,1.46],[752.4,7.8,-731.2,1.46],[780.1,11.7,-1142.7,1.03],[788.8,11.1,-1103.3,0.91],[789.2,11.1,-1099.3,0.86],[788.7,10.4,-1039.0,1.47],[789.9,9.8,-1008.3,0.96],[782.7,9.7,-988.9,0.9],[780.2,9.7,-979.3,0.92],[772.9,9.5,-940.6,0.9],[781.3,7.8,-726.0,1.46],[777.6,7.8,-711.0,1.09],[773.1,7.8,-673.8,1.15],[775.9,7.8,-661.0,0.96],[801.9,10.4,-1045.1,1.25],[814.3,10.1,-1023.2,1.1],[808.3,9.7,-994.7,1.31],[811.5,9.5,-950.3,0.94],[813.2,9.3,-924.7,0.96],[814.8,7.9,-787.0,0.96],[804.1,7.9,-747.9,1.13],[803.6,7.8,-676.8,1.31]];
    const nT = trees.length;
    const trunkIM = new THREE.InstancedMesh(
      new THREE.CylinderGeometry(0.32, 0.52, 5.2, 5),
      new THREE.MeshLambertMaterial({ color: 0x5c4033 }),
      nT
    );
    const crownLowIM = new THREE.InstancedMesh(
      new THREE.DodecahedronGeometry(3.8, 0),
      new THREE.MeshLambertMaterial({ color: 0xffffff }),
      nT
    );
    const crownTopIM = new THREE.InstancedMesh(
      new THREE.DodecahedronGeometry(2.8, 0),
      new THREE.MeshLambertMaterial({ color: 0xffffff }),
      nT
    );
    const tPal = [0x1f5126, 0x2c6430, 0x18421f, 0x387336, 0x265829].map(c => new THREE.Color(c));
    trees.forEach(([tx, ty, tz, sc], i) => {
      dm.rotation.set(0, i * 1.13, 0);
      dm.scale.set(sc, sc, sc);
      dm.position.set(tx, ty + 2.5 * sc, tz); dm.updateMatrix(); trunkIM.setMatrixAt(i, dm.matrix);
      dm.position.set(tx, ty + 6.4 * sc, tz); dm.updateMatrix(); crownLowIM.setMatrixAt(i, dm.matrix);
      dm.position.set(tx, ty + 9.2 * sc, tz); dm.updateMatrix(); crownTopIM.setMatrixAt(i, dm.matrix);
      crownLowIM.setColorAt(i, tPal[i % tPal.length]);
      crownTopIM.setColorAt(i, tPal[(i + 2) % tPal.length]);
    });
    grp.add(trunkIM, crownLowIM, crownTopIM);

    scene.add(grp);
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
    buildLandmarks
  };
}
