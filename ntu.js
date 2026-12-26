import * as THREE from 'three';

// 台灣大學大獎賽 (National Taiwan University Grand Prix) v5 — 1:1 Real OSM Street Circuit (6.225 km, Counter-Clockwise)
// Route: 基隆路 SE 主賽道 → 敦化南路 → 和平東路 → 復興南路(文湖線下) → 辛亥路 → 新生南路 → 台大大門 → 椰林大道 → 振興草坪南側(衛生保健中心前) → 舟山路(生態池/小木屋/鹿鳴堂/大考中心) → 公館羅斯福路 → 基隆路
// Sculpted 3D Architectural Hero Landmarks + 460 Grounded OSM Buildings with Rooftop Parapets
const rawCoords = [[121.542199,25.015215],[121.542643,25.015582],[121.543087,25.015949],[121.543531,25.016316],[121.543975,25.016684],[121.544419,25.017051],[121.544862,25.017418],[121.545306,25.017786],[121.54575,25.018153],[121.546194,25.01852],[121.546638,25.018888],[121.547082,25.019255],[121.547526,25.019622],[121.547969,25.01999],[121.548413,25.020357],[121.548857,25.020724],[121.548703,25.021059],[121.548689,25.021233],[121.548687,25.021499],[121.548687,25.022687],[121.548707,25.024368],[121.548708,25.024516],[121.548477,25.024527],[121.54832,25.024536],[121.547894,25.024562],[121.547447,25.02459],[121.54671,25.024637],[121.546233,25.024663],[121.545256,25.024718],[121.545104,25.024726],[121.544751,25.024746],[121.543967,25.02479],[121.543601,25.024811],[121.543476,25.024721],[121.543456,25.023572],[121.543444,25.022942],[121.543439,25.022667],[121.543434,25.022412],[121.543428,25.02208],[121.543419,25.021587],[121.543413,25.021327],[121.543203,25.021334],[121.541166,25.021398],[121.539701,25.021443],[121.53945,25.021459],[121.539202,25.021505],[121.538953,25.021593],[121.538745,25.021696],[121.538379,25.021912],[121.538189,25.02214],[121.538042,25.022333],[121.537972,25.022468],[121.537659,25.022505],[121.53734,25.022404],[121.537022,25.02233],[121.536698,25.022282],[121.536412,25.022269],[121.536146,25.022264],[121.535807,25.022258],[121.535317,25.022248],[121.534632,25.022246],[121.534481,25.022244],[121.534444,25.022066],[121.53439,25.021798],[121.53435,25.021604],[121.534228,25.021013],[121.534198,25.020867],[121.534109,25.020436],[121.533855,25.019197],[121.533756,25.018712],[121.533682,25.018363],[121.533608,25.018013],[121.533473,25.01735],[121.53341,25.017005],[121.533494,25.016887],[121.533639,25.01686],[121.533756,25.016948],[121.533903,25.01709],[121.534051,25.017122],[121.534175,25.017224],[121.534482,25.017258],[121.534728,25.017261],[121.535144,25.017267],[121.535313,25.017269],[121.535484,25.017271],[121.535898,25.017277],[121.536528,25.017286],[121.536691,25.017288],[121.536849,25.01729],[121.537012,25.017292],[121.537642,25.017301],[121.538122,25.017307],[121.538315,25.01731],[121.538514,25.017313],[121.538976,25.017319],[121.53914,25.01715],[121.53934,25.017085],[121.5396,25.017085],[121.53988,25.01708],[121.54007,25.01696],[121.54014,25.01673],[121.540164,25.016474],[121.539923,25.016374],[121.539621,25.016278],[121.539299,25.016154],[121.539162,25.016095],[121.538064,25.015653],[121.537926,25.0156],[121.537568,25.015456],[121.53728,25.015334],[121.537144,25.015276],[121.537005,25.015218],[121.536766,25.015118],[121.536429,25.01498],[121.536301,25.014928],[121.535717,25.014698],[121.535395,25.01455],[121.5352,25.014487],[121.534881,25.014366],[121.534773,25.014236],[121.535003,25.014012],[121.535153,25.013869],[121.535272,25.013748],[121.535473,25.013546],[121.535654,25.013366],[121.535831,25.013166],[121.535991,25.012976],[121.536258,25.01258],[121.536466,25.012226],[121.536558,25.012058],[121.536649,25.01189],[121.536713,25.01177],[121.5368,25.011614],[121.536891,25.011431],[121.536986,25.011238],[121.537317,25.011174],[121.537761,25.011541],[121.538205,25.011909],[121.538649,25.012276],[121.539092,25.012643],[121.539536,25.013011],[121.53998,25.013378],[121.540424,25.013745],[121.540868,25.014113],[121.541312,25.01448],[121.541756,25.014847]];

const trackConfig = {
  id: 'ntu',
  name: '台灣大學大獎賽 NTU GP',
  sectors: [0.340, 0.650],
  straightZones: [
    [0.000, 0.145], // 基隆路四～三段（起跑直道貼台科大＆長興7-11）
    [0.245, 0.312], // 和平東路二段（國北教前衝向科技大樓）
    [0.405, 0.515], // 辛亥路二段（社科圖・天數館衝向新體）
    [0.642, 0.695], // 椰林大道（穿過台大大門直衝總圖！）
    [0.935, 1.000]  // 公館路口出彎回基隆路衝線
  ],
  road: {
    totalWidth: 13.6,
    kerbStart: 5.7,
    roadEdge: 6.8,
    tileLength: 16
  },
  theme: {
    isNight: false,
    isStreet: true,
    exposure: 1.08,
    skyColor: 0x5aa8ee,
    fogColor: 0xcbe4f7,
    fogNear: 420,
    fogFar: 2200,
    asphaltColor: '#3a404a',
    kerbA: '#dc2626',
    kerbB: '#f8fafc',
    grassColor: 0x457b3b,
    forestColor: 0x2e5e29,
    ridgeColor: 0x508444,
    runoffGrass: 0x477d3d,
    runoffAsphalt: 0x3b424d,
    runoffStripA: 0xdc2626,
    runoffStripB: 0x2563eb,
    runoffGravel: 0xc4bca8,
    treePalette: [0x2a6630, 0x347838, 0x1f5224, 0x3f843f]
  },
  terrain: {
    size: 4600,
    baseRise: 2.0,
    waveAmp1: 1.5,
    waveAmp2: 0.7,
    waveAmp3: 0.3,
    hasTrees: false
  },
  // 基隆路高架橋下 P 房（位於左側 Pit Lane 與右側主賽道正中央、高架橋正下方！）
  pitBuilding: { sCenter: 0.48, side: 1, length: 185, depth: 9.2, height: 5.0, garages: 10, gapFromEdge: 0.7 },
  // 基隆路西北側車道維修道（Pit Lane on LEFT/NW carriageway, ~580m, 80 km/h limit）
  pitLane: {
    side: -1,
    width: 11.2,
    speedLimitKmh: 80,
    boxLat: 2.2,
    fastLineLat: -1.0,
    entryOpenStartT: 0.960,
    entryOpenEndT: 0.056,
    exitOpenStartT: 0.056,
    exitOpenEndT: 0.056,
    entryMergeT: [0.954, 0.966],
    exitMergeT: [0.050, 0.062],
    pitEntrySpawnT: 0.946,
    keyS: {
      outerWallStart: 0.055,
      outerWallEnd: 0.945,
      innerWallStart: 0.105,
      innerWallEnd: 0.895,
      limitStart: 0.210,
      bldgStart: 0.320,
      boxCenter: 0.480,
      bldgEnd: 0.640,
      limitEnd: 0.770
    }
  },
  grid: {
    count: 20,
    startBackM: 14,
    spacingM: 8,
    latOffset: 2.6,
    poleSide: 1
  },
  cornerSpawns: [
    { name: '🏁 基隆路起跑線 (橋下P房)', t: 0.992 },
    { name: 'T1 基隆路×敦化南路',        t: 0.155 },
    { name: 'T2 和平東路 (國北教前)',     t: 0.235 },
    { name: 'T3 科技大樓站 (文湖線下)',   t: 0.312 },
    { name: 'T4 台大後門→辛亥路(天數館)', t: 0.382 },
    { name: 'T5 新體前→新生南路',         t: 0.530 },
    { name: 'T6 台大大門→椰林大道',       t: 0.610 },
    { name: 'T7 振興草坪 / 保健中心 / 總圖', t: 0.692 },
    { name: 'T8 舟山路 (生態池/小木屋/鹿鳴堂)', t: 0.742 },
    { name: 'T9 公館捷運站 / 台大二活',   t: 0.845 },
    { name: 'T10 公館路口 (已拆圓環)',    t: 0.905 }
  ],
  grandstands: [
    { name: '台科大主看台', t: 0.005, side: 1, length: 120, extra: 9, color: 'red' },
    { name: '新體北側看台', t: 0.525, side: 1, length: 70,  extra: 8, color: 'gold' }
  ]
};

function getElevation(t) {
  const w = ((t % 1) + 1) % 1;
  return 0.6 * Math.sin(w * Math.PI * 2) + 0.35 * Math.cos(w * Math.PI * 4);
}

const runoffZones = [
  [0.165, 0.195, 11.5, 13.5, 1, 1],
  [0.715, 0.745, 10.5, 10.5, 0, 0],
  [0.910, 0.940, 11.5, 14.0, 1, 1]
];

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

  const sigmaM = 6.0;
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

  const sCum = new Float64Array(M + 1);
  for (let i = 1; i <= M; i++) {
    sCum[i] = sCum[i - 1] + Math.hypot(sx[i] - sx[i - 1], sz[i] - sz[i - 1]);
  }
  const totalCurveLen = sCum[M];
  const lutSize = 4000;
  const ds = totalCurveLen / lutSize;

  const lutPos = new Array(lutSize);
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity, minZ = Infinity, maxZ = -Infinity;
  let ptr = 0;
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

  const baseWall = 8.4;
  const rawLeftWall = new Float32Array(lutSize).fill(baseWall);
  const rawRightWall = new Float32Array(lutSize).fill(baseWall);
  const lutLeftSurf = new Uint8Array(lutSize);
  const lutRightSurf = new Uint8Array(lutSize);

  for (let k = 0; k < lutSize; k++) {
    const t = k / lutSize;
    const sk = lutSignedKappa[k];
    const extra = Math.min(2.6, Math.abs(sk) * 160);
    if (sk > 0.004) rawLeftWall[k] = Math.max(rawLeftWall[k], baseWall + extra);
    if (sk < -0.004) rawRightWall[k] = Math.max(rawRightWall[k], baseWall + extra);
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

  for (let k = 0; k < lutSize; k++) {
    const sk = lutSignedKappa[k];
    const absK = Math.abs(sk);
    if (absK > 0.025) {
      const safeInner = Math.max(7.2, 0.70 / absK);
      if (sk > 0) lutRightWall[k] = Math.min(lutRightWall[k], safeInner);
      else lutLeftWall[k] = Math.min(lutLeftWall[k], safeInner);
    }
  }

  const adaptiveIndices = [0];
  let lastIdx = 0, accumAngle = 0;
  for (let k = 1; k < lutSize; k++) {
    const tk = k / lutSize;
    const inSeam = (tk >= 0.955 && tk <= 0.966) || (tk >= 0.050 && tk <= 0.062);
    accumAngle += Math.acos(Math.max(-1, Math.min(1, lutTan[k - 1].dot(lutTan[k]))));
    const distSince = (k - lastIdx) * ds;
    if (inSeam || distSince >= 15 || (accumAngle >= 0.020 && distSince >= 2.8)) {
      adaptiveIndices.push(k); lastIdx = k; accumAngle = 0;
    }
  }
  adaptiveIndices.push(0);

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
      [tPt(0.955,  -5.8), 0.20, 1.80],
      [tPt(0.961, -10.5), 3.00, 3.00],
      [tPt(0.968, -17.5), 4.20, 4.20],
      [sfPt(-140.0, -25.5), 5.40, 5.60],
      [sfPt( -80.0, -25.5), 5.40, 5.60],
      [sfPt(  20.0, -25.5), 5.40, 5.60],
      [sfPt( 120.0, -25.5), 5.40, 5.60],
      [sfPt( 205.0, -25.5), 5.40, 5.60],
      [tPt(0.044, -17.5), 4.20, 4.20],
      [tPt(0.052, -10.5), 3.00, 3.00],
      [tPt(0.060,  -5.8), 0.20, 1.80]
    ];

    const ctrlPos = ctrlSpec.map(c => c[0]);
    const pCurve = new THREE.CatmullRomCurve3(ctrlPos, false, 'centripetal');
    const denseN = 1200;
    const densePts = pCurve.getPoints(denseN);
    const pCum = new Float64Array(denseN + 1);
    for (let i = 1; i <= denseN; i++) pCum[i] = pCum[i - 1] + densePts[i].distanceTo(densePts[i - 1]);
    const pitLen = pCum[denseN];

    const N = 260;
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
  // High-Craft Procedural Architectural Textures (No cheap photo-slapped boxes!)
  // =========================================================================
  function makeDetailedFacadeTex(baseCol, winCol, trimCol, cols, rows, style = 'campus') {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = baseCol; ctx.fillRect(0, 0, 256, 256);
    // Subtle masonry / concrete panel texture lines
    ctx.fillStyle = 'rgba(0,0,0,0.06)';
    for (let y = 0; y < 256; y += 8) ctx.fillRect(0, y, 256, 1.5);
    const pw = 256 / cols, ph = 256 / rows;
    for (let r = 0; r < rows; r++) {
      // Floor slab cornice band
      ctx.fillStyle = trimCol;
      ctx.fillRect(0, r * ph, 256, Math.max(3, ph * 0.14));
      for (let cl = 0; cl < cols; cl++) {
        const wx = cl * pw + pw * 0.14, wy = r * ph + ph * 0.24;
        const ww = pw * 0.72, wh = ph * 0.56;
        // Recessed shadow frame
        ctx.fillStyle = 'rgba(15,23,42,0.45)';
        ctx.fillRect(wx - 2, wy - 2, ww + 4, wh + 4);
        // Glass pane with sky reflection gradient
        const g = ctx.createLinearGradient(wx, wy, wx, wy + wh);
        g.addColorStop(0, winCol);
        g.addColorStop(0.55, style === 'glass' ? '#38bdf8' : '#334155');
        g.addColorStop(1, '#0f172a');
        ctx.fillStyle = g;
        ctx.fillRect(wx, wy, ww, wh);
        // Mullion divider
        ctx.fillStyle = trimCol;
        ctx.fillRect(wx + ww * 0.48, wy, 2, wh);
        // Window sill
        ctx.fillRect(wx - 2, wy + wh, ww + 4, 3);
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.RepeatWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  // 十三溝紅磚 (NTU iconic 13-groove terracotta brick texture)
  function makeBrickTex(base = '#9e422e', groove = '#7c2f20') {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = base; ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 16) {
      ctx.fillStyle = groove; ctx.fillRect(0, y, 256, 2);
      ctx.fillStyle = 'rgba(255,220,190,0.08)'; ctx.fillRect(0, y + 3, 256, 2);
      const off = (y % 32 === 0) ? 0 : 16;
      for (let x = off; x < 256; x += 32) {
        ctx.fillStyle = groove; ctx.fillRect(x, y, 2, 16);
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3, 2);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function makeWoodPlankTex() {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#8b5a2b'; ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 22) {
      ctx.fillStyle = (y % 44 === 0) ? '#7a4b21' : '#996433';
      ctx.fillRect(0, y, 256, 20);
      ctx.fillStyle = '#4a2b10';
      ctx.fillRect(0, y + 20, 256, 2);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.RepeatWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function makeSignTex(title, sub = '', bg = '#0f6a3b', border = '#ffffff') {
    const c = document.createElement('canvas'); c.width = 512; c.height = 160;
    const ctx = c.getContext('2d');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, 512, 160);
    ctx.strokeStyle = border; ctx.lineWidth = 10; ctx.strokeRect(8, 8, 496, 144);
    ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = '900 54px -apple-system, "PingFang TC", sans-serif';
    ctx.fillText(title, 256, sub ? 66 : 82);
    if (sub) {
      ctx.font = '700 28px -apple-system, sans-serif';
      ctx.fillStyle = '#fde047';
      ctx.fillText(sub, 256, 118);
    }
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  const signFrameMat = new THREE.MeshLambertMaterial({ color: 0x1e293b });
  function makeSignBoard(w, h, title, sub = '', bg = '#0f6a3b', border = '#ffffff') {
    const faceMat = new THREE.MeshBasicMaterial({ map: makeSignTex(title, sub, bg, border) });
    return new THREE.Mesh(
      new THREE.BoxGeometry(w, h, 0.22),
      [signFrameMat, signFrameMat, signFrameMat, signFrameMat, faceMat, faceMat]
    );
  }

  function make711Tex() {
    const c = document.createElement('canvas'); c.width = 512; c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, 512, 128);
    ctx.fillStyle = '#f97316'; ctx.fillRect(0, 12, 512, 24);
    ctx.fillStyle = '#16a34a'; ctx.fillRect(0, 44, 512, 34);
    ctx.fillStyle = '#dc2626'; ctx.fillRect(0, 86, 512, 24);
    ctx.fillStyle = '#ffffff'; ctx.font = '900 32px sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('7-ELEVEN 長興門市', 256, 61);
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function makeAwningTex() {
    const c = document.createElement('canvas'); c.width = 256; c.height = 64;
    const ctx = c.getContext('2d');
    for (let x = 0; x < 256; x += 32) {
      ctx.fillStyle = (x % 64 === 0) ? '#b91c1c' : '#fef3c7';
      ctx.fillRect(x, 0, 32, 64);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping; tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function makePalmFrondTex() {
    const c = document.createElement('canvas'); c.width = 256; c.height = 512;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, 256, 512);
    ctx.strokeStyle = '#3f7d20'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(128, 510); ctx.lineTo(128, 16); ctx.stroke();
    const pairs = 32;
    for (let i = 0; i < pairs; i++) {
      const f = i / (pairs - 1);
      const y = 486 - f * 462;
      const env = Math.sin(Math.pow(f, 0.65) * Math.PI);
      const len = 18 + env * 106;
      const droop = 18 + (1 - f) * 24;
      for (const s of [-1, 1]) {
        ctx.fillStyle = (i % 3 === 0) ? '#2d6a2e' : ((i % 3 === 1) ? '#3b7d31' : '#1e5423');
        ctx.beginPath();
        ctx.moveTo(128, y);
        ctx.quadraticCurveTo(128 + s * len * 0.55, y - 10, 128 + s * len, y + droop);
        ctx.quadraticCurveTo(128 + s * len * 0.52, y + 6, 128, y + 7);
        ctx.closePath();
        ctx.fill();
      }
    }
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function createArchedFrondGeo() {
    const segs = 6, len = 4.6, halfW = 1.15;
    const pos = [], uvs = [], idx = [];
    for (let i = 0; i <= segs; i++) {
      const f = i / segs;
      const z = f * len;
      const yMid = Math.sin(f * Math.PI * 0.86) * 1.15 - f * f * 1.45;
      const w = halfW * (0.35 + 0.65 * Math.sin(Math.pow(f, 0.6) * Math.PI * 0.92));
      const yEdge = yMid - 0.18 * (0.4 + f);
      pos.push(-w, yEdge, z,  0, yMid, z,  w, yEdge, z);
      uvs.push(0, f,  0.5, f,  1, f);
      if (i < segs) {
        const b = i * 3;
        idx.push(b, b + 1, b + 3,  b + 1, b + 4, b + 3);
        idx.push(b + 1, b + 2, b + 4,  b + 2, b + 5, b + 4);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    return geo;
  }

  function makePalmTrunkTex() {
    const c = document.createElement('canvas'); c.width = 64; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#a8a29e'; ctx.fillRect(0, 0, 64, 256);
    for (let y = 0; y < 256; y += 10) {
      ctx.fillStyle = (y % 20 === 0) ? 'rgba(68,64,60,0.32)' : 'rgba(245,245,244,0.22)';
      ctx.fillRect(0, y, 64, 3);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.RepeatWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  // Helper to add a fluffy multi-cluster leafy campus tree (Camphor / Banyan)
  function addCampusTree(parent, x, y, z, scale = 1.0) {
    const t = new THREE.Group();
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24 * scale, 0.40 * scale, 3.4 * scale, 6),
      new THREE.MeshLambertMaterial({ color: 0x5c4033 })
    );
    trunk.position.y = 1.7 * scale;
    const leafMat1 = new THREE.MeshLambertMaterial({ color: 0x2d6a30 });
    const leafMat2 = new THREE.MeshLambertMaterial({ color: 0x3a7d39 });
    const c1 = new THREE.Mesh(new THREE.DodecahedronGeometry(2.6 * scale, 1), leafMat1); c1.position.set(0, 4.4 * scale, 0);
    const c2 = new THREE.Mesh(new THREE.DodecahedronGeometry(2.0 * scale, 1), leafMat2); c2.position.set(1.3 * scale, 3.8 * scale, 0.9 * scale);
    const c3 = new THREE.Mesh(new THREE.DodecahedronGeometry(1.9 * scale, 1), leafMat1); c3.position.set(-1.2 * scale, 3.9 * scale, -0.8 * scale);
    t.add(trunk, c1, c2, c3);
    t.position.set(x, y, z);
    parent.add(t);
  }

  function buildLandmarks(scene) {
    const grp = new THREE.Group();
    const dm = new THREE.Object3D();

    // Shared architectural materials
    const concMat = new THREE.MeshLambertMaterial({ color: 0xb8c0cc });
    const darkConcMat = new THREE.MeshLambertMaterial({ color: 0x737d8c });
    const stoneTrimMat = new THREE.MeshLambertMaterial({ color: 0xd8d0c0 });
    const brick13Mat = new THREE.MeshLambertMaterial({ map: makeBrickTex('#9e422e', '#6f291c') });
    const khaki13Mat = new THREE.MeshLambertMaterial({ map: makeBrickTex('#b99768', '#8d6e45') });
    const roofTileMat = new THREE.MeshLambertMaterial({ color: 0x6f2818 });
    const roofGreenMat = new THREE.MeshLambertMaterial({ color: 0x1e5a3e });
    const creamWallMat = new THREE.MeshLambertMaterial({ color: 0xe8e2d5 });
    const whiteMat = new THREE.MeshLambertMaterial({ color: 0xf4f6f8 });
    const darkGlassMat = new THREE.MeshStandardMaterial({ color: 0x16293d, metalness: 0.55, roughness: 0.22 });
    const blueGlassMat = new THREE.MeshStandardMaterial({ color: 0x2574a9, metalness: 0.48, roughness: 0.20 });
    const clearGlassMat = new THREE.MeshStandardMaterial({ color: 0x7dd3fc, metalness: 0.35, roughness: 0.15, transparent: true, opacity: 0.42 });
    const woodMat = new THREE.MeshLambertMaterial({ map: makeWoodPlankTex() });
    const warmGlowMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });

    // 1. 460 Grounded Real OSM Surrounding Buildings + Rooftop Parapets & Penthouses (Zero FPS hit!)
    const osmBldgs = [[-82.2,553.6,75.7,72.6,39.6,-0.823,1,0.1],[827.0,-455.7,48.7,53.4,65.0,-1.579,1,0.34],[-453.2,-424.7,90.6,37.5,46.2,0.01,1,0.42],[280.5,239.6,80.2,49.9,32.0,-0.95,1,0.43],[112.0,-302.0,168.7,26.2,26.4,3.126,1,0.43],[-729.4,-433.5,40.8,42.2,65.0,1.43,1,0.27],[104.2,520.9,89.3,85.5,14.5,-2.385,2,0.25],[-430.4,-559.7,31.8,54.7,59.4,1.574,1,0.44],[-684.8,415.0,75.9,26.7,49.5,2.333,1,-0.75],[121.7,104.0,178.7,36.9,14.5,0.408,2,0.42],[705.4,-580.4,49.3,28.6,62.7,1.566,1,0.3],[-452.3,555.3,76.8,31.6,36.3,-0.923,1,-0.54],[274.1,-890.7,49.3,31.2,56.1,1.556,1,0.28],[-373.3,-377.8,76.3,45.6,24.7,0.011,2,0.47],[-39.4,-435.6,50.7,23.8,65.0,2.535,1,0.46],[330.6,-270.2,71.8,45.0,24.0,-0.641,2,0.39],[-282.5,21.1,112.5,45.8,14.5,0.015,2,-0.81],[38.1,-423.6,30.0,36.6,65.0,-1.602,1,0.45],[711.8,-816.5,39.3,31.3,57.0,-0.052,1,0.26],[-624.1,594.2,79.3,35.7,24.7,-0.772,2,-0.61],[714.3,-427.0,32.8,31.9,65.0,-0.005,1,0.35],[120.0,-749.7,91.3,30.7,24.0,2.994,1,0.29],[-220.1,665.3,64.3,42.9,24.0,-2.439,2,-0.08],[691.8,-470.9,32.4,30.8,65.0,-0.012,1,0.33],[-354.1,202.1,83.0,32.5,24.0,0.013,0,-0.94],[-748.0,-600.3,44.9,53.6,24.7,3.039,2,0.31],[-529.3,194.2,93.2,34.3,18.0,0.014,2,-0.59],[714.5,-370.5,33.0,32.5,52.8,-1.57,1,0.36],[622.8,-317.0,46.2,17.5,65.0,-2.41,1,0.42],[713.4,-627.9,32.2,25.8,62.7,-1.577,1,0.29],[911.8,-688.5,29.1,33.8,52.8,3.081,1,0.28],[327.0,-695.8,45.6,41.9,26.4,-0.07,1,0.27],[446.7,-881.7,30.9,26.0,62.7,-0.082,1,0.25],[-429.4,540.1,69.0,50.0,14.5,-0.923,0,-0.54],[-44.2,-415.3,59.0,12.7,65.0,-0.032,1,0.46],[310.4,-410.2,57.4,37.9,22.0,2.914,1,0.38],[830.7,-558.9,39.1,23.1,52.8,-0.005,1,0.31],[271.2,-293.6,57.7,56.5,14.5,-1.576,2,0.39],[172.6,326.5,78.1,25.2,24.0,-0.816,1,0.37],[511.5,-874.9,31.1,26.6,56.1,3.068,1,0.25],[-476.8,730.3,44.9,46.5,22.0,-2.684,3,-0.38],[-405.4,358.3,64.3,48.8,14.5,-3.119,0,-0.9],[-246.1,-321.3,113.1,27.4,14.5,-3.123,2,0.48],[-297.9,-19.8,112.5,26.8,14.5,-3.127,0,-0.79],[826.9,-705.5,46.1,17.8,52.8,-0.06,1,0.27],[-802.7,-68.0,53.6,26.8,30.0,-0.091,1,-0.09],[620.9,-818.2,70.9,24.9,24.0,-0.058,2,0.25],[-710.6,-601.6,54.4,47.5,16.3,0.246,2,0.31],[480.4,-877.7,28.6,26.1,56.1,-0.074,1,0.25],[-252.2,710.1,60.1,27.7,24.7,0.03,2,-0.14],[805.6,-155.9,163.7,18.6,13.0,2.438,2,0.41],[-403.6,-603.1,31.4,38.1,33.0,3.132,1,0.45],[-533.7,137.0,46.1,92.7,9.0,1.585,0,-0.58],[321.0,18.0,69.5,38.0,14.5,0.747,2,0.47],[-760.1,335.9,33.2,29.1,39.6,0.819,1,-0.76],[249.2,72.3,48.8,59.2,13.2,2.471,2,0.46],[-160.0,629.1,56.8,29.1,22.0,0.031,1,-0.01],[-483.8,-553.3,34.6,47.7,21.9,1.585,2,0.41],[-289.5,-565.8,56.0,63.6,9.9,3.125,2,0.46],[432.8,132.9,44.4,48.0,16.5,-0.662,2,0.47],[-669.7,255.9,70.7,29.7,16.5,0.025,2,-0.78],[217.3,417.6,61.6,38.5,14.5,-2.386,2,0.35],[-428.0,417.7,65.7,39.9,13.0,1.424,2,-0.88],[385.3,-678.7,49.3,29.8,23.1,3.091,0,0.26],[-311.4,782.4,50.9,26.8,24.7,-1.561,2,-0.25],[-443.4,806.2,40.7,22.6,36.3,0.222,1,-0.33],[445.0,47.6,40.9,49.2,16.5,2.315,2,0.48],[-355.7,124.8,86.8,25.9,14.5,0.014,0,-0.75],[597.2,6.0,74.3,18.2,24.0,2.336,2,0.47],[-4.7,529.8,56.0,23.7,24.0,-2.384,0,0.17],[869.8,-686.1,30.6,19.6,52.8,1.498,1,0.28],[408.6,105.8,43.7,43.6,16.5,-2.233,2,0.47],[-394.6,439.2,46.3,27.8,24.0,-1.718,2,-0.89],[-480.4,504.5,56.7,28.4,19.1,-2.294,3,-0.59],[-550.9,439.4,76.4,30.7,13.0,-0.808,2,-0.69],[441.1,-670.5,52.6,35.1,16.5,3.077,2,0.25],[-897.8,3.9,44.0,18.9,36.0,-1.666,1,-0.19],[-443.1,-61.5,80.1,22.6,16.5,-3.124,0,-0.67],[719.0,-503.8,54.4,24.8,22.0,1.565,3,0.32],[479.7,87.7,42.2,41.7,16.5,2.315,2,0.48],[-678.1,223.4,68.1,25.3,16.5,-3.116,2,-0.32],[554.1,-214.4,44.2,29.2,22.0,2.34,0,0.45],[188.5,-879.5,39.4,35.4,19.8,3.127,2,0.28],[-589.4,243.9,55.7,29.9,16.5,-3.128,2,-0.84],[261.6,-644.9,43.2,28.6,21.9,-1.583,2,0.31],[53.1,466.5,84.5,13.3,24.0,0.755,2,0.25],[129.1,-811.1,39.5,18.4,36.3,-0.149,1,0.29],[38.0,506.7,55.6,18.9,24.7,-0.816,2,0.21],[-522.4,389.6,92.7,21.5,13.0,0.424,2,-0.84],[-167.3,-25.7,32.6,60.1,13.0,1.585,2,-0.85],[637.6,-772.7,43.9,24.0,24.0,3.09,2,0.25],[-825.5,-27.8,23.9,50.3,21.0,3.075,2,-0.14],[-87.6,-283.5,71.2,24.4,14.5,-0.03,2,0.47],[-125.6,-320.6,71.3,23.3,14.5,3.137,2,0.47],[821.4,-795.9,38.3,38.4,16.3,-1.572,2,0.27],[201.8,278.4,36.7,45.0,14.5,0.615,2,0.4],[-796.7,-19.4,52.3,21.5,21.0,1.389,2,-0.14],[384.7,-657.6,49.0,20.6,23.1,-0.062,2,0.26],[495.8,-640.3,67.0,20.9,16.5,3.066,2,0.25],[-172.0,-280.8,54.4,28.9,14.5,3.127,2,0.48],[-771.6,-439.1,44.8,33.0,15.0,-3.06,2,0.27],[132.3,187.9,54.5,40.9,9.9,0.752,2,0.4],[-890.5,84.7,27.8,21.8,36.0,-2.384,1,-0.27],[-643.4,133.3,89.4,24.6,9.9,-3.126,0,-0.46],[83.6,-696.1,91.3,14.3,16.5,2.986,2,0.3],[592.2,-613.1,40.5,20.0,26.4,-0.04,1,0.25],[94.9,-710.4,91.2,14.0,16.5,-0.154,2,0.29],[-364.0,163.2,80.9,39.3,6.6,-3.127,0,-0.74],[638.5,-610.8,38.2,20.8,26.4,-0.049,1,0.26],[683.2,-613.8,71.9,12.6,23.1,-1.596,2,0.29],[205.3,373.2,35.0,16.3,36.3,-0.878,1,0.37],[138.3,-436.5,54.2,17.4,21.9,-0.026,2,0.42],[99.6,236.5,41.1,19.0,26.4,-2.491,0,0.38],[-795.4,-301.5,36.6,30.5,18.0,-1.649,2,0.15],[199.8,-579.1,89.4,16.8,13.2,1.559,2,0.33],[-245.4,337.3,39.0,35.0,14.5,0.649,2,-0.95],[-43.4,609.9,81.2,16.6,14.5,0.754,2,0.1],[-867.7,-54.8,44.8,20.7,21.0,-0.095,2,-0.12],[716.4,-337.2,36.1,24.5,21.9,1.559,3,0.37],[-864.4,-23.4,32.2,28.4,21.0,-1.654,2,-0.15],[520.4,-610.3,44.4,26.1,16.5,-0.061,2,0.25],[629.8,-405.9,39.5,24.4,19.8,-2.377,2,0.35],[205.6,-666.6,32.2,14.7,39.6,1.555,1,0.31],[-287.1,336.6,32.4,26.1,22.0,-2.51,1,-0.94],[-191.1,153.4,56.4,22.2,14.5,0.013,2,-0.95],[546.3,-874.0,31.2,26.4,21.9,-0.061,2,0.25],[-779.3,-258.6,32.3,30.8,18.0,-1.651,2,0.11],[-380.4,-418.0,34.9,35.0,14.5,3.135,2,0.44],[880.1,-477.9,58.1,15.8,19.1,-2.371,2,0.33],[-444.7,-603.1,23.7,36.9,19.8,0.008,2,0.44],[-170.3,17.4,36.0,32.9,14.5,-3.131,2,-0.85],[-583.9,570.8,34.6,22.4,22.0,-1.017,3,-0.61],[254.6,-588.6,64.1,16.1,16.5,-1.585,2,0.33],[-189.8,457.9,40.0,17.7,24.0,0.642,2,0.09],[296.6,-491.1,72.9,17.2,13.5,-1.634,2,0.36],[-447.7,-369.5,34.5,33.7,14.5,-3.124,2,0.42],[494.7,-677.9,32.3,19.1,26.4,3.085,1,0.25],[-870.3,12.4,31.8,28.3,18.0,1.482,2,-0.19],[636.0,-523.7,36.2,27.2,16.3,3.091,2,0.32],[194.0,-739.9,32.7,21.9,22.0,2.99,1,0.29],[332.3,-895.2,28.1,25.4,21.9,-0.059,2,0.27],[-307.4,868.0,26.1,25.8,23.1,-2.439,2,-0.29],[265.0,-814.4,23.5,16.7,39.6,-1.588,1,0.28],[-533.2,169.8,91.2,18.6,9.0,-3.128,0,-0.58],[437.4,-647.1,38.3,23.7,16.5,-0.065,2,0.25],[-127.4,-449.0,45.3,20.0,16.5,2.524,2,0.48],[115.6,133.3,164.8,20.0,4.5,-2.734,2,0.41],[-508.6,-1.1,46.8,31.5,9.9,-1.556,0,-0.61],[482.9,-132.8,42.3,15.7,21.9,2.327,2,0.47],[361.0,-786.4,35.2,17.1,24.0,-0.053,3,0.26],[198.5,-809.1,30.2,21.5,22.0,1.544,3,0.28],[715.6,-776.1,42.3,24.6,13.5,1.551,2,0.26],[-132.6,385.6,49.6,19.5,14.5,0.665,2,0.17],[817.8,-756.6,40.3,25.7,13.5,3.095,2,0.27],[-779.0,-346.8,36.4,31.3,12.0,-2.93,2,0.19],[909.1,-643.0,20.7,30.1,21.9,-1.646,2,0.29],[-903.7,59.1,47.5,31.6,9.0,-2.41,2,-0.25],[-151.5,332.5,73.6,9.6,19.1,-0.924,2,-0.95],[-433.3,852.7,30.7,13.2,33.0,-1.345,1,-0.32],[50.6,439.1,34.8,28.3,13.5,0.756,2,0.26],[-1.9,204.7,56.2,23.7,9.9,0.308,2,-0.93],[-878.7,57.7,27.3,26.8,18.0,1.483,2,-0.24],[296.7,-600.2,49.6,20.3,13.0,1.527,2,0.32],[-576.7,342.0,21.3,36.9,16.5,-2.697,2,-0.82],[871.0,-257.3,98.5,10.0,13.0,0.834,2,0.39],[-877.0,-165.8,36.9,19.2,18.0,-1.656,2,0.0],[864.1,-384.3,26.5,21.8,22.0,0.72,3,0.36],[261.1,-792.8,22.6,14.2,39.6,-1.587,1,0.28],[-839.4,-260.9,33.7,19.0,19.8,-1.664,2,0.1],[-222.3,440.4,50.9,17.1,14.5,2.213,1,0.08],[693.6,-771.4,31.0,18.5,21.9,-1.624,2,0.26],[-819.3,-160.2,19.3,35.9,18.0,-0.078,2,0.01],[699.9,-312.4,18.8,28.6,23.1,-2.398,2,0.4],[-881.6,-121.2,36.5,18.9,18.0,-1.656,2,-0.05],[-510.3,-606.9,24.6,25.2,19.8,-0.003,2,0.4],[-829.6,24.1,48.0,42.3,6.0,3.055,2,-0.2],[-849.8,-163.3,18.8,35.7,18.0,3.052,2,0.0],[862.9,-495.6,57.9,15.3,13.5,-2.371,2,0.33],[-809.3,-255.4,34.5,17.5,19.8,-1.667,2,0.1],[536.1,-237.4,41.3,17.5,16.5,-2.372,2,0.45],[-727.1,363.7,20.0,12.9,46.2,0.786,1,-0.76],[266.7,362.0,23.5,112.4,4.5,-2.354,2,0.39],[448.4,-120.0,19.6,36.5,16.5,2.007,2,0.47],[199.6,-640.2,28.8,17.6,23.1,-0.016,2,0.31],[-752.4,-258.7,20.0,27.7,21.0,1.394,2,0.12],[-866.2,123.6,23.0,14.0,36.0,-2.392,1,-0.29],[-120.7,-489.6,26.0,20.2,21.9,-2.186,2,0.47],[372.8,-63.1,41.4,16.4,16.5,0.436,2,0.48],[421.2,-838.2,23.1,22.1,21.9,-0.051,2,0.26],[-274.1,-264.1,18.7,40.5,14.5,-1.55,2,0.48],[817.6,-839.7,25.6,17.1,24.7,-3.124,2,0.27],[313.2,-471.4,33.9,21.9,14.5,1.518,2,0.36],[94.9,-413.4,30.3,16.2,21.9,-0.031,2,0.43],[618.9,-647.3,33.4,16.8,19.1,-0.04,2,0.25],[144.0,-831.8,32.7,17.1,19.1,-0.226,2,0.28],[-848.9,122.0,26.0,15.2,27.0,-0.863,1,-0.29],[297.9,-555.7,34.4,21.3,14.5,1.535,2,0.34],[-848.9,-293.5,47.7,18.3,12.0,3.044,2,0.13],[-266.8,185.1,56.6,12.6,14.5,0.014,2,-0.95],[595.3,-768.9,20.3,12.6,39.6,1.511,1,0.25],[-176.9,-326.5,37.7,18.3,14.5,-1.6,2,0.48],[262.4,-702.6,54.6,18.3,9.9,-1.581,2,0.3],[207.0,-437.0,53.4,14.0,13.2,-1.584,2,0.38],[127.9,-418.6,41.6,17.8,13.2,-0.025,2,0.42],[358.2,-894.2,27.9,25.9,13.5,1.511,2,0.26],[611.1,-425.5,41.9,11.5,19.8,0.765,2,0.35],[337.7,-833.7,47.8,14.7,13.5,-0.073,2,0.27],[-881.3,191.9,18.0,13.3,39.6,-0.848,1,-0.3],[292.9,-29.9,30.9,12.4,24.7,0.087,2,0.48],[303.8,-784.3,15.5,15.2,39.6,-0.061,1,0.27],[383.8,-898.0,28.0,24.6,13.5,1.511,2,0.26],[845.3,-208.1,58.1,12.3,13.0,-0.737,2,0.39],[308.1,-876.2,23.4,15.9,24.7,-1.577,2,0.27],[-598.6,171.6,43.7,14.3,14.5,1.586,2,-0.51],[-268.5,354.6,24.0,25.8,14.5,0.639,2,-0.94],[445.0,-776.8,20.8,17.8,24.0,-0.015,2,0.25],[366.9,-99.4,35.9,15.0,16.5,-2.746,2,0.48],[-207.6,-462.6,21.8,17.6,23.1,-0.623,2,0.48],[7.1,-509.8,31.6,12.1,23.1,1.551,2,0.45],[-503.6,465.0,52.5,12.8,13.0,-2.979,2,-0.64],[-168.1,-428.5,25.4,25.4,13.5,-1.821,2,0.48],[-221.6,353.3,27.0,22.2,14.5,0.649,2,-0.95],[280.5,-835.0,22.4,11.7,33.0,-1.576,1,0.28],[626.9,-482.3,21.2,24.8,16.3,-1.127,2,0.33],[-478.4,831.0,34.2,24.9,9.9,-1.047,2,-0.33],[331.2,-63.2,29.8,17.1,16.5,-0.008,2,0.48],[-168.7,-515.9,15.6,32.3,16.5,0.953,2,0.48],[-778.9,-148.7,31.6,17.5,15.0,-1.63,2,0.0],[-550.8,626.7,23.9,18.0,19.1,-1.047,2,-0.53],[277.3,-792.0,21.1,20.3,19.1,-0.055,2,0.28],[138.5,-456.9,43.1,14.0,13.5,3.128,2,0.42],[-65.4,-457.9,19.6,15.7,26.4,-2.091,1,0.47],[-170.2,349.8,58.2,30.5,4.5,-0.925,2,-0.95],[906.8,-536.8,32.0,18.4,13.5,-2.337,2,0.31],[463.6,-780.2,26.2,12.1,24.7,1.517,2,0.25],[-627.7,645.7,28.3,11.0,24.7,2.395,2,-0.55],[388.7,-783.3,19.6,11.8,33.0,-1.627,1,0.26],[691.6,-527.4,32.0,14.6,16.3,-0.042,2,0.32],[-556.6,718.0,40.6,18.9,9.9,-0.714,1,-0.44],[-817.7,111.5,22.6,15.8,21.0,2.958,3,-0.28],[820.9,-245.4,45.1,12.7,13.0,-0.737,2,0.39],[-786.5,-225.0,26.5,18.7,15.0,-0.047,2,0.08],[-179.7,-531.9,30.8,11.0,21.9,-2.183,2,0.48],[377.1,-476.5,57.2,13.1,9.9,3.075,2,0.36],[834.7,-281.2,60.6,9.4,13.0,-2.308,2,0.39],[-50.5,588.8,24.9,22.0,13.5,-0.31,2,0.1],[196.9,-714.4,27.6,10.8,24.7,3.119,2,0.29],[-698.3,497.2,17.9,17.8,23.1,0.861,3,-0.74],[-499.4,250.3,35.1,34.8,6.0,-3.139,0,-0.88],[-198.3,-505.9,23.1,12.0,26.4,2.524,1,0.48],[859.2,-817.3,31.5,9.4,24.7,3.078,2,0.27],[323.2,-77.0,30.3,14.6,16.5,-3.101,2,0.48],[-733.6,348.4,14.9,12.2,39.6,2.312,1,-0.76],[-372.8,646.0,27.6,17.9,14.5,-0.865,2,-0.19],[-752.3,480.9,20.1,18.6,19.1,0.807,2,-0.75],[-870.0,35.0,22.2,15.3,21.0,-0.259,2,-0.22],[724.8,-864.1,27.5,10.5,24.7,-1.606,2,0.26],[-517.0,-550.0,23.2,13.3,23.1,-1.572,2,0.4],[-118.0,-418.4,21.4,14.2,23.1,3.107,2,0.47],[81.9,-553.0,17.3,16.3,24.7,-0.114,2,0.34],[-429.6,261.1,81.1,18.9,4.5,0.015,0,-0.91],[286.2,-45.6,30.0,16.9,13.5,-0.0,2,0.48],[-397.4,218.7,68.2,22.2,4.5,-1.556,2,-0.93],[-585.9,635.1,18.4,16.0,23.1,-1.064,2,-0.54],[357.7,232.1,40.0,37.5,4.5,1.699,2,0.45],[199.3,-411.6,17.5,20.1,19.1,-1.584,2,0.38],[-876.0,207.2,25.4,15.9,16.5,0.777,2,-0.3],[857.7,-607.8,37.5,13.0,13.5,-0.065,2,0.29],[721.8,-658.7,22.6,12.6,23.1,-3.128,2,0.28],[-445.2,378.7,36.8,12.3,14.5,-0.877,2,-0.88],[318.4,-786.1,16.5,10.0,39.6,-1.633,1,0.27],[579.4,-873.1,20.3,14.5,21.9,-1.626,2,0.25],[328.0,-731.9,38.0,17.1,9.9,-0.079,2,0.27],[-462.2,385.9,46.7,10.5,13.0,-0.959,2,-0.87],[595.1,-875.8,20.2,14.4,21.9,1.516,2,0.25],[-145.7,-420.0,17.9,26.2,13.5,1.539,2,0.48],[-740.0,-286.4,22.1,13.5,21.0,1.391,2,0.15],[692.2,-660.0,28.2,13.4,16.5,-0.012,2,0.26],[-191.8,-428.7,20.5,12.3,24.7,2.889,2,0.48],[148.9,-473.4,34.2,13.4,13.5,-0.023,2,0.36],[-276.2,512.4,42.1,32.6,4.5,-0.918,2,-0.02],[723.2,-681.7,17.9,15.6,22.0,1.558,3,0.28],[270.2,-602.8,28.7,12.9,16.5,-1.58,2,0.32],[484.0,143.4,28.0,13.2,16.5,-0.008,2,0.48],[657.7,-687.1,18.6,17.0,19.1,1.515,2,0.26],[-478.3,673.6,24.1,10.1,24.7,-1.112,2,-0.45],[-500.4,673.4,39.6,9.3,16.3,-1.064,2,-0.45],[371.7,-830.9,18.2,15.0,21.9,3.063,2,0.26],[-760.2,-217.3,28.6,17.4,12.0,3.038,2,0.07],[121.0,-474.4,19.9,13.7,21.9,-0.027,2,0.43],[-802.8,53.3,21.5,13.2,21.0,1.39,2,-0.23],[-145.1,-521.2,16.7,21.4,16.5,0.952,2,0.48],[-208.5,-440.4,17.7,14.9,21.9,-0.453,2,0.48],[782.6,-155.5,24.1,18.4,13.0,0.77,2,0.42],[-840.2,51.6,16.8,16.3,21.0,2.963,2,-0.23],[-638.4,554.6,18.6,12.5,24.7,2.241,2,-0.66],[-765.1,406.9,24.7,12.1,19.1,-0.613,2,-0.75],[-703.6,-15.0,40.8,15.5,9.0,-3.127,0,-0.13],[170.1,-809.6,21.5,20.0,13.2,-0.146,2,0.28],[-279.8,141.8,37.8,33.2,4.5,-1.557,2,-0.81],[-24.9,346.8,30.5,8.4,21.9,2.32,2,0.26],[-59.4,371.5,30.5,8.4,21.9,-0.822,2,0.23],[-71.1,382.6,30.5,8.4,21.9,-0.822,2,0.22],[-181.0,-490.9,19.0,14.9,19.8,2.523,2,0.48],[576.0,-770.9,21.3,19.4,13.5,1.52,2,0.25],[-488.2,296.0,41.4,29.9,4.5,-3.125,2,-0.88],[-223.6,-449.0,16.4,15.5,21.9,-0.531,2,0.48],[-157.7,-450.9,20.3,13.8,19.8,2.527,2,0.48],[136.6,-864.8,22.3,10.7,23.1,3.048,2,0.28],[-630.5,167.8,23.6,16.1,14.5,0.024,2,-0.47],[-738.0,-306.6,19.1,12.0,24.0,1.388,2,0.16],[-765.4,471.3,24.0,10.4,21.9,-2.29,2,-0.75],[-777.9,367.5,24.0,13.8,16.5,-2.307,2,-0.75],[815.8,-777.4,29.0,8.6,21.9,3.133,2,0.27],[-44.7,574.4,28.1,14.3,13.5,-2.394,2,0.12],[390.4,-800.0,16.0,15.4,21.9,3.061,2,0.26],[103.4,453.1,42.0,6.7,19.1,2.327,2,0.28],[354.2,-849.7,16.6,13.1,24.7,-0.085,2,0.26],[-917.7,174.5,20.2,16.3,16.3,0.718,2,-0.29],[-212.3,-494.3,17.8,13.0,23.1,0.948,2,0.48],[-608.2,-568.4,54.1,9.9,9.9,3.058,2,0.35],[-829.2,-120.1,26.9,16.4,12.0,1.472,2,-0.04],[702.1,-859.2,26.9,16.3,12.0,-1.583,2,0.26],[-892.6,-76.6,17.8,16.4,18.0,1.459,2,-0.1],[611.0,-706.3,17.2,12.3,24.7,3.068,2,0.25],[265.5,-852.9,18.8,16.8,16.5,-1.576,2,0.28],[-299.0,-297.7,32.6,35.1,4.5,1.591,1,0.48],[180.5,-408.1,15.5,15.1,21.9,1.55,2,0.41],[-758.1,393.3,25.7,9.1,21.9,-0.626,2,-0.75],[497.0,-772.2,15.9,13.0,24.7,1.488,2,0.25],[-822.5,-409.7,13.1,18.5,21.0,-1.685,2,0.24],[-199.1,320.8,32.0,10.8,14.5,0.647,2,-0.95],[-716.6,-62.3,38.3,19.8,6.6,1.586,3,-0.08],[-780.6,-95.4,21.7,19.2,12.0,1.389,2,-0.05],[837.0,-357.2,15.1,13.4,24.7,0.778,2,0.38],[479.1,-774.2,16.6,15.7,19.1,3.092,2,0.25],[-64.3,-531.2,31.1,12.1,13.2,2.515,2,0.47],[-822.0,55.7,17.5,18.9,15.0,1.386,2,-0.24],[-161.3,-477.6,15.4,13.0,24.7,0.621,2,0.48],[834.1,-676.3,26.9,13.9,13.2,-0.07,2,0.28],[363.3,-78.4,23.5,12.7,16.5,-2.709,2,0.48],[-799.6,-166.1,19.4,14.1,18.0,1.466,2,0.01],[-728.9,-352.6,16.6,14.1,21.0,1.394,2,0.21],[-807.9,-119.9,23.1,17.7,12.0,-0.036,2,-0.03],[-13.6,332.3,30.5,8.4,19.1,-0.822,2,0.28],[-39.8,356.1,30.5,8.4,19.1,-0.822,2,0.25],[645.9,-689.2,15.3,14.6,21.9,-1.627,2,0.26],[-154.6,148.0,35.6,10.4,13.2,0.011,2,-0.94],[624.5,-263.1,28.1,10.5,16.5,0.766,2,0.43],[-620.5,199.1,38.8,27.7,4.5,0.024,2,-0.49],[-809.7,83.7,25.1,16.0,12.0,1.391,2,-0.27],[-771.4,-282.6,17.7,15.1,18.0,-1.71,2,0.13],[438.9,-159.2,20.0,36.4,6.6,-1.156,2,0.47],[-43.8,-488.4,15.6,23.2,13.2,0.89,2,0.46],[9.9,-439.8,16.8,11.5,24.7,-1.582,2,0.45],[-765.3,-187.6,27.9,14.2,12.0,-0.148,2,0.05],[-757.8,-304.7,16.7,15.8,18.0,3.054,2,0.16],[-173.8,-465.8,13.6,17.6,19.8,-2.189,2,0.48],[-787.6,-124.1,18.8,13.9,18.0,3.087,2,-0.03],[-843.8,-389.7,33.4,11.7,12.0,3.033,2,0.22],[652.0,-557.7,20.6,13.7,16.5,-0.051,2,0.31],[543.7,-772.9,21.9,11.1,19.1,1.479,2,0.25],[-764.7,-201.5,24.8,15.6,12.0,-0.109,2,0.06],[870.0,-564.4,16.7,14.5,19.1,-1.614,2,0.31],[280.3,-853.6,18.5,12.6,19.8,-0.016,2,0.28],[281.3,-807.8,18.6,15.1,16.3,-1.59,2,0.28],[-788.5,425.0,16.7,11.0,24.7,2.463,2,-0.75],[372.8,-847.2,19.0,14.6,16.3,-0.1,2,0.26],[527.3,-721.6,19.7,9.2,24.7,3.037,2,0.25],[-713.5,373.4,17.6,12.8,19.8,0.845,2,-0.76],[512.2,-770.1,15.3,11.8,24.7,-1.711,2,0.25],[1.5,317.4,21.3,21.1,9.9,1.049,2,0.3],[337.3,-849.0,14.4,12.5,24.7,3.118,2,0.27],[-672.9,477.7,14.9,13.6,21.9,-2.28,2,-0.74],[-608.0,-501.3,22.5,8.9,21.9,0.012,2,0.35],[874.7,-797.5,15.5,14.8,19.1,3.08,2,0.27],[628.9,-666.6,18.1,9.8,24.7,-0.041,2,0.25],[161.1,-546.9,14.5,13.7,21.9,-0.084,2,0.34],[808.5,-677.6,18.8,12.0,19.1,1.587,2,0.28],[99.7,-612.9,18.8,12.0,19.1,3.006,2,0.32],[-547.2,-583.5,40.0,23.8,4.5,1.563,2,0.38],[-323.3,843.0,13.6,12.7,24.7,2.467,2,-0.29],[589.3,-690.5,16.1,13.8,19.1,3.09,2,0.25],[-294.3,878.7,21.1,8.1,24.7,-2.396,2,-0.29],[-52.4,365.0,30.5,7.2,19.1,-0.822,2,0.24],[428.8,-172.4,39.4,16.1,6.6,-2.727,2,0.47],[-82.7,393.6,30.5,8.4,16.3,-0.822,2,0.2],[-710.9,519.3,17.0,15.0,16.3,-0.759,2,-0.73],[145.7,-548.4,19.0,13.4,16.3,-0.165,2,0.34],[890.1,-419.1,14.5,13.0,21.9,-0.828,2,0.35],[160.1,-409.2,16.5,15.1,16.5,-1.592,2,0.42],[363.4,-730.1,24.7,6.7,24.7,3.082,2,0.26],[-910.5,-32.8,17.5,15.5,15.0,-1.652,2,-0.15],[-856.8,135.0,22.6,19.9,9.0,2.279,3,-0.29],[612.3,-867.6,16.5,15.0,16.3,-1.626,2,0.25],[610.5,-689.4,17.8,13.8,16.3,-0.051,2,0.25],[5.3,-416.2,15.2,13.7,19.1,1.555,2,0.45],[86.0,-473.7,23.0,13.1,13.2,-0.041,2,0.44],[264.4,-581.9,18.4,13.0,16.5,1.561,2,0.33],[-239.5,-453.6,14.9,13.8,19.1,1.033,2,0.48],[-580.3,650.6,15.6,18.4,13.5,2.049,2,-0.52],[203.6,-796.0,20.8,8.4,22.0,3.134,3,0.28],[629.1,-655.7,18.2,8.5,24.7,-0.04,2,0.25],[-78.3,-422.4,15.1,9.5,26.4,-1.53,1,0.47],[725.6,-205.2,22.5,12.8,13.0,-2.324,2,0.42],[121.5,-508.8,18.9,15.0,13.2,3.112,2,0.35],[-756.2,-238.2,27.2,11.4,12.0,-0.087,2,0.1],[-830.8,-371.3,30.1,10.2,12.0,3.1,2,0.21],[-105.9,-515.7,12.0,18.6,16.5,-2.19,2,0.47],[404.7,-115.9,37.9,14.7,6.6,0.41,2,0.48],[391.9,-159.4,37.9,14.7,6.6,0.41,2,0.47],[421.5,-795.3,19.8,9.7,19.1,3.081,2,0.26],[-226.7,-473.6,17.6,15.4,13.5,-2.189,2,0.48],[458.5,-841.3,15.3,10.8,21.9,1.527,2,0.25],[-12.4,-472.7,20.0,13.7,13.2,-2.012,2,0.46],[553.4,-775.5,27.4,6.9,19.1,1.512,2,0.25],[81.1,-632.0,14.0,10.4,24.7,2.978,2,0.32],[-653.4,620.2,23.9,11.1,13.5,-0.769,2,-0.61],[-712.6,448.4,15.9,10.2,21.9,2.452,2,-0.75],[356.5,-124.7,36.5,14.7,6.6,-2.732,2,0.48],[41.9,281.8,36.2,21.6,4.5,-2.499,0,0.33],[392.9,-140.7,36.2,14.7,6.6,0.41,2,0.48],[-827.9,92.6,19.3,12.1,15.0,2.974,2,-0.27],[-76.4,-442.6,19.7,13.4,13.2,-2.109,2,0.47],[-103.7,-418.6,14.2,10.6,23.1,1.551,2,0.47],[161.0,-581.4,16.2,9.8,21.9,-0.138,2,0.33],[-729.1,-374.6,32.5,23.6,4.5,-2.897,3,0.22],[611.8,-667.7,12.6,12.4,21.9,-1.611,2,0.25],[60.9,237.2,51.3,14.8,4.5,2.21,2,0.36],[130.0,-669.4,21.6,9.7,16.3,3.013,2,0.31],[142.0,-495.1,13.6,19.0,13.2,-1.599,2,0.36],[-516.7,-576.8,14.7,14.1,16.3,-0.003,2,0.4],[103.7,-431.9,15.1,16.9,13.2,3.126,2,0.43],[-119.1,-529.7,14.7,9.9,23.1,-0.629,2,0.47],[-146.7,-467.7,18.6,13.6,13.2,-0.617,2,0.48],[641.2,-465.9,16.9,14.5,13.5,-0.994,2,0.33],[571.3,-690.4,17.7,13.8,13.5,1.516,2,0.25],[-506.3,-586.5,25.2,9.9,13.2,-3.139,2,0.4],[-131.9,-508.7,17.0,14.6,13.2,0.956,2,0.48],[869.3,-547.7,16.7,14.5,13.5,-1.614,2,0.31],[341.5,-869.1,17.3,14.2,13.2,1.515,2,0.27],[479.6,-719.9,20.5,9.5,16.5,1.524,2,0.25],[572.8,-660.9,15.8,9.1,21.9,-0.04,2,0.25],[-611.9,596.4,22.2,10.5,13.5,2.211,2,-0.61],[327.0,157.7,19.3,10.0,16.3,1.701,2,0.46],[-589.8,537.6,12.7,10.0,24.7,2.227,2,-0.64],[-94.7,-529.9,12.5,19.0,13.2,0.944,2,0.47],[-725.4,474.5,11.7,14.0,19.1,2.399,2,-0.75],[-240.9,472.5,25.8,26.9,4.5,-2.501,2,0.04],[-650.3,541.0,12.6,10.0,24.7,-0.839,2,-0.67],[-380.1,-390.2,14.7,14.5,14.5,0.01,2,0.44],[574.6,-674.0,14.7,11.0,19.1,-0.04,2,0.25],[659.5,-659.6,18.4,12.4,13.5,1.518,2,0.26],[517.9,-695.6,19.4,11.7,13.5,3.114,2,0.25],[-788.4,444.1,13.6,9.1,24.7,-2.701,2,-0.75],[-797.3,-389.1,17.4,14.6,12.0,-1.653,2,0.22],[101.9,-629.1,18.8,12.0,13.5,3.006,2,0.32],[-747.3,422.0,16.1,11.5,16.3,2.478,2,-0.75],[352.0,-804.5,10.8,21.1,13.2,-0.053,2,0.26],[-776.5,459.1,18.1,12.3,13.5,0.74,2,-0.75]];
    const styleMats = [
      new THREE.MeshLambertMaterial({ map: makeDetailedFacadeTex('#a6523e', '#1e293b', '#d6c8b8', 4, 4, 'campus') }),
      new THREE.MeshLambertMaterial({ map: makeDetailedFacadeTex('#cbd5e1', '#1e3a5f', '#e2e8f0', 6, 8, 'glass') }),
      new THREE.MeshLambertMaterial({ map: makeDetailedFacadeTex('#dfd8ca', '#263244', '#c9c1b0', 4, 5, 'taipei') }),
      new THREE.MeshLambertMaterial({ map: makeDetailedFacadeTex('#d6d0c4', '#1f2937', '#94a3b8', 4, 4, 'taipei') })
    ];
    const unitBox = new THREE.BoxGeometry(1, 1, 1);
    const buckets = [[], [], [], []];
    osmBldgs.forEach(b => buckets[b[6] || 2].push(b));
    buckets.forEach((arr, si) => {
      if (arr.length === 0) return;
      const im = new THREE.InstancedMesh(unitBox, styleMats[si], arr.length);
      arr.forEach(([cx, cz, w, d, h, rotY, _, ry], i) => {
        const baseY = ry - 3.6;
        const fullH = h + 3.6;
        dm.position.set(cx, baseY + fullH * 0.5, cz);
        dm.rotation.set(0, rotY, 0);
        dm.scale.set(w, fullH, d);
        dm.updateMatrix();
        im.setMatrixAt(i, dm.matrix);
      });
      grp.add(im);
    });
    // Rooftop parapets & AC penthouses on all OSM buildings (adds real Taipei skyline depth!)
    const capIM = new THREE.InstancedMesh(unitBox, concMat, osmBldgs.length);
    const pentIM = new THREE.InstancedMesh(unitBox, darkConcMat, osmBldgs.length);
    osmBldgs.forEach(([cx, cz, w, d, h, rotY, _, ry], i) => {
      const topY = ry + h;
      dm.position.set(cx, topY + 0.45, cz);
      dm.rotation.set(0, rotY, 0);
      dm.scale.set(w + 0.5, 0.9, d + 0.5);
      dm.updateMatrix();
      capIM.setMatrixAt(i, dm.matrix);

      dm.position.set(cx, topY + 1.8, cz);
      dm.scale.set(Math.min(w * 0.42, 9.0), 2.4, Math.min(d * 0.42, 7.5));
      dm.updateMatrix();
      pentIM.setMatrixAt(i, dm.matrix);
    });
    grp.add(capIM, pentIM);

    // 2. Continuous 2500m Keelung Road Viaduct (基隆路高架道路 — extends seamlessly from 福和橋 past 公館 & far past T1 敦化南路!)
    const p0 = lutPos[0], tan0 = lutTan[0], r0 = lutRight[0];
    const klYaw = Math.atan2(tan0.x, tan0.z);
    const viaductGrp = new THREE.Group();
    const viaductConcMat = new THREE.MeshLambertMaterial({ color: 0xbac2ce, emissive: 0x1d222a });
    const viaductBellyMat = new THREE.MeshLambertMaterial({ color: 0x9aa4b2, emissive: 0x20252e });
    const viaductDeck = new THREE.Mesh(new THREE.BoxGeometry(14.8, 1.25, 2500), viaductConcMat);
    viaductDeck.position.set(0, 7.8, 410);
    const viaductBoxBelly = new THREE.Mesh(new THREE.BoxGeometry(10.6, 0.95, 2500), viaductBellyMat);
    viaductBoxBelly.position.set(0, 6.95, 410);
    const vRailL = new THREE.Mesh(new THREE.BoxGeometry(0.48, 1.05, 2500), darkConcMat); vRailL.position.set(-7.15, 8.9, 410);
    const vRailR = new THREE.Mesh(new THREE.BoxGeometry(0.48, 1.05, 2500), darkConcMat); vRailR.position.set( 7.15, 8.9, 410);
    viaductGrp.add(viaductDeck, viaductBoxBelly, vRailL, vRailR);

    const pierGeo = new THREE.BoxGeometry(2.2, 9.6, 2.2);
    const capGeo  = new THREE.BoxGeometry(12.2, 1.05, 2.5);
    const safeViaductZ = [-812,-760,-708,-656,-604,-552,-500,-448,-396,-344,-292,-84,-32,20,72,124,384,436,488,540,592,644,696,748,800,852,956,1008,1060,1112,1164,1216,1268,1320,1372,1424,1476,1528,1580,1632];
    safeViaductZ.forEach((zP) => {
      const pier = new THREE.Mesh(pierGeo, darkConcMat); pier.position.set(0, 1.9, zP);
      const cap  = new THREE.Mesh(capGeo, viaductConcMat); cap.position.set(0, 6.25, zP);
      viaductGrp.add(pier, cap);
    });
    viaductGrp.position.set(p0.x - r0.x * 14.5, p0.y, p0.z - r0.z * 14.5);
    viaductGrp.rotation.y = klYaw;
    grp.add(viaductGrp);

    // 3. Real Elevated MRT Wenhu Line (捷運文湖線平滑連續箱型梁高架軌道 — 彎道高密度切片＋無縫曲線掃掠！)
    const mrtCenter = [[247.5,-1596.0],[246.9,-1565.9],[246.4,-1535.9],[245.9,-1505.8],[245.3,-1475.8],[244.8,-1445.7],[244.2,-1415.7],[243.7,-1385.7],[243.1,-1355.6],[242.6,-1325.6],[242.1,-1295.5],[241.5,-1265.5],[241.0,-1235.5],[240.4,-1205.4],[239.9,-1175.4],[239.3,-1145.3],[238.8,-1115.3],[238.3,-1085.3],[237.7,-1055.2],[237.2,-1025.2],[236.6,-995.1],[236.1,-965.1],[235.6,-935.1],[235.1,-905.0],[234.5,-875.0],[234.0,-844.9],[233.8,-814.9],[233.9,-804.9],[234.2,-799.9],[234.8,-795.0],[236.0,-790.2],[237.8,-785.6],[240.2,-781.3],[243.1,-777.4],[246.6,-773.9],[250.7,-770.8],[255.5,-768.2],[260.8,-766.2],[266.1,-764.8],[271.2,-763.9],[301.2,-761.5],[331.2,-759.7],[361.2,-757.9],[391.2,-756.1],[421.2,-754.2],[451.2,-752.4],[481.2,-750.6],[511.2,-748.8],[541.2,-746.9],[571.1,-745.1],[601.1,-743.2],[631.1,-741.4],[661.1,-739.5],[691.1,-737.7],[721.1,-735.8],[751.1,-734.0],[781.1,-732.1],[811.1,-730.3],[841.0,-728.4],[871.0,-726.6],[901.0,-724.7],[931.0,-722.9],[961.0,-721.0],[990.9,-719.2],[1018.5,-717.5],[1048.5,-715.7],[1078.5,-713.8],[1108.4,-712.0],[1123.4,-710.9],[1128.4,-710.4],[1133.3,-709.7],[1138.2,-708.7],[1143.0,-707.3],[1147.6,-705.5],[1152.1,-703.4],[1156.4,-700.9],[1160.4,-698.0],[1164.3,-694.8],[1167.9,-691.4],[1188.9,-670.0],[1209.7,-648.3],[1229.7,-627.7],[1237.7,-619.6]];
    const mrtPiers = [[246.8,-1555.9,-0.018,0.0],[246.0,-1515.8,-0.018,0.0],[245.3,-1475.8,-0.018,0.0],[244.6,-1435.7,-0.018,0.0],[243.9,-1395.7,-0.018,0.0],[243.1,-1355.6,-0.018,0.0],[242.4,-1315.6,-0.018,0.0],[241.7,-1275.5,-0.018,0.0],[241.0,-1235.5,-0.018,0.0],[240.2,-1195.4,-0.018,0.0],[239.5,-1155.4,-0.018,0.0],[238.8,-1115.3,-0.018,0.0],[238.1,-1075.2,-0.018,0.0],[237.4,-1035.2,-0.018,0.0],[236.6,-995.1,-0.018,0.0],[236.0,-955.1,-0.016,0.0],[235.3,-915.0,-0.017,0.0],[234.5,-875.0,-0.023,0.0],[233.9,-834.9,-0.006,0.0],[234.8,-795.0,0.189,0.0],[260.8,-766.2,1.258,-4.84],[301.2,-761.5,1.51,-7.62],[381.2,-756.7,1.51,-7.38],[421.2,-754.2,1.51,-6.89],[461.2,-751.8,1.51,-6.95],[501.2,-749.4,1.509,-7.2],[541.2,-746.9,1.509,-6.42],[581.1,-744.5,1.509,-7.3],[661.1,-739.5,1.509,-6.59],[701.1,-737.1,1.509,-5.79],[741.1,-734.6,1.509,-6.01],[781.1,-732.1,1.509,0.0],[821.1,-729.7,1.509,0.0],[861.0,-727.2,1.509,0.0],[901.0,-724.7,1.509,0.0],[941.0,-722.3,1.509,0.0],[981.0,-719.8,1.509,0.0],[1023.5,-717.2,1.509,0.0],[1063.5,-714.7,1.509,0.0],[1103.4,-712.3,1.509,0.0],[1143.0,-707.3,1.25,0.0],[1175.0,-684.3,0.773,0.0],[1202.8,-655.5,0.759,0.0],[1229.7,-627.7,0.773,0.0]];
    const mrtMat = new THREE.MeshLambertMaterial({ color: 0xcbd5e1, emissive: 0x222832, side: THREE.DoubleSide });
    const mrtBellyMat = new THREE.MeshLambertMaterial({ color: 0x9ca6b5, emissive: 0x262c36 });
    const mrtBrownMat = new THREE.MeshLambertMaterial({ color: 0x854d27, side: THREE.DoubleSide });
    {
      // Sweep continuous smooth concrete box-girder + twin parapets + Wenhu brown accent stripes along CatmullRom centerline
      const nM = mrtCenter.length;
      const mRight = [];
      for (let i = 0; i < nM; i++) {
        const pA = mrtCenter[Math.max(0, i - 1)], pB = mrtCenter[Math.min(nM - 1, i + 1)];
        const tx = pB[0] - pA[0], tz = pB[1] - pA[1];
        const tL = Math.hypot(tx, tz) || 1;
        mRight.push([-tz / tL, tx / tL]);
      }
      function buildSweptProfile(profilePts, mat) {
        // profilePts: [[latOffset, y], ...] closed or open ribbon around cross-section
        const P = profilePts.length;
        const pos = [], idx = [];
        for (let i = 0; i < nM; i++) {
          const [cx, cz] = mrtCenter[i], [rx, rz] = mRight[i];
          for (let j = 0; j < P; j++) {
            const [off, py] = profilePts[j];
            pos.push(cx + rx * off, py, cz + rz * off);
          }
        }
        for (let i = 0; i < nM - 1; i++) {
          for (let j = 0; j < P - 1; j++) {
            const a = i * P + j, b = a + 1, c = (i + 1) * P + j, d = c + 1;
            idx.push(a, c, b, b, c, d);
          }
        }
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
        g.setIndex(idx);
        g.computeVertexNormals();
        return new THREE.Mesh(g, mat);
      }
      // Tapered concrete box-girder underside & deck (single smooth continuous mesh around the entire 90° curve!)
      const girderProfile = [
        [-4.55, 9.75], [-4.55, 8.55], [-3.10, 7.35], [3.10, 7.35], [4.55, 8.55], [4.55, 9.75],
        [4.12, 9.75], [4.12, 8.80], [-4.12, 8.80], [-4.12, 9.75], [-4.55, 9.75]
      ];
      grp.add(buildSweptProfile(girderProfile, mrtMat));
      // Signature Taipei Wenhu Line brown horizontal side strips (left & right)
      grp.add(buildSweptProfile([[-4.60, 9.25], [-4.60, 8.70]], mrtBrownMat));
      grp.add(buildSweptProfile([[ 4.60, 8.70], [ 4.60, 9.25]], mrtBrownMat));

      // Clean hammerhead T-cap concrete piers supporting the smooth curve (100% outside catch fence!)
      const mColGeo = new THREE.CylinderGeometry(0.92, 1.08, 9.8, 10);
      const mCapGeo = new THREE.BoxGeometry(8.6, 0.95, 2.2);
      mrtPiers.forEach(([px, pz, yaw, offLat]) => {
        const pg = new THREE.Group();
        const col = new THREE.Mesh(mColGeo, darkConcMat); col.position.set(offLat, 2.3, 0);
        const capW = Math.max(8.6, Math.abs(offLat) * 2 + 5.2);
        const cap = new THREE.Mesh(
          offLat === 0 ? mCapGeo : new THREE.BoxGeometry(capW, 0.95, 2.2),
          mrtBellyMat
        );
        cap.position.set(offLat * 0.5, 7.1, 0);
        pg.add(col, cap);
        pg.position.set(px, 0, pz);
        pg.rotation.y = yaw;
        grp.add(pg);
      });
    }

    // =========================================================================
    // 4. SCULPTED 3D ARCHITECTURAL HERO LANDMARKS (精雕 3D 積木，拒絕敷衍方塊貼皮！)
    // =========================================================================
    const H = {"mainLib":[-26.0,-0.91,72.0],"zhenxingLawn":[-149.6,-0.89,66.0],"healthCenter":[-153.7,-0.89,128.5],"ecoPond":[-139.6,-0.94,235.2],"fuBell":[-558.2,-0.55,114.9],"sportsCenter":[-591.5,0.36,-407.2],"trackField":[-613.7,0.08,-195.6],"astroMath":[-295.9,0.48,-368.2],"moonLake":[-355.4,0.48,-270.2],"kooLib":[117.7,0.43,-270.2],"changHsing711":[390.0,0.47,99.4],"peaceArena":[442.5,0.38,-403.8],"ntueGate":[361.8,0.26,-731.1],"mrtTech":[235.7,0.28,-890.3],"waffleHut":[-362.0,-0.93,262.8],"luMingHall":[-358.5,-0.92,327.6],"ceec":[-482.0,-0.87,362.2],"mrtGongguan":[-682.3,-0.76,355.4],"ntu2ndAct":[-452.3,-0.54,555.8]};

    // -------------------------------------------------------------------------
    // (A) 🏛️ 台大總圖書館 2.0 (NTU Main Library — 100% 實景精雕還原：白石9連拱門、巨大白石山牆大拱窗、左右對稱塔樓、左後方高聳鐘塔、大階梯廣場！)
    // -------------------------------------------------------------------------
    {
      const [lx, ly, lz] = H.mainLib;
      const lib = new THREE.Group();
      const warmBrickMat = new THREE.MeshLambertMaterial({ map: makeBrickTex('#bc6644', '#8f462b') });
      const libWhiteMat  = new THREE.MeshLambertMaterial({ color: 0xebe6dc });
      const libStoneMat  = new THREE.MeshLambertMaterial({ color: 0xd9d2c5 });
      const libRoofMat   = new THREE.MeshLambertMaterial({ color: 0x6b4c3b });
      const archVoidMat  = new THREE.MeshLambertMaterial({ color: 0x16191f });

      // Custom high-res Canvas texture for the ICONIC giant central semicircular arched window (大拱窗放射狀格窗!)
      function makeBigArchWindowTex() {
        const c = document.createElement('canvas'); c.width = 256; c.height = 320;
        const ctx = c.getContext('2d');
        ctx.clearRect(0, 0, 256, 320);
        // Clip to tall semicircular arch shape
        ctx.beginPath();
        ctx.arc(128, 128, 122, Math.PI, 0, false);
        ctx.lineTo(250, 316); ctx.lineTo(6, 316); ctx.closePath();
        ctx.save(); ctx.clip();
        // Sky-reflected dark architectural glass gradient
        const g = ctx.createLinearGradient(0, 0, 0, 320);
        g.addColorStop(0.0, '#3a586e'); g.addColorStop(0.45, '#253b4d'); g.addColorStop(1.0, '#14202b');
        ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 320);
        // Subtle interior ceiling glow in lower-middle panes
        ctx.fillStyle = 'rgba(220, 215, 195, 0.22)';
        ctx.fillRect(24, 150, 208, 110);
        // Radial fanlight mullions in upper semicircle (經典放射狀窗格!)
        ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(128, 128, 56, Math.PI, 0, false); ctx.stroke();
        ctx.beginPath(); ctx.arc(128, 128, 92, Math.PI, 0, false); ctx.stroke();
        for (let k = 1; k < 8; k++) {
          const a = Math.PI + (k / 8) * Math.PI;
          ctx.beginPath(); ctx.moveTo(128, 128); ctx.lineTo(128 + Math.cos(a) * 124, 128 + Math.sin(a) * 124); ctx.stroke();
        }
        // Rectangular grid mullions in lower window
        ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(0, 128); ctx.lineTo(256, 128); ctx.stroke();
        ctx.lineWidth = 3.5;
        for (let x = 36; x <= 220; x += 26) { ctx.beginPath(); ctx.moveTo(x, 128); ctx.lineTo(x, 316); ctx.stroke(); }
        for (let y = 160; y <= 290; y += 30) { ctx.beginPath(); ctx.moveTo(6, y); ctx.lineTo(250, y); ctx.stroke(); }
        ctx.restore();
        // Outer white stone archivolt frame
        ctx.strokeStyle = '#ebe6dc'; ctx.lineWidth = 10;
        ctx.beginPath(); ctx.arc(128, 128, 121, Math.PI, 0, false);
        ctx.lineTo(249, 315); ctx.lineTo(7, 315); ctx.closePath(); ctx.stroke();
        const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
      }

      // Helper: Extrude a 2D YZ wall shape (facing -X!) with real semicircular arch cutouts!
      function makeArchArcadeWall(zMin, zMax, height, thickness, arches, mat) {
        // arches: [[zCenter, radius, springY], ...]
        const sh = new THREE.Shape();
        sh.moveTo(zMin, 0);
        const sorted = [...arches].sort((a, b) => a[0] - b[0]);
        for (const [zc, r, sy] of sorted) {
          sh.lineTo(zc - r, 0);
          sh.lineTo(zc - r, sy);
          sh.absarc(zc, sy, r, Math.PI, 0, true);
          sh.lineTo(zc + r, 0);
        }
        sh.lineTo(zMax, 0);
        sh.lineTo(zMax, height);
        sh.lineTo(zMin, height);
        sh.closePath();
        const geo = new THREE.ExtrudeGeometry(sh, { depth: thickness, bevelEnabled: false });
        // Rotate so 2D X->world Z, 2D Y->world Y, extrude depth +Z -> world +X
        geo.rotateY(-Math.PI / 2);
        return new THREE.Mesh(geo, mat);
      }

      // Helper: Extrude a proper pentagon GABLE wall in YZ plane (ZERO sideways bug!)
      function makeGableWallYZ(halfSpanZ, eaveH, peakH, thickness, mat) {
        const sh = new THREE.Shape();
        sh.moveTo(-halfSpanZ, 0);
        sh.lineTo( halfSpanZ, 0);
        sh.lineTo( halfSpanZ, eaveH);
        sh.lineTo( 0,         peakH);
        sh.lineTo(-halfSpanZ, eaveH);
        sh.closePath();
        const geo = new THREE.ExtrudeGeometry(sh, { depth: thickness, bevelEnabled: false });
        geo.rotateY(-Math.PI / 2);
        return new THREE.Mesh(geo, mat);
      }

      // Helper: Slender conical campus cypress (龍柏) flanking library entrance
      function addCypress(parent, x, y, z, h = 7.5) {
        const cy = new THREE.Group();
        const c1 = new THREE.Mesh(new THREE.ConeGeometry(1.55, h * 0.72, 8), new THREE.MeshLambertMaterial({ color: 0x1d4f22 }));
        c1.position.y = h * 0.42;
        const c2 = new THREE.Mesh(new THREE.ConeGeometry(1.15, h * 0.55, 8), new THREE.MeshLambertMaterial({ color: 0x26632a }));
        c2.position.y = h * 0.72;
        cy.add(c1, c2); cy.position.set(x, y, z); parent.add(cy);
      }

      // 1. Wide Granite Plaza Terrace & 6 Broad Front Steps (總圖前寬闊花崗岩大階梯!)
      const plazaPlinth = new THREE.Mesh(new THREE.BoxGeometry(84, 5.2, 108), libStoneMat);
      plazaPlinth.position.set(16, -1.6, 0);
      lib.add(plazaPlinth);
      for (let st = 0; st < 6; st++) {
        const step = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.36, 94 + st * 1.4), libStoneMat);
        step.position.set(-24.8 - st * 1.25, 0.85 - st * 0.28, 0);
        lib.add(step);
      }
      // Side low granite sitting walls (學生常坐著吃鬆餅的石階平台!)
      [-45, 45].forEach((zs) => {
        const ledge = new THREE.Mesh(new THREE.BoxGeometry(7.2, 1.2, 6.5), libStoneMat);
        ledge.position.set(-28.0, 0.3, zs);
        lib.add(ledge);
      });

      // 2. Ground Floor 9-Arch Arcade (中央3連紅磚拱門門廊 + 左右各3連白石拱廊!)
      const gY = 1.0;
      // Dark shadowed interior behind all 9 arches
      const arcadeVoid = new THREE.Mesh(new THREE.BoxGeometry(4.8, 7.6, 86), archVoidMat);
      arcadeVoid.position.set(-16.5, gY + 3.8, 0);
      lib.add(arcadeVoid);

      // Center 3-arch projecting brick portico (x from -23.0 back to -18.5)
      const centerPortico = makeArchArcadeWall(
        -13.2, 13.2, 8.0, 4.5,
        [[-8.2, 2.55, 3.3], [0, 3.05, 3.6], [8.2, 2.55, 3.3]],
        warmBrickMat
      );
      centerPortico.position.set(-18.5, gY, 0);
      lib.add(centerPortico);
      // White stone archivolts & pier caps + top cornice + iconic 4-square white balustrade on top of center portico!
      const pCornice = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.55, 27.6), libWhiteMat);
      pCornice.position.set(-20.8, gY + 8.1, 0);
      const pBalBase = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.55, 9.6), libWhiteMat);
      pBalBase.position.set(-22.7, gY + 9.0, 0);
      for (let bi = -1.5; bi <= 1.5; bi += 1.0) {
        const hole = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.85, 1.35), archVoidMat);
        hole.position.set(-22.7, gY + 9.0, bi * 2.15);
        lib.add(hole);
      }
      // White stone pier plinths on the 4 center portico pillars
      [-12.0, -4.4, 4.4, 12.0].forEach((zp) => {
        const pb = new THREE.Mesh(new THREE.BoxGeometry(4.8, 3.4, 1.65), libStoneMat);
        pb.position.set(-20.8, gY + 1.7, zp);
        lib.add(pb);
      });
      lib.add(pCornice, pBalBase);

      // Left (North) & Right (South) white-stone 3-arch wing arcades
      const leftArcade = makeArchArcadeWall(
        -42.0, -13.2, 7.6, 3.6,
        [[-36.5, 2.5, 3.2], [-27.6, 2.5, 3.2], [-18.8, 2.5, 3.2]],
        libWhiteMat
      );
      leftArcade.position.set(-17.8, gY, 0);
      const rightArcade = makeArchArcadeWall(
        13.2, 42.0, 7.6, 3.6,
        [[18.8, 2.5, 3.2], [27.6, 2.5, 3.2], [36.5, 2.5, 3.2]],
        libWhiteMat
      );
      rightArcade.position.set(-17.8, gY, 0);
      const wingArcTopL = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.45, 29.2), libStoneMat); wingArcTopL.position.set(-19.6, gY + 7.7, -27.6);
      const wingArcTopR = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.45, 29.2), libStoneMat); wingArcTopR.position.set(-19.6, gY + 7.7,  27.6);
      lib.add(leftArcade, rightArcade, wingArcTopL, wingArcTopR);

      // 3. ICONIC Central White-Stone Gable + Giant Semicircular Arched Window (2F-5F) + Main Brick Gable Behind!
      // Main brick rear volume (deep reading rooms)
      const mainCore = new THREE.Mesh(new THREE.BoxGeometry(42, 22.5, 76), warmBrickMat);
      mainCore.position.set(16, gY + 11.25, 0);
      lib.add(mainCore);

      // Main high red-brick pitched Gable Wall behind the white gable (exact YZ orientation!)
      const rearBrickGable = makeGableWallYZ(17.5, 21.8, 26.8, 34.0, warmBrickMat);
      rearBrickGable.position.set(22.0, gY, 0);
      lib.add(rearBrickGable);
      // White corbeled gable roof trim along the left & right slopes of the main brick gable
      [-1, 1].forEach((side) => {
        const slopeL = Math.hypot(17.8, 5.1);
        const trim = new THREE.Mesh(new THREE.BoxGeometry(34.8, 0.75, slopeL), libWhiteMat);
        trim.position.set(5.0, gY + 24.4, side * 8.9);
        trim.rotation.x = side * Math.atan2(5.1, 17.8);
        lib.add(trim);
      });
      // Signature round circular oculus window right beneath the main brick gable peak!
      const oculusRim = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.35, 0.5, 16), libWhiteMat);
      oculusRim.rotation.z = Math.PI / 2; oculusRim.position.set(-12.1, gY + 23.6, 0);
      const oculusGlass = new THREE.Mesh(new THREE.CylinderGeometry(1.02, 1.02, 0.58, 16), darkGlassMat);
      oculusGlass.rotation.z = Math.PI / 2; oculusGlass.position.set(-12.15, gY + 23.6, 0);
      lib.add(oculusRim, oculusGlass);

      // Foreground ICONIC White-Stone Pentagon Gable Frame (大白石山牆 — facing straight West down 椰林大道!)
      const whiteGable = makeGableWallYZ(13.2, 18.2, 21.8, 5.2, libWhiteMat);
      whiteGable.position.set(-12.0, gY, 0);
      lib.add(whiteGable);
      // Crisp stone coping along white gable slopes
      [-1, 1].forEach((side) => {
        const sLen = Math.hypot(13.6, 3.7);
        const cap = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.65, sLen), libStoneMat);
        cap.position.set(-14.6, gY + 20.1, side * 6.8);
        cap.rotation.x = side * Math.atan2(3.7, 13.6);
        lib.add(cap);
      });

      // MASSIVE Central Semicircular Arched Window with radial sunburst mullions!
      const bigArchWin = new THREE.Mesh(
        new THREE.PlaneGeometry(11.6, 14.5),
        new THREE.MeshBasicMaterial({ map: makeBigArchWindowTex(), alphaTest: 0.15, side: THREE.DoubleSide })
      );
      bigArchWin.position.set(-17.32, gY + 13.0, 0);
      bigArchWin.rotation.y = -Math.PI / 2;
      lib.add(bigArchWin);

      // Flanking stone buttresses & small lower windows beside the giant arch
      [-9.0, 9.0].forEach((zb) => {
        const butt = new THREE.Mesh(new THREE.BoxGeometry(2.2, 6.2, 4.6), libStoneMat);
        butt.position.set(-17.6, gY + 10.6, zb);
        const smWin = new THREE.Mesh(new THREE.BoxGeometry(0.4, 2.8, 2.2), darkGlassMat);
        smWin.position.set(-18.75, gY + 10.8, zb);
        lib.add(butt, smWin);
      });

      // 4. Symmetric Twin 5-Story Terracotta Brick Towers (左右對稱 5 層紅磚塔樓＋白石拱窗立面!)
      [-26.5, 26.5].forEach((zT) => {
        const tower = new THREE.Mesh(new THREE.BoxGeometry(19, 24.8, 17.5), warmBrickMat);
        tower.position.set(-6.5, gY + 12.4, zT);
        // Flat white stone parapet cap on top of each tower
        const tCap = new THREE.Mesh(new THREE.BoxGeometry(19.8, 0.85, 18.3), libWhiteMat);
        tCap.position.set(-6.5, gY + 25.0, zT);
        // Horizontal white stone belt courses
        [12.0, 17.5, 22.0].forEach((by) => {
          const belt = new THREE.Mesh(new THREE.BoxGeometry(19.4, 0.45, 17.9), libWhiteMat);
          belt.position.set(-6.5, gY + by, zT);
          lib.add(belt);
        });
        // Iconic central vertical white-stone recessed bay on tower front (-X)
        const bayFrame = new THREE.Mesh(new THREE.BoxGeometry(0.9, 16.5, 7.6), libWhiteMat);
        bayFrame.position.set(-16.1, gY + 16.4, zT);
        // 4F Semicircular arched window on each tower!
        const tArch = new THREE.Mesh(new THREE.CircleGeometry(2.5, 16, 0, Math.PI), darkGlassMat);
        tArch.rotation.y = -Math.PI / 2; tArch.position.set(-16.62, gY + 17.6, zT);
        const tArchBot = new THREE.Mesh(new THREE.BoxGeometry(0.3, 2.2, 5.0), darkGlassMat);
        tArchBot.position.set(-16.6, gY + 16.5, zT);
        // 3F mullioned window + 5F square top window in white frame
        const tWin3 = new THREE.Mesh(new THREE.BoxGeometry(0.3, 3.0, 4.8), darkGlassMat); tWin3.position.set(-16.6, gY + 13.0, zT);
        const tWin5 = new THREE.Mesh(new THREE.BoxGeometry(0.3, 2.8, 4.2), darkGlassMat); tWin5.position.set(-16.6, gY + 22.8, zT);
        lib.add(tower, tCap, bayFrame, tArch, tArchBot, tWin3, tWin5);

        // Stepped outer 3F-4F side wing extending beyond each twin tower
        const sideSign = Math.sign(zT);
        const outerWing = new THREE.Mesh(new THREE.BoxGeometry(22, 16.5, 14.0), warmBrickMat);
        outerWing.position.set(-2.5, gY + 8.25, zT + sideSign * 14.2);
        const oCap = new THREE.Mesh(new THREE.BoxGeometry(22.6, 0.7, 14.6), libWhiteMat);
        oCap.position.set(-2.5, gY + 16.7, zT + sideSign * 14.2);
        lib.add(outerWing, oCap);
      });

      // 5. Iconic Tall Slender Bell/Clock Tower on the North-Left Rear (左後方經典高塔 — 街景圖一眼認出!)
      {
        const bt = new THREE.Group();
        const btShaft = new THREE.Mesh(new THREE.BoxGeometry(9.2, 34.5, 9.2), warmBrickMat); btShaft.position.y = 17.25;
        const btCorn1 = new THREE.Mesh(new THREE.BoxGeometry(10.0, 0.7, 10.0), libWhiteMat); btCorn1.position.y = 26.5;
        const btCorn2 = new THREE.Mesh(new THREE.BoxGeometry(10.2, 0.9, 10.2), libWhiteMat); btCorn2.position.y = 34.6;
        // Arched belfry openings on upper tower faces
        const bWinW = new THREE.Mesh(new THREE.BoxGeometry(0.4, 5.2, 3.8), darkGlassMat); bWinW.position.set(-4.7, 30.5, 0);
        const bWinS = new THREE.Mesh(new THREE.BoxGeometry(3.8, 5.2, 0.4), darkGlassMat); bWinS.position.set(0, 30.5, 4.7);
        const btCap = new THREE.Mesh(new THREE.ConeGeometry(7.2, 4.2, 4), new THREE.MeshLambertMaterial({ color: 0x5c7a78 }));
        btCap.rotation.y = Math.PI / 4; btCap.position.y = 37.0;
        bt.add(btShaft, btCorn1, btCorn2, bWinW, bWinS, btCap);
        bt.position.set(2.0, gY, -48.5);
        lib.add(bt);
      }

      // 6. Signature flanking pointed cypresses (龍柏) right in front of the arcade piers (just like the photos!)
      addCypress(lib, -21.8, gY, -14.8, 8.2);
      addCypress(lib, -21.8, gY,  14.8, 8.8);
      addCampusTree(lib, -24.0, gY, -34.0, 1.05);
      addCampusTree(lib, -24.0, gY,  34.0, 1.05);

      lib.position.set(lx, ly - 0.12, lz);
      grp.add(lib);
    }

    // -------------------------------------------------------------------------
    // (B) 🌿 振興草坪 (橢圓大草坪＋兩側修剪樹籬) + 🏥 衛生保健中心 2.0 (實景挑高門廊＋米白磁磚＋綠框窗＋救護車！) + 🦆 生態池
    // -------------------------------------------------------------------------
    {
      // 1. 振興草坪 (Grounded elliptical lawn + neat dark-green flanking cypress hedges like real NTU!)
      const [zx, zy, zz] = H.zhenxingLawn;
      const lawnGrp = new THREE.Group();
      const baseCyl = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.03, 3.6, 36), stoneTrimMat);
      baseCyl.scale.set(42, 1, 18.5);
      baseCyl.position.y = -1.85;
      const grassTop = new THREE.Mesh(new THREE.CylinderGeometry(0.97, 0.97, 0.24, 36), new THREE.MeshLambertMaterial({ color: 0x4b9342 }));
      grassTop.scale.set(42, 1, 18.5);
      grassTop.position.y = -0.02;
      lawnGrp.add(baseCyl, grassTop);
      // Iconic clipped dark-green conifer hedges along the North & South flanks (framing the sightline to Main Library!)
      const hedgeMat = new THREE.MeshLambertMaterial({ color: 0x1e5624 });
      for (let hx = -30; hx <= 28; hx += 6.5) {
        const hN = new THREE.Mesh(new THREE.DodecahedronGeometry(3.1, 1), hedgeMat);
        hN.scale.set(1.2, 0.95, 0.85); hN.position.set(hx, 2.2, -16.5);
        lawnGrp.add(hN);
      }
      addCampusTree(lawnGrp, -32, 0.05, -12, 1.15);
      addCampusTree(lawnGrp,  28, 0.05, -13, 1.10);
      addCampusTree(lawnGrp, -26, 0.05,  13, 0.95);
      lawnGrp.position.set(zx, zy - 0.12, zz);
      grp.add(lawnGrp);

      // 2. 🏥 衛生保健中心 2.0 (NTU Health Center — 實景還原：米白橫紋磁磚二層現代主義建築＋挑高二層大門廊＋綠框窗＋紅字LED＋白色救護車＋花圃大樹！)
      const [hx, hy, hz] = H.healthCenter;
      const hc = new THREE.Group();
      const hcTileMat = new THREE.MeshLambertMaterial({
        map: makeDetailedFacadeTex('#d5c9b4', '#264d44', '#2c6658', 8, 2, 'campus')
      });
      const hcPillarMat = new THREE.MeshLambertMaterial({ map: makeBrickTex('#cbbca4', '#b0a088') });
      const hcFriezeMat = new THREE.MeshLambertMaterial({ color: 0xdad7cf });
      const hcCanopyRoofMat = new THREE.MeshLambertMaterial({ color: 0x706e6a });
      const tealFrameMat = new THREE.MeshLambertMaterial({ color: 0x265e50 });

      // Grounded lawn plinth & sidewalk apron
      const hcPlinth = new THREE.Mesh(new THREE.BoxGeometry(44, 4.2, 24), new THREE.MeshLambertMaterial({ color: 0x4b8f40 }));
      hcPlinth.position.set(0, -2.1, -1.5);
      hc.add(hcPlinth);

      // Left & Right 2-story modernist wings (beige tiles + upper smooth light-gray frieze + teal vertical windows)
      const hcMainBody = new THREE.Mesh(new THREE.BoxGeometry(40, 8.6, 15.5), hcTileMat);
      hcMainBody.position.set(0, 4.3, 1.0);
      const hcUpperFrieze = new THREE.Mesh(new THREE.BoxGeometry(40.4, 1.6, 15.9), hcFriezeMat);
      hcUpperFrieze.position.set(0, 8.2, 1.0);
      const hcRoofEave = new THREE.Mesh(new THREE.BoxGeometry(41.2, 0.55, 16.8), hcCanopyRoofMat);
      hcRoofEave.position.set(0, 9.15, 1.0);
      hc.add(hcMainBody, hcUpperFrieze, hcRoofEave);

      // SIGNATURE Double-Height Monumental Entrance Portico (挑高二層樓門廊 — facing North -Z toward road!)
      const portCanopy = new THREE.Mesh(new THREE.BoxGeometry(11.8, 1.35, 6.8), hcCanopyRoofMat);
      portCanopy.position.set(0, 10.1, -9.0);
      const portSoffit = new THREE.Mesh(new THREE.BoxGeometry(11.2, 0.2, 6.2), hcFriezeMat);
      portSoffit.position.set(0, 9.35, -9.0);
      // Two tall square beige-tiled monolithic portico columns
      [-5.1, 5.1].forEach((pxP) => {
        const col = new THREE.Mesh(new THREE.BoxGeometry(1.45, 9.6, 1.45), hcPillarMat);
        col.position.set(pxP, 4.8, -11.4);
        hc.add(col);
      });
      // Recessed center entrance wall + 2F teal-framed horizontal clerestory windows + 1F beige fascia
      const entWall = new THREE.Mesh(new THREE.BoxGeometry(9.8, 9.4, 1.0), hcPillarMat);
      entWall.position.set(0, 4.7, -6.8);
      const win2F = new THREE.Mesh(new THREE.BoxGeometry(8.2, 2.2, 0.4), darkGlassMat); win2F.position.set(0, 6.4, -7.35);
      const win2FFrame = new THREE.Mesh(new THREE.BoxGeometry(8.6, 2.5, 0.25), tealFrameMat); win2FFrame.position.set(0, 6.4, -7.25);
      // 1F entrance glass doors
      const entDoor = new THREE.Mesh(new THREE.BoxGeometry(6.8, 3.0, 0.4), darkGlassMat); entDoor.position.set(0, 1.5, -7.35);
      // Authentic "保健中心" gold-on-beige fascia + glowing RED LED ticker bar right underneath!
      const hcFascia = makeSignBoard(7.2, 1.05, '保 健 中 心', '', '#cbbca4', '#b0a088');
      hcFascia.position.set(0, 4.25, -7.42);
      const ledTicker = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.55, 0.22), new THREE.MeshBasicMaterial({ color: 0x18181b }));
      ledTicker.position.set(0, 3.45, -7.45);
      const ledGlow = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.22, 0.26), new THREE.MeshBasicMaterial({ color: 0xff2b2b }));
      ledGlow.position.set(0, 3.45, -7.48);
      hc.add(portCanopy, portSoffit, entWall, win2FFrame, win2F, entDoor, hcFascia, ledTicker, ledGlow);

      // Iconic White NTU Ambulance Van with Red Cross parked right under the portico! (image_3e14d0.png)
      {
        const van = new THREE.Group();
        const vBody = new THREE.Mesh(new THREE.BoxGeometry(4.8, 1.9, 1.95), whiteMat); vBody.position.y = 1.25;
        const vWin = new THREE.Mesh(new THREE.BoxGeometry(4.3, 0.68, 2.0), darkGlassMat); vWin.position.y = 1.68;
        const vCross1 = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.55, 2.04), new THREE.MeshBasicMaterial({ color: 0xdc2626 })); vCross1.position.set(0.2, 0.98, 0);
        const vCross2 = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.18, 2.04), new THREE.MeshBasicMaterial({ color: 0xdc2626 })); vCross2.position.set(0.2, 0.98, 0);
        const vLight = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.22, 0.85), new THREE.MeshBasicMaterial({ color: 0xef4444 })); vLight.position.set(-1.3, 2.3, 0);
        const wGeo = new THREE.CylinderGeometry(0.36, 0.36, 2.05, 10); wGeo.rotateX(Math.PI / 2);
        const wMat = new THREE.MeshLambertMaterial({ color: 0x1e293b });
        const wF = new THREE.Mesh(wGeo, wMat); wF.position.set(-1.45, 0.36, 0);
        const wR = new THREE.Mesh(wGeo, wMat); wR.position.set( 1.45, 0.36, 0);
        van.add(vBody, vWin, vCross1, vCross2, vLight, wF, wR);
        van.position.set(0, 0, -9.2);
        hc.add(van);
      }

      // Front pink/red flowerbed + neat dark-green shrubs + Twin Iconic Framing Trees!
      const flowers = new THREE.Mesh(new THREE.BoxGeometry(8.4, 0.55, 2.2), new THREE.MeshLambertMaterial({ color: 0xec4899 }));
      flowers.position.set(0, 0.28, -12.6);
      const shrubL = new THREE.Mesh(new THREE.BoxGeometry(10.5, 1.3, 2.0), new THREE.MeshLambertMaterial({ color: 0x1e4d23 })); shrubL.position.set(-12.5, 0.65, -11.5);
      const shrubR = new THREE.Mesh(new THREE.BoxGeometry(10.5, 1.3, 2.0), new THREE.MeshLambertMaterial({ color: 0x1e4d23 })); shrubR.position.set( 12.5, 0.65, -11.5);
      hc.add(flowers, shrubL, shrubR);
      addCampusTree(hc, -8.8, 0, -11.2, 1.35);
      addCampusTree(hc,  8.8, 0, -11.2, 1.40);

      hc.position.set(hx, hy - 0.1, hz);
      grp.add(hc);

      // 3. 🦆 生態池 (Zhoushan Rd Ecological Pond — grounded stone basin + wooden boardwalk!)
      const [ex, ey, ez] = H.ecoPond;
      const ep = new THREE.Group();
      const rim = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.05, 3.6, 28), stoneTrimMat);
      rim.scale.set(34, 1, 18); rim.position.y = -1.9;
      const water = new THREE.Mesh(new THREE.CylinderGeometry(0.93, 0.93, 0.25, 28), new THREE.MeshStandardMaterial({ color: 0x1e6f8c, metalness: 0.35, roughness: 0.2 }));
      water.scale.set(34, 1, 18); water.position.y = -0.15;
      const boardwalk = new THREE.Mesh(new THREE.BoxGeometry(26, 0.35, 3.2), woodMat);
      boardwalk.position.set(-4, 0.15, -13.5); boardwalk.rotation.y = 0.28;
      ep.add(rim, water, boardwalk);
      addCampusTree(ep, -24, -0.1, 8, 1.1);
      addCampusTree(ep,  22, -0.1, 6, 1.0);
      addCampusTree(ep,  10, -0.1, -12, 0.85);
      ep.position.set(ex, ey - 0.1, ez);
      grp.add(ep);
    }

    // -------------------------------------------------------------------------
    // (C) ⛩️ 台大大門古蹟 (1931 Historic NTU Main Gate) — 日治十三溝面磚＋雙側警衛室＋三拱門牌樓
    // -------------------------------------------------------------------------
    {
      const gPos = new THREE.Vector3(), gTan = new THREE.Vector3();
      sampleTrack(0.622, gPos, gTan, null);
      const gate = new THREE.Group();
      // Left & Right symmetric historic guardhouses (警衛室, safely outside ±11.6m guardrails!)
      [-1, 1].forEach((side) => {
        const px = side * 12.6;
        const base = new THREE.Mesh(new THREE.BoxGeometry(5.6, 4.2, 6.4), stoneTrimMat); base.position.set(px, -1.6, 0);
        const house = new THREE.Mesh(new THREE.BoxGeometry(5.2, 6.6, 6.0), khaki13Mat); house.position.set(px, 3.5, 0);
        const pil = new THREE.Mesh(new THREE.BoxGeometry(1.4, 7.6, 4.4), brick13Mat); pil.position.set(side * 10.2, 3.8, 0);
        const roof = new THREE.Mesh(new THREE.ConeGeometry(4.8, 2.4, 4), roofTileMat);
        roof.rotation.y = Math.PI / 4; roof.position.set(px, 8.0, 0);
        const win = new THREE.Mesh(new THREE.BoxGeometry(1.8, 2.6, 6.2), darkGlassMat); win.position.set(px, 3.6, 0);
        gate.add(base, house, pil, roof, win);
      });
      // Monumental central overhead 3-bay stone-and-brick beam with molded cornice
      const mainBeam = new THREE.Mesh(new THREE.BoxGeometry(23.6, 2.4, 3.4), khaki13Mat); mainBeam.position.set(0, 7.9, 0);
      const lowerMold = new THREE.Mesh(new THREE.BoxGeometry(24.2, 0.45, 3.8), stoneTrimMat); lowerMold.position.set(0, 6.6, 0);
      const topCorn = new THREE.Mesh(new THREE.BoxGeometry(25.0, 0.65, 4.2), stoneTrimMat); topCorn.position.set(0, 9.3, 0);
      const crownTrim = new THREE.Mesh(new THREE.BoxGeometry(21.0, 0.5, 3.2), brick13Mat); crownTrim.position.set(0, 9.8, 0);
      // Classical bronze/terracotta plaque (2-sided BoxGeometry -> 100% upright & non-mirrored!)
      const gateSign = makeSignBoard(15.5, 3.2, '國立臺灣大學', 'NATIONAL TAIWAN UNIVERSITY', '#7c2d12', '#fde68a');
      gateSign.position.set(0, 7.9, -1.82);
      gate.add(mainBeam, lowerMold, topCorn, crownTrim, gateSign);
      gate.position.copy(gPos);
      gate.rotation.y = Math.atan2(gTan.x, gTan.z);
      grp.add(gate);
    }

    // -------------------------------------------------------------------------
    // (D) 🔔 傅鐘 (Fu Bell Pavilion) — 椰林大道旁經典希臘式四柱石亭＋青銅鐘
    // -------------------------------------------------------------------------
    {
      const [fx, fy, fz] = H.fuBell;
      const fu = new THREE.Group();
      const base1 = new THREE.Mesh(new THREE.CylinderGeometry(5.2, 5.6, 3.6, 16), stoneTrimMat); base1.position.y = -1.6;
      const base2 = new THREE.Mesh(new THREE.CylinderGeometry(3.8, 4.0, 0.6, 16), whiteMat); base2.position.y = 0.5;
      for (const sx of [-1.7, 1.7]) {
        for (const sz of [-1.7, 1.7]) {
          const col = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 5.2, 10), whiteMat);
          col.position.set(sx, 3.3, sz);
          fu.add(col);
        }
      }
      const topSlab = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.85, 4.8), whiteMat); topSlab.position.y = 6.2;
      const bell = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.78, 1.35, 12), new THREE.MeshStandardMaterial({ color: 0x78502b, metalness: 0.65, roughness: 0.35 }));
      bell.position.y = 4.6;
      const fuSign = makeSignBoard(7.5, 2.0, '傅鐘', 'FU BELL', '#1e3a8a', '#fde047');
      fuSign.position.set(0, 7.6, 0);
      fu.add(base1, base2, topSlab, bell, fuSign);
      fu.position.set(fx, fy - 0.1, fz);
      grp.add(fu);
    }

    // -------------------------------------------------------------------------
    // (E) 🌴 椰林大道雙排羽狀大王椰子樹 (Curved 14-frond Royal Palms)
    // -------------------------------------------------------------------------
    {
      const palmPts = [];
      const tStart = 0.635, tEnd = 0.698;
      const pTmp = new THREE.Vector3(), rTmp = new THREE.Vector3();
      for (let i = 0; i <= 25; i++) {
        const t = tStart + (tEnd - tStart) * (i / 25);
        sampleTrack(t, pTmp, null, rTmp);
        for (const side of [-1, 1]) {
          palmPts.push([pTmp.x + rTmp.x * side * 10.6, pTmp.y, pTmp.z + rTmp.z * side * 10.6]);
        }
      }
      const nPalms = palmPts.length;
      const pTrunkIM = new THREE.InstancedMesh(
        new THREE.CylinderGeometry(0.24, 0.44, 11.4, 8),
        new THREE.MeshLambertMaterial({ map: makePalmTrunkTex() }),
        nPalms
      );
      const pShaftIM = new THREE.InstancedMesh(
        new THREE.CylinderGeometry(0.27, 0.29, 2.0, 8),
        new THREE.MeshLambertMaterial({ color: 0x2d7a36 }),
        nPalms
      );
      const frondGeo = createArchedFrondGeo();
      const frondMat = new THREE.MeshLambertMaterial({
        map: makePalmFrondTex(),
        alphaTest: 0.35,
        side: THREE.DoubleSide
      });
      const pFrondIM = new THREE.InstancedMesh(frondGeo, frondMat, nPalms * 14);
      let fIdx = 0;
      palmPts.forEach(([x, y, z], i) => {
        const hScale = 0.90 + ((i * 7) % 5) * 0.06;
        const trunkTopY = y + 10.2 * hScale;
        dm.position.set(x, y + 4.7 * hScale - 0.5, z);
        dm.rotation.set(0, i * 0.9, 0);
        dm.scale.set(1, hScale, 1);
        dm.updateMatrix();
        pTrunkIM.setMatrixAt(i, dm.matrix);

        dm.position.set(x, trunkTopY + 0.7, z);
        dm.scale.set(1, 1, 1);
        dm.updateMatrix();
        pShaftIM.setMatrixAt(i, dm.matrix);

        const crownY = trunkTopY + 1.55;
        for (let k = 0; k < 8; k++) {
          const yaw = (k / 8) * Math.PI * 2 + (i * 0.47);
          dm.position.set(x, crownY, z);
          dm.rotation.order = 'YXZ';
          dm.rotation.set(0.18 + (k % 2) * 0.14, yaw, 0);
          dm.scale.set(0.95, 0.95, 0.95);
          dm.updateMatrix();
          pFrondIM.setMatrixAt(fIdx++, dm.matrix);
        }
        for (let k = 0; k < 6; k++) {
          const yaw = (k / 6) * Math.PI * 2 + (i * 0.47) + 0.32;
          dm.position.set(x, crownY + 0.25, z);
          dm.rotation.order = 'YXZ';
          dm.rotation.set(-0.42 - (k % 2) * 0.16, yaw, 0);
          dm.scale.set(0.82, 0.85, 0.82);
          dm.updateMatrix();
          pFrondIM.setMatrixAt(fIdx++, dm.matrix);
        }
      });
      dm.rotation.order = 'XYZ';
      grp.add(pTrunkIM, pShaftIM, pFrondIM);
    }

    // -------------------------------------------------------------------------
    // (F) 🏟️ 綜合體育館 (新體) — 多道白色鋼構拱肋巨型弧形屋頂＋玻璃帷幕大廳 ＋ 🏃 台大田徑場
    // -------------------------------------------------------------------------
    {
      const [sx, sy, sz] = H.sportsCenter;
      const sc = new THREE.Group();
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(74, 4.2, 70), concMat); plinth.position.y = -2.0;
      const baseWall = new THREE.Mesh(new THREE.BoxGeometry(66, 14.5, 62), creamWallMat); baseWall.position.y = 7.25;
      // Front grand glass atrium facing West (-X, Xinsheng S Rd)
      const atrium = new THREE.Mesh(new THREE.BoxGeometry(4.5, 13.0, 44), blueGlassMat); atrium.position.set(-32.5, 7.0, 0);
      // Iconic sweeping vaulted white stadium roof
      const dome = new THREE.Mesh(
        new THREE.CylinderGeometry(31, 33, 68, 20, 1, false, 0, Math.PI),
        whiteMat
      );
      dome.rotation.z = Math.PI / 2; dome.position.set(0, 14.2, 0); dome.scale.set(0.36, 1, 1.0);
      // 9 exposed structural steel arch ribs across the vaulted roof!
      for (let rx = -30; rx <= 30; rx += 7.5) {
        const rib = new THREE.Mesh(new THREE.TorusGeometry(32.0, 0.55, 6, 20, Math.PI), concMat);
        rib.rotation.y = Math.PI / 2; rib.position.set(rx, 14.2, 0); rib.scale.set(1.0, 0.38, 1.0);
        sc.add(rib);
      }
      // Grand stepped stairs facing Xinsheng S Rd
      for (let st = 0; st < 4; st++) {
        const sMesh = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.6, 36 + st * 2), stoneTrimMat);
        sMesh.position.set(-35.5 - st * 1.6, 1.8 - st * 0.45, 0);
        sc.add(sMesh);
      }
      const scSign = makeSignBoard(26, 6.0, '臺大綜合體育館 (新體)', 'NTU SPORTS CENTER', '#1e3a8a', '#38bdf8');
      scSign.position.set(-35.0, 13.5, 0); scSign.rotation.y = Math.PI / 2;
      sc.add(plinth, baseWall, atrium, dome, scSign);
      sc.position.set(sx, sy - 0.1, sz);
      grp.add(sc);

      // 🏃 台大田徑場 (Grounded raised terrace with rounded stadium red running track + green soccer field!)
      const [fx, fy, fz] = H.trackField;
      const fld = new THREE.Group();
      const fPlinth = new THREE.Mesh(new THREE.BoxGeometry(96, 3.8, 168), concMat); fPlinth.position.y = -2.0;
      const redMid = new THREE.Mesh(new THREE.BoxGeometry(88, 0.2, 100), new THREE.MeshLambertMaterial({ color: 0xb84635 })); redMid.position.y = -0.02;
      const redCapN = new THREE.Mesh(new THREE.CylinderGeometry(44, 44, 0.2, 24), new THREE.MeshLambertMaterial({ color: 0xb84635 })); redCapN.position.set(0, -0.02, -50);
      const redCapS = new THREE.Mesh(new THREE.CylinderGeometry(44, 44, 0.2, 24), new THREE.MeshLambertMaterial({ color: 0xb84635 })); redCapS.position.set(0, -0.02,  50);
      const grMid = new THREE.Mesh(new THREE.BoxGeometry(62, 0.24, 98), new THREE.MeshLambertMaterial({ color: 0x2e8540 })); grMid.position.y = 0.01;
      const grCapN = new THREE.Mesh(new THREE.CylinderGeometry(31, 31, 0.24, 24), new THREE.MeshLambertMaterial({ color: 0x2e8540 })); grCapN.position.set(0, 0.01, -49);
      const grCapS = new THREE.Mesh(new THREE.CylinderGeometry(31, 31, 0.24, 24), new THREE.MeshLambertMaterial({ color: 0x2e8540 })); grCapS.position.set(0, 0.01,  49);
      // Covered grandstand (司令台) along West side
      const stand = new THREE.Mesh(new THREE.BoxGeometry(8, 5.5, 36), whiteMat); stand.position.set(-46, 2.75, 0);
      const sRoof = new THREE.Mesh(new THREE.BoxGeometry(11, 0.6, 38), concMat); sRoof.position.set(-45, 6.2, 0);
      fld.add(fPlinth, redMid, redCapN, redCapS, grMid, grCapN, grCapS, stand, sRoof);
      fld.position.set(fx, fy - 0.12, fz);
      grp.add(fld);
    }

    // -------------------------------------------------------------------------
    // (G) 🔭 天文數學館 (14F Modern Twin-Volume Tower + Observatory Dome) + 🌙 醉月湖 + 🌳 社科圖 (伊東豊雄樹狀柱)
    // -------------------------------------------------------------------------
    {
      // 1. 天文數學館
      const [ax, ay, az] = H.astroMath;
      const am = new THREE.Group();
      const amPlinth = new THREE.Mesh(new THREE.BoxGeometry(58, 4.0, 32), concMat); amPlinth.position.y = -2.0;
      const towerHigh = new THREE.Mesh(
        new THREE.BoxGeometry(32, 46, 24),
        new THREE.MeshLambertMaterial({ map: makeDetailedFacadeTex('#cbd5e1', '#0369a1', '#e2e8f0', 6, 14, 'glass') })
      );
      towerHigh.position.set(-10, 23, 0);
      const towerMid = new THREE.Mesh(
        new THREE.BoxGeometry(24, 34, 26),
        new THREE.MeshLambertMaterial({ map: makeDetailedFacadeTex('#94a3b8', '#0284c7', '#f1f5f9', 5, 10, 'glass') })
      );
      towerMid.position.set(16, 17, 1.5);
      // Crisp horizontal sunshade louver fins on the tall tower
      for (let fy = 6; fy <= 42; fy += 6) {
        const fin = new THREE.Mesh(new THREE.BoxGeometry(33.2, 0.45, 25.2), whiteMat);
        fin.position.set(-10, fy, 0);
        am.add(fin);
      }
      // Rooftop Astronomical Observatory Dome with dark telescope slit!
      const obsBase = new THREE.Mesh(new THREE.CylinderGeometry(6.8, 7.2, 2.2, 16), concMat); obsBase.position.set(-14, 47.0, 0);
      const obsDome = new THREE.Mesh(new THREE.SphereGeometry(6.6, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), whiteMat); obsDome.position.set(-14, 48.0, 0);
      const obsSlit = new THREE.Mesh(new THREE.BoxGeometry(1.4, 5.8, 6.8), darkGlassMat); obsSlit.position.set(-14, 51.0, -2.5);
      const amSign = makeSignBoard(24, 5.5, '天文數學館', 'ASTRO-MATH BUILDING', '#0f172a', '#38bdf8');
      amSign.position.set(0, 38, -14.2);
      am.add(amPlinth, towerHigh, towerMid, obsBase, obsDome, obsSlit, amSign);
      am.position.set(ax, ay - 0.1, az);
      grp.add(am);

      // 2. 🌙 醉月湖＋湖心亭 (Grounded pond + red-roofed octagon pavilion + wooden bridge!)
      const [mx, my, mz] = H.moonLake;
      const ml = new THREE.Group();
      const lRim = new THREE.Mesh(new THREE.CylinderGeometry(45, 47, 3.6, 28), stoneTrimMat); lRim.position.y = -1.9;
      const lWater = new THREE.Mesh(new THREE.CylinderGeometry(43, 43, 0.25, 28), new THREE.MeshStandardMaterial({ color: 0x1e6087, metalness: 0.3, roughness: 0.2 })); lWater.position.y = -0.1;
      const pavDeck = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 6.0, 0.8, 8), stoneTrimMat); pavDeck.position.y = 0.4;
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * Math.PI * 2;
        const pCol = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 3.4, 6), brick13Mat);
        pCol.position.set(Math.cos(a) * 4.4, 2.4, Math.sin(a) * 4.4);
        ml.add(pCol);
      }
      const pavRoof1 = new THREE.Mesh(new THREE.ConeGeometry(6.6, 2.6, 8), roofTileMat); pavRoof1.position.y = 5.3;
      const pavRoof2 = new THREE.Mesh(new THREE.ConeGeometry(3.6, 1.8, 8), roofTileMat); pavRoof2.position.y = 7.0;
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.35, 38), woodMat); bridge.position.set(0, 0.45, -22);
      ml.add(lRim, lWater, pavDeck, pavRoof1, pavRoof2, bridge);
      ml.position.set(mx, my - 0.1, mz);
      grp.add(ml);

      // 3. 🌳 辜振甫紀念圖書館 (社科圖 — Toyo Ito iconic transparent glass box + white tree-funnel columns!)
      const [kx, ky, kz] = H.kooLib;
      const koo = new THREE.Group();
      const kPlinth = new THREE.Mesh(new THREE.BoxGeometry(66, 4.0, 44), stoneTrimMat); kPlinth.position.y = -2.0;
      // 12 Iconic white flaring tree-like funnel columns visible INSIDE the transparent glass pavilion!
      for (let cx = -21; cx <= 21; cx += 14) {
        for (let cz = -11; cz <= 11; cz += 11) {
          const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.48, 8.2, 10), whiteMat);
          stem.position.set(cx, 4.1, cz);
          const flare = new THREE.Mesh(new THREE.CylinderGeometry(3.8, 0.65, 3.2, 12), whiteMat);
          flare.position.set(cx, 9.6, cz);
          koo.add(stem, flare);
        }
      }
      // Transparent floor-to-ceiling glass walls + ultra-thin white floating roof slab + green roof lawn
      const kGlass = new THREE.Mesh(new THREE.BoxGeometry(58, 11.2, 36), clearGlassMat); kGlass.position.y = 5.6;
      const kRoof = new THREE.Mesh(new THREE.BoxGeometry(66, 1.1, 44), whiteMat); kRoof.position.y = 11.6;
      const kGreen = new THREE.Mesh(new THREE.BoxGeometry(62, 0.3, 40), new THREE.MeshLambertMaterial({ color: 0x4b9342 })); kGreen.position.y = 12.25;
      const kSign = makeSignBoard(24, 5.2, '社科圖 (辜振甫圖書館)', 'TOYO ITO · KOO LIBRARY', '#1e293b', '#f8fafc');
      kSign.position.set(0, 14.5, -20.0);
      koo.add(kPlinth, kGlass, kRoof, kGreen, kSign);
      koo.position.set(kx, ky - 0.1, kz);
      grp.add(koo);
    }

    // -------------------------------------------------------------------------
    // (H) 🏪 長興 7-11 + 🏀 臺北和平籃球館 + 🚇 捷運科技大樓站 + 🏫 國北教大門
    // -------------------------------------------------------------------------
    {
      // 1. 長興 7-11 統一超商商場
      const [sx, sy, sz] = H.changHsing711;
      const s7 = new THREE.Group();
      const s7Plinth = new THREE.Mesh(new THREE.BoxGeometry(20, 4.0, 34), concMat); s7Plinth.position.y = -2.0;
      const s7Body = new THREE.Mesh(new THREE.BoxGeometry(17, 7.6, 31), whiteMat); s7Body.position.y = 3.8;
      // Brightly lit glass convenience store storefront facing Keelung Rd (-X)
      const s7Shop = new THREE.Mesh(new THREE.BoxGeometry(0.6, 3.8, 25), warmGlowMat); s7Shop.position.set(-8.6, 2.0, 0);
      const s7Glass = new THREE.Mesh(new THREE.BoxGeometry(0.9, 4.0, 26), clearGlassMat); s7Glass.position.set(-8.7, 2.0, 0);
      // Iconic cantilevered 7-ELEVEN fascia canopy
      const s7Canopy = new THREE.Mesh(new THREE.BoxGeometry(19.6, 2.8, 33.4), new THREE.MeshBasicMaterial({ map: make711Tex() }));
      s7Canopy.position.y = 6.2;
      s7.add(s7Plinth, s7Body, s7Shop, s7Glass, s7Canopy);
      s7.position.set(sx, sy - 0.1, sz); s7.rotation.y = klYaw;
      grp.add(s7);

      // 2. 🏀 臺北和平籃球館 (Dark charcoal sculpted geometric arena + champagne gold accent fins)
      const [px, py, pz] = H.peaceArena;
      const pa = new THREE.Group();
      const paPlinth = new THREE.Mesh(new THREE.BoxGeometry(68, 4.2, 56), concMat); paPlinth.position.y = -2.0;
      const paBody = new THREE.Mesh(new THREE.BoxGeometry(62, 23, 50), new THREE.MeshLambertMaterial({ color: 0x2d3748 })); paBody.position.y = 11.5;
      const paTop = new THREE.Mesh(new THREE.BoxGeometry(65, 3.5, 53), new THREE.MeshLambertMaterial({ color: 0x1e293b })); paTop.position.y = 22.8;
      const paGold = new THREE.Mesh(new THREE.BoxGeometry(66, 1.4, 54), new THREE.MeshStandardMaterial({ color: 0xd99b26, metalness: 0.65, roughness: 0.3 })); paGold.position.y = 18.5;
      for (let fz = -20; fz <= 20; fz += 8) {
        const fin = new THREE.Mesh(new THREE.BoxGeometry(64.5, 16, 0.9), new THREE.MeshLambertMaterial({ color: 0x475569 }));
        fin.position.set(0, 10, fz);
        pa.add(fin);
      }
      const paSign = makeSignBoard(28, 6.5, '臺北和平籃球館', 'TAIPEI HEPING ARENA', '#1e293b', '#f59e0b');
      paSign.position.set(33.2, 14, 0); paSign.rotation.y = Math.PI / 2;
      pa.add(paPlinth, paBody, paTop, paGold, paSign);
      pa.position.set(px, py - 0.1, pz);
      grp.add(pa);

      // 3. 🚇 捷運科技大樓站 (Authentic Brown-Line elevated arched station straddling Fuxing S Rd!)
      const [tx, ty, tz] = H.mrtTech;
      const mt = new THREE.Group();
      const mtDeck = new THREE.Mesh(new THREE.BoxGeometry(20, 1.4, 66), concMat); mtDeck.position.set(0, 8.8, 0);
      const mtRoof = new THREE.Mesh(new THREE.CylinderGeometry(11.5, 11.5, 66, 14, 1, false, 0, Math.PI), mrtBrownMat);
      mtRoof.rotation.z = Math.PI / 2; mtRoof.rotation.y = Math.PI / 2; mtRoof.scale.set(1, 0.34, 1); mtRoof.position.set(0, 13.8, 0);
      [-9.8, 9.8].forEach((sxM) => {
        const gWall = new THREE.Mesh(new THREE.BoxGeometry(0.45, 4.4, 62), clearGlassMat); gWall.position.set(sxM, 11.4, 0);
        const trim = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.7, 66), whiteMat); trim.position.set(sxM, 13.8, 0);
        mt.add(gWall, trim);
      });
      const mtSign = makeSignBoard(22, 5.0, '捷運科技大樓站', 'TECH BUILDING MRT (BR08)', '#78350f', '#fde047');
      mtSign.position.set(0, 12.6, 33.4);
      mt.add(mtDeck, mtRoof, mtSign);
      mt.position.set(tx, ty, tz);
      grp.add(mt);

      // 4. 🏫 國北教大門 (NTUE Gate)
      const [nx, ny, nz] = H.ntueGate;
      const ntue = new THREE.Group();
      const nP1 = new THREE.Mesh(new THREE.BoxGeometry(1.8, 6.2, 1.8), whiteMat); nP1.position.set(-10, 3.1, 0);
      const nP2 = new THREE.Mesh(new THREE.BoxGeometry(1.8, 6.2, 1.8), whiteMat); nP2.position.set( 10, 3.1, 0);
      const nBoard = makeSignBoard(21, 4.8, '國立臺北教育大學', 'NTUE', '#1d4ed8', '#ffffff'); nBoard.position.set(0, 6.4, 0);
      ntue.add(nP1, nP2, nBoard);
      ntue.position.set(nx, ny - 0.1, nz + 14);
      grp.add(ntue);
    }

    // -------------------------------------------------------------------------
    // (I) 🧇 小木屋鬆餅 + 🏮 鹿鳴堂 + 🏫 大考中心 + 🚇 捷運公館站 + 🏢 台大二活
    // -------------------------------------------------------------------------
    {
      // 1. 🧇 小木屋鬆餅 (Cozy timber log cabin + overhanging porch + striped awning + glowing order counter!)
      const [wx, wy, wz] = H.waffleHut;
      const hut = new THREE.Group();
      const wPlinth = new THREE.Mesh(new THREE.BoxGeometry(13.5, 3.8, 11.0), concMat); wPlinth.position.y = -1.9;
      const wBody = new THREE.Mesh(new THREE.BoxGeometry(9.6, 4.0, 6.8), woodMat); wBody.position.y = 2.0;
      // Steep A-frame gable roof (3-sided prism)
      const wRoofGeo = new THREE.CylinderGeometry(5.6, 5.6, 11.2, 3);
      wRoofGeo.rotateZ(Math.PI / 2);
      const wRoof = new THREE.Mesh(wRoofGeo, roofTileMat); wRoof.scale.set(1, 0.56, 1.0); wRoof.position.y = 5.4;
      // Front cantilevered awning & glowing waffle counter window facing North (-Z toward Zhoushan Rd!)
      const awning = new THREE.Mesh(new THREE.BoxGeometry(9.8, 0.18, 2.6), new THREE.MeshLambertMaterial({ map: makeAwningTex() }));
      awning.position.set(0, 3.3, -4.4); awning.rotation.x = 0.28;
      const counterWin = new THREE.Mesh(new THREE.BoxGeometry(6.8, 1.8, 0.3), warmGlowMat); counterWin.position.set(0, 2.2, -3.5);
      [-4.2, 4.2].forEach((pxW) => {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 3.2, 6), woodMat);
        post.position.set(pxW, 1.6, -5.2);
        hut.add(post);
      });
      const wSign = makeSignBoard(9.8, 2.4, '小木屋鬆餅', 'NTU WAFFLE HUT', '#78350f', '#fde047');
      wSign.position.set(0, 4.7, -3.7);
      hut.add(wPlinth, wBody, wRoof, awning, counterWin, wSign);
      hut.position.set(wx, wy - 0.1, wz);
      grp.add(hut);

      // 2. 🏮 鹿鳴堂 (Classic Chinese double-tier curved-eave auditorium roof + colonnade!)
      const [rx, ry, rz] = H.luMingHall;
      const lm = new THREE.Group();
      const lmPlinth = new THREE.Mesh(new THREE.BoxGeometry(44, 4.0, 28), stoneTrimMat); lmPlinth.position.y = -2.0;
      const lmBody = new THREE.Mesh(new THREE.BoxGeometry(38, 11.0, 22), creamWallMat); lmBody.position.y = 5.5;
      // Red front gallery columns
      for (let cx = -16; cx <= 16; cx += 4.0) {
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 9.8, 8), brick13Mat);
        col.position.set(cx, 4.9, -11.8);
        lm.add(col);
      }
      // Double-tier green glazed Chinese hip roof
      const lmRoof1 = new THREE.Mesh(new THREE.ConeGeometry(28, 4.2, 4), roofGreenMat);
      lmRoof1.rotation.y = Math.PI / 4; lmRoof1.scale.set(1.15, 1, 0.72); lmRoof1.position.y = 12.8;
      const lmMid = new THREE.Mesh(new THREE.BoxGeometry(24, 2.4, 14), brick13Mat); lmMid.position.y = 14.5;
      const lmRoof2 = new THREE.Mesh(new THREE.ConeGeometry(18, 3.4, 4), roofGreenMat);
      lmRoof2.rotation.y = Math.PI / 4; lmRoof2.scale.set(1.15, 1, 0.72); lmRoof2.position.y = 17.0;
      const lmSign = makeSignBoard(15, 3.6, '鹿鳴堂', 'LUMING HALL', '#991b1b', '#fef08a');
      lmSign.position.set(0, 10.6, -12.4);
      lm.add(lmPlinth, lmBody, lmRoof1, lmMid, lmRoof2, lmSign);
      lm.position.set(rx, ry - 0.1, rz); lm.rotation.y = 0.42;
      grp.add(lm);

      // 3. 大考中心 + 捷運公館站 (Classic green curved glass canopy) + 台大二活
      const [cx, cy, cz] = H.ceec;
      const ceecSign = makeSignBoard(18, 4.4, '大學入學考試中心', 'CEEC 大考中心', '#1e3a8a', '#fde047');
      ceecSign.position.set(cx, cy + 11.5, cz + 12);
      grp.add(ceecSign);

      const [gx, gy, gz] = H.mrtGongguan;
      const gg = new THREE.Group();
      const ggPlinth = new THREE.Mesh(new THREE.BoxGeometry(16, 3.8, 22), concMat); ggPlinth.position.y = -1.9;
      const ggGlass = new THREE.Mesh(new THREE.BoxGeometry(12, 4.4, 18), clearGlassMat); ggGlass.position.y = 2.2;
      const ggArch = new THREE.Mesh(
        new THREE.CylinderGeometry(7.2, 7.2, 20, 14, 1, false, 0, Math.PI),
        new THREE.MeshLambertMaterial({ color: 0x15803d })
      );
      ggArch.rotation.z = Math.PI / 2; ggArch.rotation.y = Math.PI / 2; ggArch.scale.set(1, 0.35, 1); ggArch.position.y = 4.5;
      const ggSign = makeSignBoard(16, 4.0, '捷運公館站', 'GONGGUAN MRT (G07)', '#15803d', '#ffffff');
      ggSign.position.set(0, 7.8, 0); ggSign.rotation.y = Math.PI * 0.25;
      gg.add(ggPlinth, ggGlass, ggArch, ggSign);
      gg.position.set(gx, gy - 0.1, gz);
      grp.add(gg);

      const [ex, ey, ez] = H.ntu2ndAct;
      const e2Sign = makeSignBoard(20, 4.8, '臺大第二活動中心 (二活)', 'NTU 2ND STUDENT CENTER', '#0f172a', '#38bdf8');
      e2Sign.position.set(ex - 16, ey + 18, ez); e2Sign.rotation.y = -Math.PI * 0.25;
      grp.add(e2Sign);
    }

    // 5. 台式綠底白字路牌 (2-sided BoxGeometry -> 永遠正向不反字!)
    const streetSigns = [
      [0.068, '基隆路三段', '台科大・長興7-11・往敦化南路 ↑'],
      [0.275, '和平東路二段', '國北教・往 科技大樓 ↑'],
      [0.365, '復興南路二段', '捷運文湖線・往 台大後門 ↑'],
      [0.460, '辛亥路二段', '社科圖・天文數學館 ↑'],
      [0.595, '新生南路三段', '新體・往 台大大門 ↑'],
      [0.665, '椰林大道', '傅鐘・直衝 振興草坪與總圖 ↑'],
      [0.768, '舟山路', '生態池・小木屋・鹿鳴堂・大考中心 ↑'],
      [0.875, '羅斯福路四段', '捷運公館站・台大二活 ↑']
    ];
    const postMat = new THREE.MeshLambertMaterial({ color: 0x64748b });
    const spPos = new THREE.Vector3(), spTan = new THREE.Vector3();
    streetSigns.forEach(([tVal, title, sub]) => {
      sampleTrack(tVal, spPos, spTan, null);
      const sg = new THREE.Group();
      const postL = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 6.8, 6), postMat); postL.position.set( 9.4, 3.4, 0);
      const postR = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 6.8, 6), postMat); postR.position.set(-9.4, 3.4, 0);
      const bar = new THREE.Mesh(new THREE.BoxGeometry(19.2, 0.35, 0.35), postMat); bar.position.set(0, 6.6, 0);
      const board = makeSignBoard(8.8, 2.5, title, sub);
      board.position.set(0, 6.6, 0);
      sg.add(postL, postR, bar, board);
      sg.position.copy(spPos);
      sg.rotation.y = Math.atan2(spTan.x, spTan.z);
      grp.add(sg);
    });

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
