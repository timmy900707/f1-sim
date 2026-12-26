import * as THREE from 'three';

// 台灣大學大獎賽 (National Taiwan University Grand Prix) v8b (Pass 1 + Pass 2: 基隆路三段全段精雕：癌醫・老街屋・男一舍・長興7-11/星巴克/MOS/ADAM商店街・長興BOT太子學舍) — 1:1 Real OSM Street Circuit (6.225 km, Counter-Clockwise)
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
    const osmBldgs = [[-82.2,553.6,75.7,72.6,39.6,-0.823,1,0.1],[827.0,-455.7,48.7,53.4,65.0,-1.579,1,0.34],[-453.2,-424.7,90.6,37.5,46.2,0.01,1,0.42],[280.5,239.6,80.2,49.9,32.0,-0.95,1,0.43],[112.0,-302.0,168.7,26.2,26.4,3.126,1,0.43],[-729.4,-433.5,40.8,42.2,65.0,1.43,1,0.27],[104.2,520.9,89.3,85.5,14.5,-2.385,2,0.25],[-430.4,-559.7,31.8,54.7,59.4,1.574,1,0.44],[121.7,104.0,178.7,36.9,14.5,0.408,2,0.42],[705.4,-580.4,49.3,28.6,62.7,1.566,1,0.3],[274.1,-890.7,49.3,31.2,56.1,1.556,1,0.28],[-373.3,-377.8,76.3,45.6,24.7,0.011,2,0.47],[-39.4,-435.6,50.7,23.8,65.0,2.535,1,0.46],[330.6,-270.2,71.8,45.0,24.0,-0.641,2,0.39],[-282.5,21.1,112.5,45.8,14.5,0.015,2,-0.81],[38.1,-423.6,30.0,36.6,65.0,-1.602,1,0.45],[711.8,-816.5,39.3,31.3,57.0,-0.052,1,0.26],[-624.1,594.2,79.3,35.7,24.7,-0.772,2,-0.61],[714.3,-427.0,32.8,31.9,65.0,-0.005,1,0.35],[120.0,-749.7,91.3,30.7,24.0,2.994,1,0.29],[-220.1,665.3,64.3,42.9,24.0,-2.439,2,-0.08],[691.8,-470.9,32.4,30.8,65.0,-0.012,1,0.33],[-748.0,-600.3,44.9,53.6,24.7,3.039,2,0.31],[-529.3,194.2,93.2,34.3,18.0,0.014,2,-0.59],[714.5,-370.5,33.0,32.5,52.8,-1.57,1,0.36],[622.8,-317.0,46.2,17.5,65.0,-2.41,1,0.42],[713.4,-627.9,32.2,25.8,62.7,-1.577,1,0.29],[911.8,-688.5,29.1,33.8,52.8,3.081,1,0.28],[327.0,-695.8,45.6,41.9,26.4,-0.07,1,0.27],[446.7,-881.7,30.9,26.0,62.7,-0.082,1,0.25],[-429.4,540.1,69.0,50.0,14.5,-0.923,0,-0.54],[-44.2,-415.3,59.0,12.7,65.0,-0.032,1,0.46],[310.4,-410.2,57.4,37.9,22.0,2.914,1,0.38],[830.7,-558.9,39.1,23.1,52.8,-0.005,1,0.31],[271.2,-293.6,57.7,56.5,14.5,-1.576,2,0.39],[172.6,326.5,78.1,25.2,24.0,-0.816,1,0.37],[511.5,-874.9,31.1,26.6,56.1,3.068,1,0.25],[-405.4,358.3,64.3,48.8,14.5,-3.119,0,-0.9],[-246.1,-321.3,113.1,27.4,14.5,-3.123,2,0.48],[-297.9,-19.8,112.5,26.8,14.5,-3.127,0,-0.79],[826.9,-705.5,46.1,17.8,52.8,-0.06,1,0.27],[-802.7,-68.0,53.6,26.8,30.0,-0.091,1,-0.09],[620.9,-818.2,70.9,24.9,24.0,-0.058,2,0.25],[-710.6,-601.6,54.4,47.5,16.3,0.246,2,0.31],[480.4,-877.7,28.6,26.1,56.1,-0.074,1,0.25],[-252.2,710.1,60.1,27.7,24.7,0.03,2,-0.14],[805.6,-155.9,163.7,18.6,13.0,2.438,2,0.41],[-403.6,-603.1,31.4,38.1,33.0,3.132,1,0.45],[-533.7,137.0,46.1,92.7,9.0,1.585,0,-0.58],[321.0,18.0,69.5,38.0,14.5,0.747,2,0.47],[-760.1,335.9,33.2,29.1,39.6,0.819,1,-0.76],[249.2,72.3,48.8,59.2,13.2,2.471,2,0.46],[-160.0,629.1,56.8,29.1,22.0,0.031,1,-0.01],[-483.8,-553.3,34.6,47.7,21.9,1.585,2,0.41],[-289.5,-565.8,56.0,63.6,9.9,3.125,2,0.46],[432.8,132.9,44.4,48.0,16.5,-0.662,2,0.47],[-669.7,255.9,70.7,29.7,16.5,0.025,2,-0.78],[217.3,417.6,61.6,38.5,14.5,-2.386,2,0.35],[-428.0,417.7,65.7,39.9,13.0,1.424,2,-0.88],[385.3,-678.7,49.3,29.8,23.1,3.091,0,0.26],[-311.4,782.4,50.9,26.8,24.7,-1.561,2,-0.25],[-443.4,806.2,40.7,22.6,36.3,0.222,1,-0.33],[-355.7,124.8,86.8,25.9,14.5,0.014,0,-0.75],[597.2,6.0,74.3,18.2,24.0,2.336,2,0.47],[-4.7,529.8,56.0,23.7,24.0,-2.384,0,0.17],[869.8,-686.1,30.6,19.6,52.8,1.498,1,0.28],[-394.6,439.2,46.3,27.8,24.0,-1.718,2,-0.89],[441.1,-670.5,52.6,35.1,16.5,3.077,2,0.25],[-897.8,3.9,44.0,18.9,36.0,-1.666,1,-0.19],[-443.1,-61.5,80.1,22.6,16.5,-3.124,0,-0.67],[719.0,-503.8,54.4,24.8,22.0,1.565,3,0.32],[479.7,87.7,42.2,41.7,16.5,2.315,2,0.48],[-678.1,223.4,68.1,25.3,16.5,-3.116,2,-0.32],[554.1,-214.4,44.2,29.2,22.0,2.34,0,0.45],[188.5,-879.5,39.4,35.4,19.8,3.127,2,0.28],[-589.4,243.9,55.7,29.9,16.5,-3.128,2,-0.84],[261.6,-644.9,43.2,28.6,21.9,-1.583,2,0.31],[53.1,466.5,84.5,13.3,24.0,0.755,2,0.25],[129.1,-811.1,39.5,18.4,36.3,-0.149,1,0.29],[38.0,506.7,55.6,18.9,24.7,-0.816,2,0.21],[-167.3,-25.7,32.6,60.1,13.0,1.585,2,-0.85],[637.6,-772.7,43.9,24.0,24.0,3.09,2,0.25],[-825.5,-27.8,23.9,50.3,21.0,3.075,2,-0.14],[-87.6,-283.5,71.2,24.4,14.5,-0.03,2,0.47],[-125.6,-320.6,71.3,23.3,14.5,3.137,2,0.47],[821.4,-795.9,38.3,38.4,16.3,-1.572,2,0.27],[-796.7,-19.4,52.3,21.5,21.0,1.389,2,-0.14],[384.7,-657.6,49.0,20.6,23.1,-0.062,2,0.26],[495.8,-640.3,67.0,20.9,16.5,3.066,2,0.25],[-172.0,-280.8,54.4,28.9,14.5,3.127,2,0.48],[-771.6,-439.1,44.8,33.0,15.0,-3.06,2,0.27],[132.3,187.9,54.5,40.9,9.9,0.752,2,0.4],[-890.5,84.7,27.8,21.8,36.0,-2.384,1,-0.27],[-643.4,133.3,89.4,24.6,9.9,-3.126,0,-0.46],[83.6,-696.1,91.3,14.3,16.5,2.986,2,0.3],[592.2,-613.1,40.5,20.0,26.4,-0.04,1,0.25],[94.9,-710.4,91.2,14.0,16.5,-0.154,2,0.29],[-364.0,163.2,80.9,39.3,6.6,-3.127,0,-0.74],[638.5,-610.8,38.2,20.8,26.4,-0.049,1,0.26],[683.2,-613.8,71.9,12.6,23.1,-1.596,2,0.29],[205.3,373.2,35.0,16.3,36.3,-0.878,1,0.37],[138.3,-436.5,54.2,17.4,21.9,-0.026,2,0.42],[99.6,236.5,41.1,19.0,26.4,-2.491,0,0.38],[-795.4,-301.5,36.6,30.5,18.0,-1.649,2,0.15],[199.8,-579.1,89.4,16.8,13.2,1.559,2,0.33],[-43.4,609.9,81.2,16.6,14.5,0.754,2,0.1],[-867.7,-54.8,44.8,20.7,21.0,-0.095,2,-0.12],[716.4,-337.2,36.1,24.5,21.9,1.559,3,0.37],[-864.4,-23.4,32.2,28.4,21.0,-1.654,2,-0.15],[520.4,-610.3,44.4,26.1,16.5,-0.061,2,0.25],[629.8,-405.9,39.5,24.4,19.8,-2.377,2,0.35],[205.6,-666.6,32.2,14.7,39.6,1.555,1,0.31],[-287.1,336.6,32.4,26.1,22.0,-2.51,1,-0.94],[-191.1,153.4,56.4,22.2,14.5,0.013,2,-0.95],[546.3,-874.0,31.2,26.4,21.9,-0.061,2,0.25],[-779.3,-258.6,32.3,30.8,18.0,-1.651,2,0.11],[-380.4,-418.0,34.9,35.0,14.5,3.135,2,0.44],[880.1,-477.9,58.1,15.8,19.1,-2.371,2,0.33],[-444.7,-603.1,23.7,36.9,19.8,0.008,2,0.44],[-170.3,17.4,36.0,32.9,14.5,-3.131,2,-0.85],[254.6,-588.6,64.1,16.1,16.5,-1.585,2,0.33],[-189.8,457.9,40.0,17.7,24.0,0.642,2,0.09],[296.6,-491.1,72.9,17.2,13.5,-1.634,2,0.36],[-447.7,-369.5,34.5,33.7,14.5,-3.124,2,0.42],[494.7,-677.9,32.3,19.1,26.4,3.085,1,0.25],[-870.3,12.4,31.8,28.3,18.0,1.482,2,-0.19],[636.0,-523.7,36.2,27.2,16.3,3.091,2,0.32],[194.0,-739.9,32.7,21.9,22.0,2.99,1,0.29],[332.3,-895.2,28.1,25.4,21.9,-0.059,2,0.27],[-307.4,868.0,26.1,25.8,23.1,-2.439,2,-0.29],[265.0,-814.4,23.5,16.7,39.6,-1.588,1,0.28],[-533.2,169.8,91.2,18.6,9.0,-3.128,0,-0.58],[437.4,-647.1,38.3,23.7,16.5,-0.065,2,0.25],[-127.4,-449.0,45.3,20.0,16.5,2.524,2,0.48],[115.6,133.3,164.8,20.0,4.5,-2.734,2,0.41],[-508.6,-1.1,46.8,31.5,9.9,-1.556,0,-0.61],[482.9,-132.8,42.3,15.7,21.9,2.327,2,0.47],[361.0,-786.4,35.2,17.1,24.0,-0.053,3,0.26],[198.5,-809.1,30.2,21.5,22.0,1.544,3,0.28],[715.6,-776.1,42.3,24.6,13.5,1.551,2,0.26],[-132.6,385.6,49.6,19.5,14.5,0.665,2,0.17],[817.8,-756.6,40.3,25.7,13.5,3.095,2,0.27],[-779.0,-346.8,36.4,31.3,12.0,-2.93,2,0.19],[909.1,-643.0,20.7,30.1,21.9,-1.646,2,0.29],[-903.7,59.1,47.5,31.6,9.0,-2.41,2,-0.25],[-151.5,332.5,73.6,9.6,19.1,-0.924,2,-0.95],[-433.3,852.7,30.7,13.2,33.0,-1.345,1,-0.32],[50.6,439.1,34.8,28.3,13.5,0.756,2,0.26],[-1.9,204.7,56.2,23.7,9.9,0.308,2,-0.93],[-878.7,57.7,27.3,26.8,18.0,1.483,2,-0.24],[296.7,-600.2,49.6,20.3,13.0,1.527,2,0.32],[871.0,-257.3,98.5,10.0,13.0,0.834,2,0.39],[-877.0,-165.8,36.9,19.2,18.0,-1.656,2,0.0],[864.1,-384.3,26.5,21.8,22.0,0.72,3,0.36],[261.1,-792.8,22.6,14.2,39.6,-1.587,1,0.28],[-839.4,-260.9,33.7,19.0,19.8,-1.664,2,0.1],[-222.3,440.4,50.9,17.1,14.5,2.213,1,0.08],[693.6,-771.4,31.0,18.5,21.9,-1.624,2,0.26],[-819.3,-160.2,19.3,35.9,18.0,-0.078,2,0.01],[699.9,-312.4,18.8,28.6,23.1,-2.398,2,0.4],[-881.6,-121.2,36.5,18.9,18.0,-1.656,2,-0.05],[-510.3,-606.9,24.6,25.2,19.8,-0.003,2,0.4],[-829.6,24.1,48.0,42.3,6.0,3.055,2,-0.2],[-849.8,-163.3,18.8,35.7,18.0,3.052,2,0.0],[862.9,-495.6,57.9,15.3,13.5,-2.371,2,0.33],[-809.3,-255.4,34.5,17.5,19.8,-1.667,2,0.1],[536.1,-237.4,41.3,17.5,16.5,-2.372,2,0.45],[-727.1,363.7,20.0,12.9,46.2,0.786,1,-0.76],[266.7,362.0,23.5,112.4,4.5,-2.354,2,0.39],[448.4,-120.0,19.6,36.5,16.5,2.007,2,0.47],[199.6,-640.2,28.8,17.6,23.1,-0.016,2,0.31],[-752.4,-258.7,20.0,27.7,21.0,1.394,2,0.12],[-866.2,123.6,23.0,14.0,36.0,-2.392,1,-0.29],[-120.7,-489.6,26.0,20.2,21.9,-2.186,2,0.47],[372.8,-63.1,41.4,16.4,16.5,0.436,2,0.48],[421.2,-838.2,23.1,22.1,21.9,-0.051,2,0.26],[-274.1,-264.1,18.7,40.5,14.5,-1.55,2,0.48],[817.6,-839.7,25.6,17.1,24.7,-3.124,2,0.27],[313.2,-471.4,33.9,21.9,14.5,1.518,2,0.36],[94.9,-413.4,30.3,16.2,21.9,-0.031,2,0.43],[618.9,-647.3,33.4,16.8,19.1,-0.04,2,0.25],[144.0,-831.8,32.7,17.1,19.1,-0.226,2,0.28],[-848.9,122.0,26.0,15.2,27.0,-0.863,1,-0.29],[297.9,-555.7,34.4,21.3,14.5,1.535,2,0.34],[-848.9,-293.5,47.7,18.3,12.0,3.044,2,0.13],[-266.8,185.1,56.6,12.6,14.5,0.014,2,-0.95],[595.3,-768.9,20.3,12.6,39.6,1.511,1,0.25],[-176.9,-326.5,37.7,18.3,14.5,-1.6,2,0.48],[262.4,-702.6,54.6,18.3,9.9,-1.581,2,0.3],[207.0,-437.0,53.4,14.0,13.2,-1.584,2,0.38],[127.9,-418.6,41.6,17.8,13.2,-0.025,2,0.42],[358.2,-894.2,27.9,25.9,13.5,1.511,2,0.26],[611.1,-425.5,41.9,11.5,19.8,0.765,2,0.35],[337.7,-833.7,47.8,14.7,13.5,-0.073,2,0.27],[-881.3,191.9,18.0,13.3,39.6,-0.848,1,-0.3],[292.9,-29.9,30.9,12.4,24.7,0.087,2,0.48],[303.8,-784.3,15.5,15.2,39.6,-0.061,1,0.27],[383.8,-898.0,28.0,24.6,13.5,1.511,2,0.26],[845.3,-208.1,58.1,12.3,13.0,-0.737,2,0.39],[308.1,-876.2,23.4,15.9,24.7,-1.577,2,0.27],[-598.6,171.6,43.7,14.3,14.5,1.586,2,-0.51],[-268.5,354.6,24.0,25.8,14.5,0.639,2,-0.94],[445.0,-776.8,20.8,17.8,24.0,-0.015,2,0.25],[366.9,-99.4,35.9,15.0,16.5,-2.746,2,0.48],[-207.6,-462.6,21.8,17.6,23.1,-0.623,2,0.48],[7.1,-509.8,31.6,12.1,23.1,1.551,2,0.45],[-503.6,465.0,52.5,12.8,13.0,-2.979,2,-0.64],[-168.1,-428.5,25.4,25.4,13.5,-1.821,2,0.48],[-221.6,353.3,27.0,22.2,14.5,0.649,2,-0.95],[280.5,-835.0,22.4,11.7,33.0,-1.576,1,0.28],[626.9,-482.3,21.2,24.8,16.3,-1.127,2,0.33],[-478.4,831.0,34.2,24.9,9.9,-1.047,2,-0.33],[331.2,-63.2,29.8,17.1,16.5,-0.008,2,0.48],[-168.7,-515.9,15.6,32.3,16.5,0.953,2,0.48],[-778.9,-148.7,31.6,17.5,15.0,-1.63,2,0.0],[277.3,-792.0,21.1,20.3,19.1,-0.055,2,0.28],[138.5,-456.9,43.1,14.0,13.5,3.128,2,0.42],[-65.4,-457.9,19.6,15.7,26.4,-2.091,1,0.47],[-170.2,349.8,58.2,30.5,4.5,-0.925,2,-0.95],[906.8,-536.8,32.0,18.4,13.5,-2.337,2,0.31],[463.6,-780.2,26.2,12.1,24.7,1.517,2,0.25],[-627.7,645.7,28.3,11.0,24.7,2.395,2,-0.55],[388.7,-783.3,19.6,11.8,33.0,-1.627,1,0.26],[691.6,-527.4,32.0,14.6,16.3,-0.042,2,0.32],[-556.6,718.0,40.6,18.9,9.9,-0.714,1,-0.44],[-817.7,111.5,22.6,15.8,21.0,2.958,3,-0.28],[820.9,-245.4,45.1,12.7,13.0,-0.737,2,0.39],[-786.5,-225.0,26.5,18.7,15.0,-0.047,2,0.08],[-179.7,-531.9,30.8,11.0,21.9,-2.183,2,0.48],[377.1,-476.5,57.2,13.1,9.9,3.075,2,0.36],[834.7,-281.2,60.6,9.4,13.0,-2.308,2,0.39],[-50.5,588.8,24.9,22.0,13.5,-0.31,2,0.1],[196.9,-714.4,27.6,10.8,24.7,3.119,2,0.29],[-698.3,497.2,17.9,17.8,23.1,0.861,3,-0.74],[-499.4,250.3,35.1,34.8,6.0,-3.139,0,-0.88],[-198.3,-505.9,23.1,12.0,26.4,2.524,1,0.48],[859.2,-817.3,31.5,9.4,24.7,3.078,2,0.27],[323.2,-77.0,30.3,14.6,16.5,-3.101,2,0.48],[-733.6,348.4,14.9,12.2,39.6,2.312,1,-0.76],[-372.8,646.0,27.6,17.9,14.5,-0.865,2,-0.19],[-752.3,480.9,20.1,18.6,19.1,0.807,2,-0.75],[-870.0,35.0,22.2,15.3,21.0,-0.259,2,-0.22],[724.8,-864.1,27.5,10.5,24.7,-1.606,2,0.26],[-517.0,-550.0,23.2,13.3,23.1,-1.572,2,0.4],[-118.0,-418.4,21.4,14.2,23.1,3.107,2,0.47],[81.9,-553.0,17.3,16.3,24.7,-0.114,2,0.34],[-429.6,261.1,81.1,18.9,4.5,0.015,0,-0.91],[286.2,-45.6,30.0,16.9,13.5,-0.0,2,0.48],[-585.9,635.1,18.4,16.0,23.1,-1.064,2,-0.54],[357.7,232.1,40.0,37.5,4.5,1.699,2,0.45],[199.3,-411.6,17.5,20.1,19.1,-1.584,2,0.38],[-876.0,207.2,25.4,15.9,16.5,0.777,2,-0.3],[857.7,-607.8,37.5,13.0,13.5,-0.065,2,0.29],[721.8,-658.7,22.6,12.6,23.1,-3.128,2,0.28],[318.4,-786.1,16.5,10.0,39.6,-1.633,1,0.27],[579.4,-873.1,20.3,14.5,21.9,-1.626,2,0.25],[328.0,-731.9,38.0,17.1,9.9,-0.079,2,0.27],[595.1,-875.8,20.2,14.4,21.9,1.516,2,0.25],[-145.7,-420.0,17.9,26.2,13.5,1.539,2,0.48],[-740.0,-286.4,22.1,13.5,21.0,1.391,2,0.15],[692.2,-660.0,28.2,13.4,16.5,-0.012,2,0.26],[-191.8,-428.7,20.5,12.3,24.7,2.889,2,0.48],[148.9,-473.4,34.2,13.4,13.5,-0.023,2,0.36],[-276.2,512.4,42.1,32.6,4.5,-0.918,2,-0.02],[723.2,-681.7,17.9,15.6,22.0,1.558,3,0.28],[270.2,-602.8,28.7,12.9,16.5,-1.58,2,0.32],[484.0,143.4,28.0,13.2,16.5,-0.008,2,0.48],[657.7,-687.1,18.6,17.0,19.1,1.515,2,0.26],[371.7,-830.9,18.2,15.0,21.9,3.063,2,0.26],[-760.2,-217.3,28.6,17.4,12.0,3.038,2,0.07],[121.0,-474.4,19.9,13.7,21.9,-0.027,2,0.43],[-802.8,53.3,21.5,13.2,21.0,1.39,2,-0.23],[-145.1,-521.2,16.7,21.4,16.5,0.952,2,0.48],[-208.5,-440.4,17.7,14.9,21.9,-0.453,2,0.48],[782.6,-155.5,24.1,18.4,13.0,0.77,2,0.42],[-840.2,51.6,16.8,16.3,21.0,2.963,2,-0.23],[-638.4,554.6,18.6,12.5,24.7,2.241,2,-0.66],[-765.1,406.9,24.7,12.1,19.1,-0.613,2,-0.75],[-703.6,-15.0,40.8,15.5,9.0,-3.127,0,-0.13],[170.1,-809.6,21.5,20.0,13.2,-0.146,2,0.28],[-279.8,141.8,37.8,33.2,4.5,-1.557,2,-0.81],[-24.9,346.8,30.5,8.4,21.9,2.32,2,0.26],[-59.4,371.5,30.5,8.4,21.9,-0.822,2,0.23],[-71.1,382.6,30.5,8.4,21.9,-0.822,2,0.22],[-181.0,-490.9,19.0,14.9,19.8,2.523,2,0.48],[576.0,-770.9,21.3,19.4,13.5,1.52,2,0.25],[-488.2,296.0,41.4,29.9,4.5,-3.125,2,-0.88],[-223.6,-449.0,16.4,15.5,21.9,-0.531,2,0.48],[-157.7,-450.9,20.3,13.8,19.8,2.527,2,0.48],[136.6,-864.8,22.3,10.7,23.1,3.048,2,0.28],[-630.5,167.8,23.6,16.1,14.5,0.024,2,-0.47],[-738.0,-306.6,19.1,12.0,24.0,1.388,2,0.16],[-765.4,471.3,24.0,10.4,21.9,-2.29,2,-0.75],[-777.9,367.5,24.0,13.8,16.5,-2.307,2,-0.75],[815.8,-777.4,29.0,8.6,21.9,3.133,2,0.27],[-44.7,574.4,28.1,14.3,13.5,-2.394,2,0.12],[390.4,-800.0,16.0,15.4,21.9,3.061,2,0.26],[103.4,453.1,42.0,6.7,19.1,2.327,2,0.28],[354.2,-849.7,16.6,13.1,24.7,-0.085,2,0.26],[-917.7,174.5,20.2,16.3,16.3,0.718,2,-0.29],[-212.3,-494.3,17.8,13.0,23.1,0.948,2,0.48],[-608.2,-568.4,54.1,9.9,9.9,3.058,2,0.35],[-829.2,-120.1,26.9,16.4,12.0,1.472,2,-0.04],[702.1,-859.2,26.9,16.3,12.0,-1.583,2,0.26],[-892.6,-76.6,17.8,16.4,18.0,1.459,2,-0.1],[611.0,-706.3,17.2,12.3,24.7,3.068,2,0.25],[265.5,-852.9,18.8,16.8,16.5,-1.576,2,0.28],[-299.0,-297.7,32.6,35.1,4.5,1.591,1,0.48],[180.5,-408.1,15.5,15.1,21.9,1.55,2,0.41],[-758.1,393.3,25.7,9.1,21.9,-0.626,2,-0.75],[497.0,-772.2,15.9,13.0,24.7,1.488,2,0.25],[-822.5,-409.7,13.1,18.5,21.0,-1.685,2,0.24],[-199.1,320.8,32.0,10.8,14.5,0.647,2,-0.95],[-716.6,-62.3,38.3,19.8,6.6,1.586,3,-0.08],[-780.6,-95.4,21.7,19.2,12.0,1.389,2,-0.05],[837.0,-357.2,15.1,13.4,24.7,0.778,2,0.38],[479.1,-774.2,16.6,15.7,19.1,3.092,2,0.25],[-64.3,-531.2,31.1,12.1,13.2,2.515,2,0.47],[-822.0,55.7,17.5,18.9,15.0,1.386,2,-0.24],[-161.3,-477.6,15.4,13.0,24.7,0.621,2,0.48],[834.1,-676.3,26.9,13.9,13.2,-0.07,2,0.28],[363.3,-78.4,23.5,12.7,16.5,-2.709,2,0.48],[-799.6,-166.1,19.4,14.1,18.0,1.466,2,0.01],[-728.9,-352.6,16.6,14.1,21.0,1.394,2,0.21],[-807.9,-119.9,23.1,17.7,12.0,-0.036,2,-0.03],[-13.6,332.3,30.5,8.4,19.1,-0.822,2,0.28],[-39.8,356.1,30.5,8.4,19.1,-0.822,2,0.25],[645.9,-689.2,15.3,14.6,21.9,-1.627,2,0.26],[-154.6,148.0,35.6,10.4,13.2,0.011,2,-0.94],[624.5,-263.1,28.1,10.5,16.5,0.766,2,0.43],[-620.5,199.1,38.8,27.7,4.5,0.024,2,-0.49],[-809.7,83.7,25.1,16.0,12.0,1.391,2,-0.27],[-771.4,-282.6,17.7,15.1,18.0,-1.71,2,0.13],[438.9,-159.2,20.0,36.4,6.6,-1.156,2,0.47],[-43.8,-488.4,15.6,23.2,13.2,0.89,2,0.46],[9.9,-439.8,16.8,11.5,24.7,-1.582,2,0.45],[-765.3,-187.6,27.9,14.2,12.0,-0.148,2,0.05],[-757.8,-304.7,16.7,15.8,18.0,3.054,2,0.16],[-173.8,-465.8,13.6,17.6,19.8,-2.189,2,0.48],[-787.6,-124.1,18.8,13.9,18.0,3.087,2,-0.03],[-843.8,-389.7,33.4,11.7,12.0,3.033,2,0.22],[652.0,-557.7,20.6,13.7,16.5,-0.051,2,0.31],[543.7,-772.9,21.9,11.1,19.1,1.479,2,0.25],[-764.7,-201.5,24.8,15.6,12.0,-0.109,2,0.06],[870.0,-564.4,16.7,14.5,19.1,-1.614,2,0.31],[280.3,-853.6,18.5,12.6,19.8,-0.016,2,0.28],[281.3,-807.8,18.6,15.1,16.3,-1.59,2,0.28],[-788.5,425.0,16.7,11.0,24.7,2.463,2,-0.75],[372.8,-847.2,19.0,14.6,16.3,-0.1,2,0.26],[527.3,-721.6,19.7,9.2,24.7,3.037,2,0.25],[-713.5,373.4,17.6,12.8,19.8,0.845,2,-0.76],[512.2,-770.1,15.3,11.8,24.7,-1.711,2,0.25],[1.5,317.4,21.3,21.1,9.9,1.049,2,0.3],[337.3,-849.0,14.4,12.5,24.7,3.118,2,0.27],[-608.0,-501.3,22.5,8.9,21.9,0.012,2,0.35],[874.7,-797.5,15.5,14.8,19.1,3.08,2,0.27],[628.9,-666.6,18.1,9.8,24.7,-0.041,2,0.25],[161.1,-546.9,14.5,13.7,21.9,-0.084,2,0.34],[808.5,-677.6,18.8,12.0,19.1,1.587,2,0.28],[99.7,-612.9,18.8,12.0,19.1,3.006,2,0.32],[-547.2,-583.5,40.0,23.8,4.5,1.563,2,0.38],[-323.3,843.0,13.6,12.7,24.7,2.467,2,-0.29],[589.3,-690.5,16.1,13.8,19.1,3.09,2,0.25],[-294.3,878.7,21.1,8.1,24.7,-2.396,2,-0.29],[-52.4,365.0,30.5,7.2,19.1,-0.822,2,0.24],[428.8,-172.4,39.4,16.1,6.6,-2.727,2,0.47],[-82.7,393.6,30.5,8.4,16.3,-0.822,2,0.2],[-710.9,519.3,17.0,15.0,16.3,-0.759,2,-0.73],[145.7,-548.4,19.0,13.4,16.3,-0.165,2,0.34],[890.1,-419.1,14.5,13.0,21.9,-0.828,2,0.35],[160.1,-409.2,16.5,15.1,16.5,-1.592,2,0.42],[363.4,-730.1,24.7,6.7,24.7,3.082,2,0.26],[-910.5,-32.8,17.5,15.5,15.0,-1.652,2,-0.15],[-856.8,135.0,22.6,19.9,9.0,2.279,3,-0.29],[612.3,-867.6,16.5,15.0,16.3,-1.626,2,0.25],[610.5,-689.4,17.8,13.8,16.3,-0.051,2,0.25],[5.3,-416.2,15.2,13.7,19.1,1.555,2,0.45],[86.0,-473.7,23.0,13.1,13.2,-0.041,2,0.44],[264.4,-581.9,18.4,13.0,16.5,1.561,2,0.33],[-239.5,-453.6,14.9,13.8,19.1,1.033,2,0.48],[-580.3,650.6,15.6,18.4,13.5,2.049,2,-0.52],[203.6,-796.0,20.8,8.4,22.0,3.134,3,0.28],[629.1,-655.7,18.2,8.5,24.7,-0.04,2,0.25],[-78.3,-422.4,15.1,9.5,26.4,-1.53,1,0.47],[725.6,-205.2,22.5,12.8,13.0,-2.324,2,0.42],[121.5,-508.8,18.9,15.0,13.2,3.112,2,0.35],[-756.2,-238.2,27.2,11.4,12.0,-0.087,2,0.1],[-830.8,-371.3,30.1,10.2,12.0,3.1,2,0.21],[-105.9,-515.7,12.0,18.6,16.5,-2.19,2,0.47],[404.7,-115.9,37.9,14.7,6.6,0.41,2,0.48],[391.9,-159.4,37.9,14.7,6.6,0.41,2,0.47],[421.5,-795.3,19.8,9.7,19.1,3.081,2,0.26],[-226.7,-473.6,17.6,15.4,13.5,-2.189,2,0.48],[458.5,-841.3,15.3,10.8,21.9,1.527,2,0.25],[-12.4,-472.7,20.0,13.7,13.2,-2.012,2,0.46],[553.4,-775.5,27.4,6.9,19.1,1.512,2,0.25],[81.1,-632.0,14.0,10.4,24.7,2.978,2,0.32],[-653.4,620.2,23.9,11.1,13.5,-0.769,2,-0.61],[356.5,-124.7,36.5,14.7,6.6,-2.732,2,0.48],[41.9,281.8,36.2,21.6,4.5,-2.499,0,0.33],[392.9,-140.7,36.2,14.7,6.6,0.41,2,0.48],[-827.9,92.6,19.3,12.1,15.0,2.974,2,-0.27],[-76.4,-442.6,19.7,13.4,13.2,-2.109,2,0.47],[-103.7,-418.6,14.2,10.6,23.1,1.551,2,0.47],[161.0,-581.4,16.2,9.8,21.9,-0.138,2,0.33],[-729.1,-374.6,32.5,23.6,4.5,-2.897,3,0.22],[611.8,-667.7,12.6,12.4,21.9,-1.611,2,0.25],[60.9,237.2,51.3,14.8,4.5,2.21,2,0.36],[130.0,-669.4,21.6,9.7,16.3,3.013,2,0.31],[142.0,-495.1,13.6,19.0,13.2,-1.599,2,0.36],[-516.7,-576.8,14.7,14.1,16.3,-0.003,2,0.4],[103.7,-431.9,15.1,16.9,13.2,3.126,2,0.43],[-119.1,-529.7,14.7,9.9,23.1,-0.629,2,0.47],[-146.7,-467.7,18.6,13.6,13.2,-0.617,2,0.48],[641.2,-465.9,16.9,14.5,13.5,-0.994,2,0.33],[571.3,-690.4,17.7,13.8,13.5,1.516,2,0.25],[-506.3,-586.5,25.2,9.9,13.2,-3.139,2,0.4],[-131.9,-508.7,17.0,14.6,13.2,0.956,2,0.48],[869.3,-547.7,16.7,14.5,13.5,-1.614,2,0.31],[341.5,-869.1,17.3,14.2,13.2,1.515,2,0.27],[479.6,-719.9,20.5,9.5,16.5,1.524,2,0.25],[572.8,-660.9,15.8,9.1,21.9,-0.04,2,0.25],[-611.9,596.4,22.2,10.5,13.5,2.211,2,-0.61],[-94.7,-529.9,12.5,19.0,13.2,0.944,2,0.47],[-725.4,474.5,11.7,14.0,19.1,2.399,2,-0.75],[-240.9,472.5,25.8,26.9,4.5,-2.501,2,0.04],[-380.1,-390.2,14.7,14.5,14.5,0.01,2,0.44],[574.6,-674.0,14.7,11.0,19.1,-0.04,2,0.25],[659.5,-659.6,18.4,12.4,13.5,1.518,2,0.26],[517.9,-695.6,19.4,11.7,13.5,3.114,2,0.25],[-788.4,444.1,13.6,9.1,24.7,-2.701,2,-0.75],[-797.3,-389.1,17.4,14.6,12.0,-1.653,2,0.22],[101.9,-629.1,18.8,12.0,13.5,3.006,2,0.32],[352.0,-804.5,10.8,21.1,13.2,-0.053,2,0.26],[-776.5,459.1,18.1,12.3,13.5,0.74,2,-0.75]];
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
        const col = new THREE.Mesh(mColGeo, darkConcMat); col.position.set(-offLat, 2.3, 0);
        const capW = Math.max(8.6, Math.abs(offLat) * 2 + 5.2);
        const cap = new THREE.Mesh(
          offLat === 0 ? mCapGeo : new THREE.BoxGeometry(capW, 0.95, 2.2),
          mrtBellyMat
        );
        cap.position.set(-offLat * 0.5, 7.1, 0);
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

      // 3. 🦆 生態池 / 瑠公圳水源池 2.0 (實景深木色護欄木棧道＋斜坡草岸＋卵石水岸＋水生蘆葦叢＋街燈＋濱水大樹)
      {
        const ep = new THREE.Group();
        const darkWoodMat = new THREE.MeshLambertMaterial({ color: 0x4b311d });
        const bankGrassMat = new THREE.MeshLambertMaterial({ color: 0x4a863e });
        const reedMat = new THREE.MeshLambertMaterial({ color: 0x36692c });
        const boulderMat = new THREE.MeshLambertMaterial({ color: 0x8a8f96 });

        // Outer sloped grass embankment & organic pond basin
        const rim = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.06, 3.8, 36), bankGrassMat);
        rim.scale.set(42, 1, 22); rim.position.y = -1.95;
        // Inner stone retaining apron + olive-teal reflective pond water
        const waterRim = new THREE.Mesh(new THREE.CylinderGeometry(0.90, 0.92, 0.3, 36), stoneTrimMat);
        waterRim.scale.set(40, 1, 20.5); waterRim.position.y = -0.22;
        const water = new THREE.Mesh(
          new THREE.CylinderGeometry(0.86, 0.86, 0.24, 36),
          new THREE.MeshStandardMaterial({ color: 0x2c5e56, metalness: 0.42, roughness: 0.18 })
        );
        water.scale.set(40, 1, 20.5); water.position.y = -0.14;
        // Little central vegetated ecological island (瑠公圳水源池池心小島)
        const island = new THREE.Mesh(new THREE.CylinderGeometry(5.5, 6.8, 1.1, 16), bankGrassMat);
        island.scale.set(1.3, 1, 0.75); island.position.set(6, 0.12, 2);
        ep.add(rim, waterRim, water, island);

        // Timber lakeside boardwalk + sturdy vertical wooden fence railings + cross braces along Zhoushan Rd!
        const bwGrp = new THREE.Group();
        const deck = new THREE.Mesh(new THREE.BoxGeometry(38, 0.32, 3.8), woodMat); deck.position.y = 0.22;
        const curbBase = new THREE.Mesh(new THREE.BoxGeometry(38.4, 0.42, 4.1), stoneTrimMat); curbBase.position.y = -0.05;
        const railTop = new THREE.Mesh(new THREE.BoxGeometry(38, 0.14, 0.18), darkWoodMat); railTop.position.set(0, 1.25, 1.75);
        const railMid = new THREE.Mesh(new THREE.BoxGeometry(38, 0.10, 0.12), darkWoodMat); railMid.position.set(0, 0.72, 1.75);
        const railBot = new THREE.Mesh(new THREE.BoxGeometry(38, 0.12, 0.14), darkWoodMat); railBot.position.set(0, 0.42, 1.75);
        bwGrp.add(curbBase, deck, railTop, railMid, railBot);
        for (let bx = -18.5; bx <= 18.5; bx += 2.3) {
          const post = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.15, 0.16), darkWoodMat);
          post.position.set(bx, 0.74, 1.75);
          bwGrp.add(post);
        }
        // Iconic silver campus streetlamp standing on the pond-side walkway (image_3dab5b.png)
        const lampPole = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.13, 6.8, 8), concMat);
        lampPole.position.set(-14, 3.5, -1.6);
        const lampArm = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 1.6), concMat);
        lampArm.position.set(-14, 6.9, -2.2); lampArm.rotation.x = -0.25;
        const lampHead = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.16, 0.72), whiteMat);
        lampHead.position.set(-14, 7.1, -2.9);
        bwGrp.add(lampPole, lampArm, lampHead);
        bwGrp.position.set(-3, 0.05, -16.8); bwGrp.rotation.y = 0.42;
        ep.add(bwGrp);

        // Natural shoreline boulders & lush aquatic reed/shrub clusters along water edge
        [[-22,-7],[-14,-11],[-4,-12],[8,-11],[18,-8],[24,-2],[-24,3],[-12,11],[4,13],[18,10]].forEach(([rx, rz], idx) => {
          const bld = new THREE.Mesh(new THREE.DodecahedronGeometry(0.95 + (idx % 3) * 0.35, 0), boulderMat);
          bld.scale.set(1.3, 0.65, 1.0); bld.position.set(rx, 0.05, rz);
          const reed = new THREE.Mesh(new THREE.ConeGeometry(1.4, 1.8 + (idx % 2) * 0.6, 6), reedMat);
          reed.position.set(rx + 1.1, 0.75, rz + 0.6);
          ep.add(bld, reed);
        });

        addCampusTree(ep, -28, -0.05,  5, 1.35);
        addCampusTree(ep,  26, -0.05,  4, 1.25);
        addCampusTree(ep,  15, -0.05, -14, 1.05);
        addCampusTree(ep, -18, -0.05,  15, 1.15);
        addCampusTree(ep,   6,  0.45,   2, 0.90);
        ep.position.set(-144.0, -1.04, 232.0);
        grp.add(ep);
      }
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
      // (長興 7-11・星巴克・MOS・ADAM 商店街 2.0 已升級移至 v8b 區段)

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
    // (I) 🌳 舟山路前中段 5 大實景精雕建築群 (Pass 1 — 單區重工精雕！)
    //     1. 生命科學館  2. 臺大農場農產品展示中心  3. 共同教學館(共同三松木棧道)  4. 小木屋鬆餅 2.0  5. 鹿鳴堂 2.0
    // -------------------------------------------------------------------------
    {
      const zhYaw = 0.42; // 舟山路 NE->SW 軸向角：北側建築 +Z 朝路、南側建築 -Z 朝路
      const darkWoodMat  = new THREE.MeshLambertMaterial({ color: 0x4b311d });
      const richWoodMat  = new THREE.MeshLambertMaterial({ color: 0x6e4324 });
      const washStoneMat = new THREE.MeshLambertMaterial({ color: 0x979da4 });
      const pineMat      = new THREE.MeshLambertMaterial({ color: 0x245227 });
      const pineLightMat = new THREE.MeshLambertMaterial({ color: 0x336d35 });
      const darkTileMat  = new THREE.MeshLambertMaterial({ color: 0x2e353f });
      const copperMat    = new THREE.MeshLambertMaterial({ color: 0x1a5e44 });
      const crimsonMat   = new THREE.MeshLambertMaterial({ color: 0xb91c1c });

      // High-craft Canvas textures specifically for Pass 1 Zhoushan landmarks
      function makeJapaneseTileRoofTex() {
        const c = document.createElement('canvas'); c.width = 256; c.height = 256;
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#313842'; ctx.fillRect(0, 0, 256, 256);
        for (let y = 0; y < 256; y += 16) {
          ctx.fillStyle = 'rgba(0,0,0,0.38)'; ctx.fillRect(0, y, 256, 3);
          ctx.fillStyle = 'rgba(200,215,235,0.14)'; ctx.fillRect(0, y + 3, 256, 2);
        }
        for (let x = 0; x < 256; x += 14) {
          ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(x, 0, 3, 256);
          ctx.fillStyle = 'rgba(0,0,0,0.28)'; ctx.fillRect(x + 9, 0, 3, 256);
        }
        const tex = new THREE.CanvasTexture(c);
        tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(6, 3);
        tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
      }

      // 鹿鳴堂立體華夫格浮雕牆 (deep sculpted pyramid coffers with sharp light/shadow bevels!)
      function makeWaffleWallTex() {
        const c = document.createElement('canvas'); c.width = 256; c.height = 256;
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#d9d2c0'; ctx.fillRect(0, 0, 256, 256);
        const step = 32;
        for (let y = 0; y < 256; y += step) {
          for (let x = 0; x < 256; x += step) {
            ctx.fillStyle = '#f3efe4';
            ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + step, y); ctx.lineTo(x + step*0.5, y + step*0.5); ctx.closePath(); ctx.fill();
            ctx.fillStyle = '#afa693';
            ctx.beginPath(); ctx.moveTo(x + step, y); ctx.lineTo(x + step, y + step); ctx.lineTo(x + step*0.5, y + step*0.5); ctx.closePath(); ctx.fill();
            ctx.fillStyle = '#8d8471';
            ctx.beginPath(); ctx.moveTo(x, y + step); ctx.lineTo(x + step, y + step); ctx.lineTo(x + step*0.5, y + step*0.5); ctx.closePath(); ctx.fill();
            ctx.fillStyle = '#cec6b3';
            ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + step); ctx.lineTo(x + step*0.5, y + step*0.5); ctx.closePath(); ctx.fill();
            ctx.strokeStyle = 'rgba(60,55,45,0.28)'; ctx.lineWidth = 1.2; ctx.strokeRect(x, y, step, step);
          }
        }
        const tex = new THREE.CanvasTexture(c);
        tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(4, 2.2);
        tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
      }

      // 鹿鳴堂白石雕花陽台欄杆 (cutout classical Chinese fretwork balustrade!)
      function makeCarvedBalustradeTex() {
        const c = document.createElement('canvas'); c.width = 512; c.height = 96;
        const ctx = c.getContext('2d');
        ctx.clearRect(0, 0, 512, 96);
        ctx.fillStyle = '#f1ede4';
        ctx.fillRect(0, 0, 512, 16); ctx.fillRect(0, 80, 512, 16);
        for (let x = 0; x < 512; x += 32) {
          ctx.fillRect(x, 14, 10, 68);
          ctx.strokeStyle = '#ebe5d8'; ctx.lineWidth = 5;
          ctx.strokeRect(x + 12, 24, 16, 48);
        }
        const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
      }

      // Helper: Extrude a washed-stone curved/angled wall with real recessed red-brick-trimmed archways + wall sconces + planters
      function makeLifeSciArcadeWing(spanW, height, thickness, nArches) {
        const sh = new THREE.Shape();
        const half = spanW * 0.5;
        const step = spanW / nArches;
        const r = step * 0.34;
        const springY = height * 0.45;
        sh.moveTo(-half, 0);
        for (let i = 0; i < nArches; i++) {
          const xc = -half + step * (i + 0.5);
          sh.lineTo(xc - r, 0);
          sh.lineTo(xc - r, springY);
          sh.absarc(xc, springY, r, Math.PI, 0, true);
          sh.lineTo(xc + r, 0);
        }
        sh.lineTo(half, 0); sh.lineTo(half, height); sh.lineTo(-half, height); sh.closePath();
        const g = new THREE.Group();
        const wallMesh = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: thickness, bevelEnabled: false }), washStoneMat);
        g.add(wallMesh);
        // Dark interior corridor wall behind arches for realistic architectural depth
        const backWall = new THREE.Mesh(new THREE.BoxGeometry(spanW - 0.6, height - 0.4, 0.4), new THREE.MeshLambertMaterial({ color: 0x3b3530 }));
        backWall.position.set(0, height * 0.5, thickness + 2.2);
        const roofSlab = new THREE.Mesh(new THREE.BoxGeometry(spanW + 0.5, 0.45, thickness + 2.8), stoneTrimMat);
        roofSlab.position.set(0, height + 0.2, (thickness + 2.4) * 0.5);
        g.add(backWall, roofSlab);

        for (let i = 0; i < nArches; i++) {
          const xc = -half + step * (i + 0.5);
          // Crisp red-brick arch ring (archivolt) + inner white plaster liner
          const bRing = new THREE.Mesh(new THREE.TorusGeometry(r + 0.12, 0.15, 6, 16, Math.PI), brick13Mat);
          bRing.position.set(xc, springY, -0.06);
          const wInner = new THREE.Mesh(new THREE.TorusGeometry(r - 0.04, 0.08, 6, 16, Math.PI), whiteMat);
          wInner.position.set(xc, springY, 0.06);
          // Signature recessed terracotta square panel above every arch (image_3da073.png)
          const sqPanel = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.15, 0.26), brick13Mat);
          sqPanel.position.set(xc, height - 1.15, -0.05);
          // Brick planter box with trimmed green shrub at every pier
          const pierX = xc - step * 0.5;
          if (i > 0) {
            const pBox = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.65, 1.15), brick13Mat);
            pBox.position.set(pierX, 0.32, -0.65);
            const pRim = new THREE.Mesh(new THREE.BoxGeometry(1.98, 0.14, 1.26), stoneTrimMat);
            pRim.position.set(pierX, 0.68, -0.65);
            const pBush = new THREE.Mesh(new THREE.DodecahedronGeometry(0.68, 1), pineMat);
            pBush.scale.set(1.2, 0.72, 0.8); pBush.position.set(pierX, 1.02, -0.65);
            // Black vintage wall sconce lantern on pier
            const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.42, 0.26), darkTileMat);
            lamp.position.set(pierX, height - 1.5, -0.18);
            g.add(pBox, pRim, pBush, lamp);
          }
          g.add(bRing, wInner, sqPanel);
        }
        return g;
      }

      // Helper: Giant old NTU Banyan tree with wide umbrella crown & hanging aerial roots (大榕樹＋氣根!)
      function addBanyanTree(parent, x, y, z, scale = 1.0) {
        const bt = new THREE.Group();
        const barkMat = new THREE.MeshLambertMaterial({ color: 0x544032 });
        const rootMat = new THREE.MeshLambertMaterial({ color: 0x6b503c });
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.65 * scale, 1.15 * scale, 4.0 * scale, 8), barkMat);
        trunk.position.y = 2.0 * scale;
        bt.add(trunk);
        // Spreading main limbs & broad layered umbrella canopy
        [
          [0, 5.4, 0, 3.8], [2.8, 4.8, 1.4, 2.8], [-2.7, 4.9, -1.0, 2.9],
          [1.4, 5.0, -2.4, 2.6], [-1.8, 4.6, 2.3, 2.5]
        ].forEach(([cx, cy, cz, r], idx) => {
          const fol = new THREE.Mesh(
            new THREE.DodecahedronGeometry(r * scale, 1),
            idx % 2 === 0 ? pineMat : pineLightMat
          );
          fol.scale.set(1.25, 0.68, 1.18);
          fol.position.set(cx * scale, cy * scale, cz * scale);
          bt.add(fol);
        });
        // Iconic hanging aerial roots descending from the banyan branches!
        for (let k = 0; k < 7; k++) {
          const a = (k / 7) * Math.PI * 2;
          const dist = (1.6 + (k % 2) * 1.1) * scale;
          const rLen = (2.6 + (k % 3) * 0.7) * scale;
          const root = new THREE.Mesh(new THREE.CylinderGeometry(0.04 * scale, 0.03 * scale, rLen, 4), rootMat);
          root.position.set(Math.cos(a) * dist, 4.4 * scale - rLen * 0.5, Math.sin(a) * dist);
          bt.add(root);
        }
        bt.position.set(x, y, z);
        parent.add(bt);
      }

      // -----------------------------------------------------------------------
      // 1. 🧬 生命科學館 2.0 (12F 紅磚＋土黃雙色主樓、側邊樓梯塔、彎折洗石子紅磚拱廊、白石雙層古典拱門大門、左圓頂階梯教室、大榕樹紅磚廣場！)
      // -----------------------------------------------------------------------
      {
        const ls = new THREE.Group();
        // Brick-paved courtyard plinth extending into terrain
        const lsPlinth = new THREE.Mesh(new THREE.BoxGeometry(82, 4.4, 62), new THREE.MeshLambertMaterial({ color: 0xa06452 }));
        lsPlinth.position.set(0, -2.2, 2);
        ls.add(lsPlinth);

        // 12-story main slab (lower 2F-4F warm terracotta brick + upper 5F-12F warm golden-ochre!)
        const lsLow = new THREE.Mesh(
          new THREE.BoxGeometry(58, 12.5, 22),
          new THREE.MeshLambertMaterial({ map: makeDetailedFacadeTex('#b86852', '#263648', '#d6dde5', 11, 3, 'campus') })
        ); lsLow.position.set(3, 6.25, 11);
        const lsBelt = new THREE.Mesh(new THREE.BoxGeometry(59.4, 1.1, 23.4), whiteMat); lsBelt.position.set(3, 12.8, 11);
        const lsHi = new THREE.Mesh(
          new THREE.BoxGeometry(58, 25.5, 22),
          new THREE.MeshLambertMaterial({ map: makeDetailedFacadeTex('#e3b868', '#223142', '#e5e7eb', 11, 7, 'campus') })
        ); lsHi.position.set(3, 25.8, 11);
        const lsRoofCap = new THREE.Mesh(new THREE.BoxGeometry(59.6, 1.3, 23.6), stoneTrimMat); lsRoofCap.position.set(3, 39.0, 11);
        // Distinct left-side vertical stair & balcony tower (seen in image_3da073.png & image_3d9cef.png!)
        const stairTower = new THREE.Mesh(
          new THREE.BoxGeometry(11.5, 39.5, 18),
          new THREE.MeshLambertMaterial({ map: makeDetailedFacadeTex('#d4a75c', '#1e293b', '#e2e8f0', 2, 10, 'campus') })
        ); stairTower.position.set(-28.5, 19.75, 12.5);
        // Recessed horizontal gray balcony bars on the stair tower
        for (let by = 7; by <= 35; by += 5.5) {
          const bal = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.9, 1.4), concMat);
          bal.position.set(-28.5, by, 3.3);
          ls.add(bal);
        }
        ls.add(lsLow, lsBelt, lsHi, lsRoofCap, stairTower);

        // Gently angled foreground washed-stone + red-brick semicircular arcade wings wrapping the courtyard!
        const arcL = makeLifeSciArcadeWing(21, 6.6, 2.8, 4);
        arcL.position.set(-18.5, 0, -14.2); arcL.rotation.y = 0.14;
        const arcR = makeLifeSciArcadeWing(28, 6.6, 2.8, 6);
        arcR.position.set( 21.0, 0, -14.6); arcR.rotation.y = -0.14;
        ls.add(arcL, arcR);

        // SIGNATURE White Classical Double-Cornice Arched Entrance Portal (中央白石古典拱門大門!)
        const portal = new THREE.Group();
        const pColL = new THREE.Mesh(new THREE.BoxGeometry(2.4, 9.2, 4.4), whiteMat); pColL.position.set(-4.8, 4.6, 0);
        const pColR = new THREE.Mesh(new THREE.BoxGeometry(2.4, 9.2, 4.4), whiteMat); pColR.position.set( 4.8, 4.6, 0);
        const pBaseL = new THREE.Mesh(new THREE.BoxGeometry(2.7, 1.4, 4.7), brick13Mat); pBaseL.position.set(-4.8, 0.7, 0);
        const pBaseR = new THREE.Mesh(new THREE.BoxGeometry(2.7, 1.4, 4.7), brick13Mat); pBaseR.position.set( 4.8, 0.7, 0);
        const pEntab1 = new THREE.Mesh(new THREE.BoxGeometry(12.6, 1.6, 4.8), whiteMat); pEntab1.position.set(0, 9.4, 0);
        const pEntab2 = new THREE.Mesh(new THREE.BoxGeometry(13.8, 0.85, 5.4), concMat); pEntab2.position.set(0, 10.5, 0);
        // Sculpted classical gray stone arch molding inside the white portal frame
        const pArchOut = new THREE.Mesh(new THREE.TorusGeometry(3.75, 0.42, 8, 18, Math.PI), concMat); pArchOut.position.set(0, 5.2, -2.15);
        const pArchIn  = new THREE.Mesh(new THREE.TorusGeometry(3.15, 0.25, 8, 18, Math.PI), whiteMat); pArchIn.position.set(0, 5.2, -2.05);
        const pInnerWall = new THREE.Mesh(new THREE.BoxGeometry(7.6, 8.6, 1.2), stoneTrimMat); pInnerWall.position.set(0, 4.3, 1.6);
        const pGlassDoor = new THREE.Mesh(new THREE.BoxGeometry(4.4, 3.6, 0.4), darkGlassMat); pGlassDoor.position.set(0, 2.0, 0.9);
        // 4 dark granite entrance steps
        for (let st = 0; st < 4; st++) {
          const step = new THREE.Mesh(new THREE.BoxGeometry(9.6 + st * 0.8, 0.22, 1.0), darkConcMat);
          step.position.set(0, 0.65 - st * 0.2, -2.4 - st * 0.65);
          portal.add(step);
        }
        portal.add(pColL, pColR, pBaseL, pBaseR, pEntab1, pEntab2, pArchOut, pArchIn, pInnerWall, pGlassDoor);
        portal.position.set(-1.5, 0, -14.8);
        ls.add(portal);

        // Left curved red-brick lecture hall rotunda + dark ribbed glass dome!
        const rot = new THREE.Mesh(new THREE.CylinderGeometry(8.8, 8.8, 7.2, 20), brick13Mat); rot.position.set(-34.5, 3.6, -4.5);
        const rotCorn = new THREE.Mesh(new THREE.CylinderGeometry(9.2, 9.2, 0.65, 20), stoneTrimMat); rotCorn.position.set(-34.5, 7.4, -4.5);
        const rotDome = new THREE.Mesh(new THREE.SphereGeometry(8.2, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.42), darkGlassMat); rotDome.position.set(-34.5, 7.6, -4.5);
        ls.add(rot, rotCorn, rotDome);

        // Low red-brick front retaining wall along Zhoushan Rd + stone-engraved "生命科學館" sign monolith + trimmed hedges!
        const lowWallR = new THREE.Mesh(new THREE.BoxGeometry(36, 1.05, 1.1), brick13Mat); lowWallR.position.set(16, 0.52, -25.2);
        const lowHedgeR = new THREE.Mesh(new THREE.BoxGeometry(35, 1.05, 1.6), pineMat); lowHedgeR.position.set(16, 1.25, -24.2);
        const monoStone = new THREE.Mesh(new THREE.BoxGeometry(10.5, 1.85, 1.4), washStoneMat); monoStone.position.set(-19, 0.92, -25.0);
        const lsSign = makeSignBoard(10.0, 1.5, '生命科學館', 'LIFE SCIENCE BUILDING', '#646a70', '#f8fafc');
        lsSign.position.set(-19, 1.05, -25.75);
        // Cute colorful recycling bins + outdoor student tables under the huge banyan tree!
        const bin1 = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.15, 0.7), new THREE.MeshLambertMaterial({ color: 0x10b981 })); bin1.position.set(-8.5, 0.58, -22.2);
        const bin2 = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.15, 0.7), new THREE.MeshLambertMaterial({ color: 0x0284c7 })); bin2.position.set(-7.5, 0.58, -22.2);
        ls.add(lowWallR, lowHedgeR, monoStone, lsSign, bin1, bin2);
        addBanyanTree(ls, -11.5, 0, -21.2, 1.75);

        ls.position.set(-246.0, -1.05, 294.0);
        ls.rotation.y = zhYaw;
        grp.add(ls);
      }

      // -----------------------------------------------------------------------
      // 2. 🥛 臺大農場農產品展示中心 2.0 (深灰日本黑瓦雙坡屋頂＋紅磚拱窗＋水泥基座＋木框點餐窗＋紅價目板＋藍色牛奶籃＋戶外鐵桌椅＋氣根大榕樹！)
      // -----------------------------------------------------------------------
      {
        const fs = new THREE.Group();
        const jpTileMat = new THREE.MeshLambertMaterial({ map: makeJapaneseTileRoofTex() });
        const redBrickMat = new THREE.MeshLambertMaterial({ map: makeBrickTex('#9c4430', '#632619') });
        const plasterBaseMat = new THREE.MeshLambertMaterial({ color: 0xb6b2a8 });

        // Warm brick-tiled outdoor seating patio extending seamlessly into ground
        const patio = new THREE.Mesh(new THREE.BoxGeometry(26, 3.8, 18), new THREE.MeshLambertMaterial({ color: 0x9c6e62 }));
        patio.position.set(0, -1.9, 2.2);
        fs.add(patio);

        // Main historic brick pavilion body + gray cement lower wainscot base
        const body = new THREE.Mesh(new THREE.BoxGeometry(20.6, 3.6, 7.6), redBrickMat); body.position.y = 1.8;
        const wainscot = new THREE.Mesh(new THREE.BoxGeometry(20.8, 1.25, 7.8), plasterBaseMat); wainscot.position.y = 0.62;
        // Exposed dark-brown wooden structural columns along front wall
        [-10.2, -3.6, -0.2, 3.4, 7.0, 10.2].forEach((pxF) => {
          const post = new THREE.Mesh(new THREE.BoxGeometry(0.28, 3.6, 0.32), darkWoodMat);
          post.position.set(pxF, 1.8, 3.9);
          fs.add(post);
        });
        fs.add(body, wainscot);

        // Authentic overhanging dark-gray Japanese ceramic tile gable roof + ridge cap + gable fascia!
        const rSpan = 5.4, rPeak = 2.25;
        const rLen = 22.4;
        const slopeL = Math.hypot(rSpan, rPeak);
        const rAng = Math.atan2(rPeak, rSpan);
        [-1, 1].forEach((s) => {
          const slab = new THREE.Mesh(new THREE.BoxGeometry(rLen, 0.24, slopeL), jpTileMat);
          slab.position.set(0, 3.55 + rPeak * 0.5, s * rSpan * 0.5);
          slab.rotation.x = s * rAng;
          fs.add(slab);
        });
        const ridge = new THREE.Mesh(new THREE.BoxGeometry(rLen + 0.2, 0.36, 0.42), darkTileMat);
        ridge.position.set(0, 3.58 + rPeak, 0);
        // Brick triangular gable end walls under the pitched roof
        const gShape = new THREE.Shape();
        gShape.moveTo(-3.8, 0); gShape.lineTo(3.8, 0); gShape.lineTo(0, 1.9); gShape.closePath();
        const gEndGeo = new THREE.ExtrudeGeometry(gShape, { depth: 0.4, bevelEnabled: false });
        gEndGeo.rotateY(Math.PI / 2);
        const gEndL = new THREE.Mesh(gEndGeo, redBrickMat); gEndL.position.set(-10.5, 3.55, 0);
        const gEndR = new THREE.Mesh(gEndGeo, redBrickMat); gEndR.position.set( 10.1, 3.55, 0);
        fs.add(ridge, gEndL, gEndR);

        // Front Facade Details facing Zhoushan Rd (+Z) — straight from image_3da44e.png!
        // (a) Left: Ice-cream/Milk pickup counter window + warm lit interior + open wooden shutters + hanging dark-red menu board!
        const ordFrame = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.55, 0.28), concMat); ordFrame.position.set(-6.8, 2.05, 3.88);
        const ordGlow  = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.25, 0.32), warmGlowMat); ordGlow.position.set(-6.8, 2.05, 3.92);
        const shutL = new THREE.Mesh(new THREE.BoxGeometry(0.75, 1.45, 0.14), darkWoodMat); shutL.position.set(-9.1, 2.05, 3.95);
        const shutR = new THREE.Mesh(new THREE.BoxGeometry(0.65, 1.45, 0.14), darkWoodMat); shutR.position.set(-4.6, 2.05, 3.95);
        const redMenu = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.85, 0.16), new THREE.MeshBasicMaterial({ color: 0x8c1d18 }));
        redMenu.position.set(-6.8, 3.25, 4.18); redMenu.rotation.x = 0.18;
        fs.add(ordFrame, ordGlow, shutL, shutR, redMenu);

        // (b) Center-left: Silver-framed glass double entrance door + signature BLUE MILK CRATE!
        const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(2.5, 2.95, 0.28), concMat); doorFrame.position.set(-1.9, 1.48, 3.88);
        const doorGlass = new THREE.Mesh(new THREE.BoxGeometry(2.15, 2.65, 0.34), clearGlassMat); doorGlass.position.set(-1.9, 1.48, 3.92);
        const blueCrate = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.82, 0.55), new THREE.MeshLambertMaterial({ color: 0x1d4ed8 }));
        blueCrate.position.set(-3.4, 0.41, 4.35);
        fs.add(doorFrame, doorGlass, blueCrate);

        // (c) Right: 3 authentic arched red-brick display windows with colorful posters inside!
        const posterCols = [0x38bdf8, 0xec4899, 0xf59e0b];
        [1.6, 5.2, 8.6].forEach((wx, idx) => {
          const wFrame = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.65, 0.26), darkWoodMat); wFrame.position.set(wx, 2.0, 3.88);
          const wPoster = new THREE.Mesh(new THREE.BoxGeometry(1.35, 1.25, 0.32), new THREE.MeshBasicMaterial({ color: posterCols[idx] }));
          wPoster.position.set(wx, 2.0, 3.92);
          const wArch = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.16, 5, 10, Math.PI), redBrickMat);
          wArch.scale.set(1.0, 0.55, 1.0); wArch.position.set(wx, 2.75, 3.92);
          fs.add(wFrame, wPoster, wArch);
        });

        // Outdoor silver café tables & chairs + wooden tree-wrap bench under a massive aerial-root Banyan tree!
        [[3.2, 6.4], [6.8, 6.2]].forEach(([tx, tz]) => {
          const tbl = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.08, 1.25), concMat); tbl.position.set(tx, 0.85, tz);
          const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.85, 6), darkConcMat); leg.position.set(tx, 0.42, tz);
          fs.add(tbl, leg);
        });
        const bench = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.65, 1.4), richWoodMat); bench.position.set(9.8, 0.35, 8.2);
        const fsSign = makeSignBoard(11.5, 1.85, '臺大農場農產品展示中心', 'NTU FARM SHOP · 鮮奶・冰淇淋', '#6b2718', '#fde047');
        fsSign.position.set(2.8, 4.45, 4.65);
        fs.add(bench, fsSign);
        addBanyanTree(fs, 11.2, 0, 7.6, 1.65);

        fs.position.set(-302.0, -1.05, 224.0);
        fs.rotation.y = zhYaw;
        grp.add(fs);
      }

      // -----------------------------------------------------------------------
      // 3. 🌲 共同教學館 2.0＋共同三松木棧道 (L型紅褐磚拱窗校舍、三樓木格柵花架陽台、爬藤斜坡磚階、架高木棧道圍欄＋共同三松！)
      // -----------------------------------------------------------------------
      {
        const gt = new THREE.Group();
        const gtBrickMat = new THREE.MeshLambertMaterial({ map: makeBrickTex('#b6785e', '#875440') });
        const gtPlinth = new THREE.Mesh(new THREE.BoxGeometry(72, 4.2, 40), stoneTrimMat); gtPlinth.position.set(0, -2.1, 2);
        gt.add(gtPlinth);

        // Main North Wing (3F terracotta brick with deep ground arcade + 2F arched loggias + 3F wooden pergola gallery!)
        const northWing = new THREE.Mesh(new THREE.BoxGeometry(52, 12.6, 16), gtBrickMat); northWing.position.set(6, 6.3, -9);
        const westWing  = new THREE.Mesh(new THREE.BoxGeometry(16, 12.2, 30), gtBrickMat); westWing.position.set(-22, 6.1, 2);
        // Raw concrete horizontal slab bands & vertical structural pilasters
        [4.2, 8.4, 12.6].forEach((gy) => {
          const bandN = new THREE.Mesh(new THREE.BoxGeometry(52.8, 0.55, 16.6), concMat); bandN.position.set(6, gy, -9);
          const bandW = new THREE.Mesh(new THREE.BoxGeometry(16.6, 0.55, 30.6), concMat); bandW.position.set(-22, gy, 2);
          gt.add(bandN, bandW);
        });
        // Iconic 3F Wooden Lattice Pergola along the North Wing gallery (image_3d45e0.png!)
        const pergBeam = new THREE.Mesh(new THREE.BoxGeometry(36, 0.35, 2.4), richWoodMat); pergBeam.position.set(6, 10.6, -0.2);
        const pergRail = new THREE.Mesh(new THREE.BoxGeometry(36, 1.15, 0.25), richWoodMat); pergRail.position.set(6, 9.0, 0.8);
        gt.add(northWing, westWing, pergBeam, pergRail);
        for (let px = -11; px <= 23; px += 2.8) {
          const rafter = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.25, 2.6), richWoodMat); rafter.position.set(px, 10.7, -0.2);
          // 2F broad dark recessed arches along North Wing
          const a2 = new THREE.Mesh(new THREE.BoxGeometry(2.1, 2.6, 0.5), darkGlassMat); a2.position.set(px, 6.2, -0.9);
          const a1 = new THREE.Mesh(new THREE.BoxGeometry(2.1, 3.2, 0.6), new THREE.MeshLambertMaterial({ color: 0x20242c })); a1.position.set(px, 1.8, -0.9);
          gt.add(rafter, a2, a1);
        }

        // West Wing East-facing facade (+X): iconic row of 6 SEMICIRCULAR ARCHED 3F windows + concrete vertical ribs! (image_3d4317.png)
        for (let wz = -8; wz <= 12; wz += 4.0) {
          const rib = new THREE.Mesh(new THREE.BoxGeometry(0.75, 12.2, 0.75), concMat); rib.position.set(-13.8, 6.1, wz - 2.0);
          const w3Rect = new THREE.Mesh(new THREE.BoxGeometry(0.4, 1.8, 2.2), darkGlassMat); w3Rect.position.set(-13.9, 9.6, wz);
          const w3Arch = new THREE.Mesh(new THREE.CircleGeometry(1.1, 12, 0, Math.PI), darkGlassMat);
          w3Arch.rotation.y = Math.PI / 2; w3Arch.position.set(-13.85, 10.5, wz);
          const w2Win = new THREE.Mesh(new THREE.BoxGeometry(0.4, 2.0, 2.2), darkGlassMat); w2Win.position.set(-13.9, 6.2, wz);
          gt.add(rib, w3Rect, w3Arch, w2Win);
        }

        // ICONIC Diagonal Ivy-Draped Red-Brick Staircase Ramp on the West Wing front! (image_3d4317.png)
        const rampSh = new THREE.Shape();
        rampSh.moveTo(0, 0); rampSh.lineTo(10.5, 0); rampSh.lineTo(10.5, 1.5); rampSh.lineTo(3.2, 4.6); rampSh.lineTo(0, 4.6); rampSh.closePath();
        const rampGeo = new THREE.ExtrudeGeometry(rampSh, { depth: 3.4, bevelEnabled: false });
        const rampMesh = new THREE.Mesh(rampGeo, brick13Mat); rampMesh.position.set(-15.5, 0, 12.2);
        const rampConc = new THREE.Mesh(new THREE.BoxGeometry(10.6, 1.1, 3.6), concMat); rampConc.position.set(-10.2, 0.55, 13.9);
        const rampIvy  = new THREE.Mesh(new THREE.BoxGeometry(8.5, 1.8, 3.8), pineMat); rampIvy.position.set(-11.0, 2.8, 13.9); rampIvy.rotation.z = -0.36;
        gt.add(rampMesh, rampConc, rampIvy);

        // ICONIC Elevated Angled Dark-Wood Boardwalk Deck + Vertical Wooden Picket Railings + Birdhouses! (共同三松木棧道)
        const deckBase = new THREE.Mesh(new THREE.BoxGeometry(24, 0.72, 11.5), darkWoodMat); deckBase.position.set(5, 0.42, 9.8);
        const deckRamp = new THREE.Mesh(new THREE.BoxGeometry(9.5, 0.28, 3.6), richWoodMat); deckRamp.position.set(-9.5, 0.32, 13.5); deckRamp.rotation.z = 0.08;
        // Raised central root-protection wooden picket fence enclosure around the Three Pines!
        const fencePts = [[-5, 6.5], [14, 6.5], [14, 13.8], [-5, 13.8], [-5, 6.5]];
        for (let fi = 0; fi < 4; fi++) {
          const [x0, z0] = fencePts[fi], [x1, z1] = fencePts[fi + 1];
          const fLen = Math.hypot(x1 - x0, z1 - z0);
          const fAng = Math.atan2(x1 - x0, z1 - z0);
          const fRail = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, fLen), richWoodMat);
          fRail.position.set((x0 + x1) * 0.5, 1.65, (z0 + z1) * 0.5); fRail.rotation.y = fAng;
          gt.add(fRail);
          const steps = Math.max(3, Math.floor(fLen / 1.1));
          for (let si = 0; si <= steps; si++) {
            const u = si / steps;
            const picket = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.95, 0.11), richWoodMat);
            picket.position.set(x0 + (x1 - x0) * u, 1.22, z0 + (z1 - z0) * u);
            gt.add(picket);
          }
        }
        // Cute little wooden birdhouses on posts (seen in image_3d4317.png!)
        [-3.5, -2.2, -0.9].forEach((bx) => {
          const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.9, 5), darkWoodMat); p.position.set(bx, 1.5, 13.8);
          const h = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.36, 0.36), richWoodMat); h.position.set(bx, 2.55, 13.8);
          gt.add(p, h);
        });
        const gtSign = makeSignBoard(14, 2.8, '共同教學館', 'GONTONG HALL · 共同三松', '#7c2d12', '#fef08a');
        gtSign.position.set(6, 11.4, -0.5);
        gt.add(deckBase, deckRamp, gtSign);

        // 共同三松 (Three iconic spreading Taiwanese Black Pines leaning gracefully over the wooden deck!)
        [[-1.2, 9.6, 1.45, 0.14], [4.8, 9.2, 1.70, -0.10], [10.4, 10.4, 1.38, -0.18]].forEach(([px, pz, sc, lean]) => {
          const pine = new THREE.Group();
          const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.32 * sc, 0.52 * sc, 8.2 * sc, 7), darkWoodMat);
          tr.position.set(0, 4.0 * sc, 0); tr.rotation.z = lean;
          // Broad multi-tiered spreading flat pine crowns
          const topX = -Math.sin(lean) * 7.8 * sc;
          [
            [0, 8.2, 0, 4.6, 1.6], [2.4, 7.2, 1.2, 3.4, 1.3], [-2.5, 7.6, -1.0, 3.6, 1.4], [0.8, 9.6, -0.5, 3.0, 1.3]
          ].forEach(([cx, cy, cz, rad, hh], idx) => {
            const pad = new THREE.Mesh(new THREE.CylinderGeometry(rad * 0.72 * sc, rad * sc, hh * sc, 10), idx % 2 === 0 ? pineMat : pineLightMat);
            pad.position.set(topX + cx * sc, cy * sc, cz * sc);
            pine.add(pad);
          });
          pine.add(tr); pine.position.set(px, 0.5, pz);
          gt.add(pine);
        });

        gt.position.set(-366.0, -1.04, 212.0);
        gt.rotation.y = zhYaw;
        grp.add(gt);
      }

      // -----------------------------------------------------------------------
      // 4. 🧇 小木屋鬆餅 2.0 (實景深棕木屋基座＋米白上層山牆配棕色木構桁架＋斜頂＋木階護欄＋前方石砌三角花台與台大導覽牌！)
      // -----------------------------------------------------------------------
      {
        const hut = new THREE.Group();
        const wPlinth = new THREE.Mesh(new THREE.BoxGeometry(15.0, 3.8, 13.0), stoneTrimMat); wPlinth.position.set(0, -1.9, 1.2);
        // Dark horizontal timber lower cabin body + recessed warm waffle ordering counter
        const wLow = new THREE.Mesh(new THREE.BoxGeometry(9.6, 3.0, 7.2), darkWoodMat); wLow.position.y = 1.5;
        const wCounter = new THREE.Mesh(new THREE.BoxGeometry(6.2, 1.45, 0.35), warmGlowMat); wCounter.position.set(0, 1.85, 3.62);
        const wShelf = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.16, 0.65), richWoodMat); wShelf.position.set(0, 1.08, 3.85);
        // Side wooden steps & handrail on left (-X, visible in image_3da399.png!)
        const sideStair = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.4, 2.2), darkWoodMat); sideStair.position.set(-6.2, 0.7, 2.4);
        const sideRail = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.85, 0.16), richWoodMat); sideRail.position.set(-6.2, 1.65, 3.4);

        // SIGNATURE Cream-White Upper Triangular Gable with Dark-Brown Tudor Timber Framing! (image_3da399.png)
        const gSh = new THREE.Shape();
        gSh.moveTo(-4.8, 0); gSh.lineTo(4.8, 0); gSh.lineTo(0, 2.85); gSh.closePath();
        const gGeo = new THREE.ExtrudeGeometry(gSh, { depth: 7.2, bevelEnabled: false });
        gGeo.translate(0, 3.0, -3.6);
        const wGable = new THREE.Mesh(gGeo, creamWallMat);
        // Horizontal tie-beam + 5 vertical/angled dark-brown timber truss battens on front cream gable
        const tieBeam = new THREE.Mesh(new THREE.BoxGeometry(9.8, 0.28, 0.24), darkWoodMat); tieBeam.position.set(0, 3.05, 3.65);
        hut.add(wPlinth, wLow, wCounter, wShelf, sideStair, sideRail, wGable, tieBeam);
        [-3.0, -1.5, 0, 1.5, 3.0].forEach((bx) => {
          const bh = Math.max(0.45, 2.75 * (1 - Math.abs(bx) / 4.8));
          const batten = new THREE.Mesh(new THREE.BoxGeometry(0.24, bh, 0.22), darkWoodMat);
          batten.position.set(bx, 3.05 + bh * 0.5, 3.66);
          hut.add(batten);
        });
        // Wide overhanging dark-brown pitched gable roof slabs
        const roofSpan = 5.9;
        [-1, 1].forEach((s) => {
          const rSlab = new THREE.Mesh(new THREE.BoxGeometry(roofSpan, 0.24, 9.0), darkWoodMat);
          rSlab.position.set(s * 2.65, 4.45, 0); rSlab.rotation.z = -s * 0.54;
          hut.add(rSlab);
        });

        // Foreground raised stone-bordered flowerbed with lush colorful foliage + NTU white campus info monolith!
        const planter = new THREE.Mesh(new THREE.BoxGeometry(10.5, 0.72, 3.0), concMat); planter.position.set(0.4, 0.36, 5.8);
        const foliage = new THREE.Mesh(new THREE.BoxGeometry(9.8, 0.95, 2.4), pineMat); foliage.position.set(0.4, 0.95, 5.8);
        const redLeaves = new THREE.Mesh(new THREE.DodecahedronGeometry(0.95, 1), new THREE.MeshLambertMaterial({ color: 0x9f2c2c }));
        redLeaves.position.set(2.4, 1.35, 5.8);
        const infoStand = new THREE.Mesh(new THREE.BoxGeometry(1.1, 2.1, 0.24), whiteMat); infoStand.position.set(-0.8, 1.25, 6.8);
        const infoFoot  = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.65, 0.28), darkConcMat); infoFoot.position.set(-0.8, 0.5, 6.8);
        const wSign = makeSignBoard(8.8, 2.0, '小木屋鬆餅', 'NTU WAFFLE HUT', '#543015', '#fde047');
        wSign.position.set(0, 3.55, 3.92);
        hut.add(planter, foliage, redLeaves, infoStand, infoFoot, wSign);
        // Iconic flanking shade trees framing the little cabin (image_3da399.png!)
        addCampusTree(hut, -4.4, 0, 5.4, 1.15);
        addCampusTree(hut,  3.8, 0, 5.2, 1.25);

        hut.position.set(-358.0, -1.03, 256.0);
        hut.rotation.y = zhYaw;
        grp.add(hut);
      }

      // -----------------------------------------------------------------------
      // 5. 🏮 鹿鳴堂 2.0 (實景立體華夫格浮雕牆＋深綠琉璃瓦飛簷大屋頂＋4鮮紅圓柱白雕花陽台門廊＋金字鹿鳴堂＋側邊商街雨庇與木桌椅！)
      // -----------------------------------------------------------------------
      {
        const lm = new THREE.Group();
        const waffleMat = new THREE.MeshLambertMaterial({ map: makeWaffleWallTex() });
        const balMat = new THREE.MeshLambertMaterial({ map: makeCarvedBalustradeTex(), alphaTest: 0.35, side: THREE.DoubleSide });
        const offWhiteMat = new THREE.MeshLambertMaterial({ color: 0xeae5da });

        // Paved courtyard & stone plinth
        const lmPlinth = new THREE.Mesh(new THREE.BoxGeometry(58, 4.4, 48), stoneTrimMat); lmPlinth.position.y = -2.2;
        lm.add(lmPlinth);

        // Main Monumental Auditorium Hall wrapped in iconic 3D Waffle-Grid Coffered Panels! (image_3da0ea.png)
        const lmMain = new THREE.Mesh(new THREE.BoxGeometry(40, 15.2, 30), waffleMat); lmMain.position.set(3, 7.6, 1);
        // Smooth off-white structural corner piers & horizontal roof cornice framing the waffle grid!
        [[-17.2, -14.2], [23.2, -14.2], [-17.2, 16.2], [23.2, 16.2]].forEach(([cxL, czL]) => {
          const pier = new THREE.Mesh(new THREE.BoxGeometry(3.2, 15.6, 3.2), offWhiteMat);
          pier.position.set(cxL, 7.8, czL);
          lm.add(pier);
        });
        const lmEaveBand = new THREE.Mesh(new THREE.BoxGeometry(44.5, 1.2, 34.5), offWhiteMat); lmEaveBand.position.set(3, 15.2, 1);
        lm.add(lmMain, lmEaveBand);

        // ICONIC Sweeping Upturned Dark-Green Chinese Glazed Tile Hip Roof + Ridge + Traditional Corner Finials!
        const lmRoofLow = new THREE.Mesh(new THREE.ConeGeometry(34.5, 3.6, 4), copperMat);
        lmRoofLow.rotation.y = Math.PI / 4; lmRoofLow.scale.set(1.06, 1, 0.80); lmRoofLow.position.set(3, 17.2, 1);
        const lmRoofUp = new THREE.Mesh(new THREE.ConeGeometry(26.5, 4.6, 4), roofGreenMat);
        lmRoofUp.rotation.y = Math.PI / 4; lmRoofUp.scale.set(1.06, 1, 0.78); lmRoofUp.position.set(3, 19.6, 1);
        const lmRidge = new THREE.Mesh(new THREE.BoxGeometry(16, 1.15, 1.3), concMat); lmRidge.position.set(3, 21.8, 1);
        // Upturned roof ridge end ornaments (燕尾屋脊飾!)
        [-8.2, 8.2].forEach((rxR) => {
          const fin = new THREE.Mesh(new THREE.BoxGeometry(0.9, 2.2, 1.1), concMat);
          fin.position.set(3 + rxR, 22.6, 1);
          lm.add(fin);
        });
        lm.add(lmRoofLow, lmRoofUp, lmRidge);

        // SIGNATURE Protruding White Carved-Balustrade Entrance Portico supported by 4 BRIGHT RED Round Pillars!
        const portGrp = new THREE.Group();
        const pDeck = new THREE.Mesh(new THREE.BoxGeometry(17.2, 1.45, 7.8), offWhiteMat); pDeck.position.set(0, 5.8, 0);
        // Cutout white carved Chinese balustrade railing around front & sides of portico balcony
        const balF = new THREE.Mesh(new THREE.PlaneGeometry(17.2, 1.65), balMat); balF.position.set(0, 7.25, -3.92);
        const balL = new THREE.Mesh(new THREE.PlaneGeometry(7.8, 1.65), balMat); balL.rotation.y = Math.PI / 2; balL.position.set(-8.62, 7.25, 0);
        const balR = new THREE.Mesh(new THREE.PlaneGeometry(7.8, 1.65), balMat); balR.rotation.y = Math.PI / 2; balR.position.set( 8.62, 7.25, 0);
        // 4 Bold Bright-Red Cylindrical Pillars with white stone bases
        [-6.8, -2.5, 2.5, 6.8].forEach((rcx) => {
          const col = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.50, 5.2, 12), crimsonMat); col.position.set(rcx, 2.6, -2.8);
          const colBase = new THREE.Mesh(new THREE.CylinderGeometry(0.60, 0.64, 0.45, 12), stoneTrimMat); colBase.position.set(rcx, 0.22, -2.8);
          portGrp.add(col, colBase);
        });
        // Deep shaded dark auditorium foyer doors behind the red pillars
        const foyerVoid = new THREE.Mesh(new THREE.BoxGeometry(13.5, 5.0, 1.2), darkGlassMat); foyerVoid.position.set(0, 2.5, 3.4);
        portGrp.add(pDeck, balF, balL, balR, foyerVoid);
        portGrp.position.set(3, 0, -17.8);
        lm.add(portGrp);

        // Classic Golden "鹿 鳴 堂" Plaque mounted high on the waffle-grid facade!
        const lmSign = makeSignBoard(14.5, 3.0, '鹿   鳴   堂', 'LUMING HALL', '#8c3222', '#fde047');
        lmSign.position.set(3, 11.8, -14.25);
        lm.add(lmSign);

        // Side Shaded Shop/Restaurant Wing facing Zhoushan Rd (-X, seen on left of image_3da0ea.png!)
        const sideWing = new THREE.Mesh(
          new THREE.BoxGeometry(11.0, 11.8, 28),
          new THREE.MeshLambertMaterial({ map: makeDetailedFacadeTex('#e4dfd4', '#2a3542', '#cbd5e1', 5, 3, 'campus') })
        ); sideWing.position.set(-22.5, 5.9, 1);
        const sideCanopy = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.55, 29), darkConcMat); sideCanopy.position.set(-28.6, 4.4, 1);
        const sideShopGlow = new THREE.Mesh(new THREE.BoxGeometry(0.5, 3.2, 22), warmGlowMat); sideShopGlow.position.set(-28.05, 1.8, 1);
        // Round trimmed courtyard planter bush right in front of the portico + outdoor wooden picnic tables under shade trees!
        const bushRing = new THREE.Mesh(new THREE.CylinderGeometry(3.8, 4.0, 0.55, 18), stoneTrimMat); bushRing.position.set(3, 0.28, -24.5);
        const bushTop  = new THREE.Mesh(new THREE.DodecahedronGeometry(3.1, 1), pineMat); bushTop.scale.set(1.15, 0.45, 1.15); bushTop.position.set(3, 0.9, -24.5);
        for (let tz = -10; tz <= 6; tz += 5.2) {
          const pTbl = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.75, 2.2), richWoodMat);
          pTbl.position.set(-34.5, 0.38, tz);
          lm.add(pTbl);
        }
        lm.add(sideWing, sideCanopy, sideShopGlow, bushRing, bushTop);
        addBanyanTree(lm, -35.5, 0, -14.5, 1.55);

        lm.position.set(-358.0, -1.02, 336.0);
        lm.rotation.y = zhYaw;
        grp.add(lm);
      }

      // =======================================================================
      // Pass 2 — 舟山路尾端＋公館商圈 6 大實景精雕地標群（全部精算朝向與淨空！）
      //     6. 展書樓(＋地質標本館側景)  7. 大一女／研一舍舟山路側邊  8. 舟山路口草皮 NTU 標誌
      //     9. 銘傳國小(彩虹扇窗＋銀弧雨庇校門)  10. 水源市場(3D立體馬賽克百葉)  11. 公館麥當勞＆壽司郎＋老騎樓
      // =======================================================================
      const rgYaw = 0.68; // 羅斯福路 NW->SE 軸向角：西側建築 +X 朝路、東側銘傳國小 -X 朝羅斯福路且 -Z 朝舟山路口！

      // Custom high-craft Canvas textures for Pass 2
      function makeZhanshuSignTex() {
        const c = document.createElement('canvas'); c.width = 512; c.height = 128;
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#e5e7eb'; ctx.fillRect(0, 0, 512, 128);
        ctx.strokeStyle = '#64748b'; ctx.lineWidth = 6; ctx.strokeRect(4, 4, 504, 120);
        // Subtle panel seam lines like the real canopy fascia (image_3d427b.png)
        ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2;
        for (let x = 102; x < 500; x += 102) { ctx.beginPath(); ctx.moveTo(x, 4); ctx.lineTo(x, 124); ctx.stroke(); }
        ctx.fillStyle = '#0f172a'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.font = '900 72px "Kaiti TC", "STKaiti", "PingFang TC", serif';
        ctx.fillText('展    書    樓', 256, 66);
        const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
      }

      function makeRainbowFanTex() {
        const c = document.createElement('canvas'); c.width = 256; c.height = 144;
        const ctx = c.getContext('2d');
        ctx.clearRect(0, 0, 256, 144);
        const cols = ['#ef4444', '#facc15', '#22c55e', '#2563eb'];
        for (let i = 0; i < 4; i++) {
          const a0 = Math.PI + (i / 4) * Math.PI;
          const a1 = Math.PI + ((i + 1) / 4) * Math.PI;
          ctx.fillStyle = cols[i];
          ctx.beginPath(); ctx.moveTo(128, 136); ctx.arc(128, 136, 124, a0, a1); ctx.closePath(); ctx.fill();
        }
        // White radial mullion dividers + outer semicircular frame
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 7;
        for (let i = 1; i < 4; i++) {
          const a = Math.PI + (i / 4) * Math.PI;
          ctx.beginPath(); ctx.moveTo(128, 136); ctx.lineTo(128 + Math.cos(a) * 124, 136 + Math.sin(a) * 124); ctx.stroke();
        }
        ctx.beginPath(); ctx.arc(128, 136, 124, Math.PI, 0); ctx.closePath(); ctx.stroke();
        const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
      }

      function makeMingchuanCanopyTex() {
        const c = document.createElement('canvas'); c.width = 1024; c.height = 256;
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#c4ceda'; ctx.fillRect(0, 0, 1024, 256);
        // Fine corrugated silver-blue vertical metal ribs (image_3d3753.png)
        for (let x = 0; x < 1024; x += 12) {
          ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(x, 0, 4, 256);
          ctx.fillStyle = 'rgba(71,85,105,0.22)'; ctx.fillRect(x + 6, 0, 4, 256);
        }
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillStyle = '#dc2626';
        ctx.font = '900 84px "Kaiti TC", "PingFang TC", serif';
        ctx.fillText('臺北市大安區  銘傳國民小學', 512, 102);
        ctx.fillStyle = '#1e40af';
        ctx.font = '800 40px -apple-system, sans-serif';
        ctx.fillText('Taipei Municipal Mingchuan Elementary School', 512, 192);
        const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
      }

      function makeMingchuanCrestTex() {
        const c = document.createElement('canvas'); c.width = 128; c.height = 128;
        const ctx = c.getContext('2d');
        ctx.clearRect(0, 0, 128, 128);
        ctx.fillStyle = '#94a3b8';
        ctx.beginPath(); ctx.arc(64, 64, 60, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#1d4ed8'; ctx.lineWidth = 8;
        ctx.beginPath(); ctx.arc(64, 64, 52, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#dc2626'; ctx.font = '900 38px serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('銘傳', 64, 66);
        const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
      }

      // 水源市場 Yaacov Agam 鮮豔粉紫藍白垂直馬賽克立面底圖 (搭配實體 3D 凸出百葉片！)
      function makeShuiyuanMosaicTex() {
        const c = document.createElement('canvas'); c.width = 512; c.height = 512;
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#0ea5e9'; ctx.fillRect(0, 0, 512, 512);
        const pal = ['#ec4899', '#d946ef', '#ffffff', '#1d4ed8', '#38bdf8', '#a855f7', '#f472b6', '#e0f2fe'];
        const rows = 9, cols = 32;
        const rh = 512 / rows, cw = 512 / cols;
        for (let r = 0; r < rows; r++) {
          ctx.fillStyle = '#00b4ff'; ctx.fillRect(0, r * rh, 512, 7);
          ctx.fillStyle = '#0f172a'; ctx.fillRect(0, r * rh + 7, 512, rh - 7);
          for (let cl = 0; cl < cols; cl++) {
            const col = pal[(r * 5 + cl * 3 + (r % 3) * 2) % pal.length];
            ctx.fillStyle = col;
            ctx.fillRect(cl * cw + 2, r * rh + 7, cw - 4, rh - 9);
          }
        }
        const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
      }

      // 水源市場高對比藍塔點綴方塊貼圖 (亮藍配零星粉紅/白小窗格，神還原 image_3d3ab7.png!)
      function makeShuiyuanTowerTex(baseHex) {
        const c = document.createElement('canvas'); c.width = 128; c.height = 512;
        const ctx = c.getContext('2d');
        ctx.fillStyle = baseHex; ctx.fillRect(0, 0, 128, 512);
        const acc = ['#ec4899', '#ffffff', '#a855f7', '#f472b6'];
        for (let y = 36; y < 480; y += 44) {
          ctx.fillStyle = acc[Math.floor(y / 44) % acc.length];
          ctx.fillRect(48, y, 22, 22);
        }
        const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
      }

      // 壽司郎 (スシロー) 白底紅塊橫幅招牌
      function makeSushiroTex() {
        const c = document.createElement('canvas'); c.width = 512; c.height = 128;
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#f8fafc'; ctx.fillRect(0, 0, 512, 128);
        ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 6; ctx.strokeRect(3, 3, 506, 122);
        ctx.fillStyle = '#dc2626'; ctx.fillRect(18, 18, 126, 92);
        ctx.fillStyle = '#ffffff'; ctx.font = '900 36px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('壽司郎', 81, 65);
        ctx.fillStyle = '#0f172a'; ctx.font = '900 62px sans-serif';
        ctx.fillText('スシロー', 324, 66);
        const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
      }

      // 麥當勞公館店深棕底金色拱門 M 招牌
      function makeMcDonaldsTex() {
        const c = document.createElement('canvas'); c.width = 512; c.height = 128;
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#26211e'; ctx.fillRect(0, 0, 512, 128);
        ctx.fillStyle = '#facc15'; ctx.font = '900 92px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('M', 110, 68);
        ctx.fillStyle = '#ffffff'; ctx.font = '800 44px sans-serif';
        ctx.fillText('McDonald\'s', 322, 66);
        const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
      }

      // -----------------------------------------------------------------------
      // 6. 📚 展書樓 2.0 (灰白現代主義＋24道白色直向遮陽格柵＋藍綠窗帶＋弧緣「展書樓」外挑大雨庇＋左翼深灰磁磚腰牆＋鄰棟紅磚地質標本館！)
      // -----------------------------------------------------------------------
      {
        const zs = new THREE.Group();
        const zsTealMat = new THREE.MeshLambertMaterial({ color: 0x3b5d60 });
        const zsTileDadoMat = new THREE.MeshLambertMaterial({ map: makeBrickTex('#5b646e', '#3c434b') });

        // Raised campus walkway & plinth
        const zsPlinth = new THREE.Mesh(new THREE.BoxGeometry(48, 4.2, 28), stoneTrimMat); zsPlinth.position.set(-2, -2.1, 0);
        // Main 3-story crisp white modernist volume
        const zsBody = new THREE.Mesh(new THREE.BoxGeometry(34, 12.6, 18), whiteMat); zsBody.position.set(2, 6.3, 1);
        // Thick overhanging modernist roof eave + recessed shadow soffit
        const zsRoofSlab = new THREE.Mesh(new THREE.BoxGeometry(36.4, 1.05, 21.8), whiteMat); zsRoofSlab.position.set(2, 12.9, -0.2);
        const zsSoffit   = new THREE.Mesh(new THREE.BoxGeometry(35.8, 0.25, 20.6), concMat);  zsSoffit.position.set(2, 12.28, -0.2);

        // Recessed glazed facade & horizontal dark teal-gray spandrel band behind the vertical louvers (image_3d427b.png!)
        const zsWinBack = new THREE.Mesh(new THREE.BoxGeometry(32.2, 8.6, 0.4), darkGlassMat); zsWinBack.position.set(2, 7.6, -8.1);
        const zsSpandrel = new THREE.Mesh(new THREE.BoxGeometry(32.4, 2.35, 0.55), zsTealMat); zsSpandrel.position.set(2, 7.3, -8.2);
        // Left-wing 1F ribbon window + dark gray horizontal-tile dado wall + central structural white pier
        const zsLeftWin  = new THREE.Mesh(new THREE.BoxGeometry(13.2, 2.0, 0.45), clearGlassMat); zsLeftWin.position.set(-7.5, 2.6, -8.25);
        const zsLeftDado = new THREE.Mesh(new THREE.BoxGeometry(13.8, 1.45, 0.65), zsTileDadoMat); zsLeftDado.position.set(-7.5, 0.72, -8.28);
        const zsMidPier  = new THREE.Mesh(new THREE.BoxGeometry(1.15, 12.6, 1.35), whiteMat); zsMidPier.position.set(-0.2, 6.3, -8.45);
        zs.add(zsPlinth, zsBody, zsRoofSlab, zsSoffit, zsWinBack, zsSpandrel, zsLeftWin, zsLeftDado, zsMidPier);

        // SIGNATURE rhythmic dense row of 24 tall vertical white concrete brise-soleil fins! (image_3d427b.png & image_3d421e.png)
        for (let i = 0; i < 24; i++) {
          const fx = -14.2 + i * 1.40;
          if (Math.abs(fx - (-0.2)) < 0.7) continue;
          const isLeftWing = fx < -0.2;
          const finH = isLeftWing ? 8.8 : 7.0;
          const finY = isLeftWing ? 7.7 : 8.6;
          const fin = new THREE.Mesh(new THREE.BoxGeometry(0.22, finH, 1.15), whiteMat);
          fin.position.set(fx, finY, -8.65);
          zs.add(fin);
        }

        // ICONIC Sculpted Curved-Edge Cantilevered Entrance Canopy + Calligraphy "展 書 樓" Sign! (image_3d427b.png)
        const canoGrp = new THREE.Group();
        const canoTop = new THREE.Mesh(new THREE.BoxGeometry(15.2, 1.85, 4.2), whiteMat); canoTop.position.set(0, 4.75, -1.9);
        const canoRib = new THREE.Mesh(new THREE.BoxGeometry(14.8, 0.28, 3.8), concMat); canoRib.position.set(0, 3.72, -1.9);
        const zsFascia = new THREE.Mesh(
          new THREE.PlaneGeometry(14.8, 1.72),
          new THREE.MeshBasicMaterial({ map: makeZhanshuSignTex(), side: THREE.DoubleSide })
        );
        zsFascia.position.set(0, 4.75, -4.04); zsFascia.rotation.y = Math.PI;
        // Deep warm-lit entrance vestibule + flanking wooden institutional name strips + 3 broad granite steps
        const vestVoid = new THREE.Mesh(new THREE.BoxGeometry(6.8, 3.6, 1.4), new THREE.MeshLambertMaterial({ color: 0x171412 })); vestVoid.position.set(0, 1.8, 0.4);
        const vestGlow = new THREE.Mesh(new THREE.BoxGeometry(3.6, 2.8, 0.25), warmGlowMat); vestGlow.position.set(0, 1.6, 0.95);
        [-3.6, 3.6].forEach((pxP) => {
          const woodPlaq = new THREE.Mesh(new THREE.BoxGeometry(0.26, 1.35, 0.14), richWoodMat);
          woodPlaq.position.set(pxP, 2.1, -0.25);
          canoGrp.add(woodPlaq);
        });
        for (let st = 0; st < 3; st++) {
          const step = new THREE.Mesh(new THREE.BoxGeometry(15.2 + st * 0.6, 0.22, 0.9), concMat);
          step.position.set(0, 0.48 - st * 0.18, -1.0 - st * 0.65);
          canoGrp.add(step);
        }
        canoGrp.add(canoTop, canoRib, zsFascia, vestVoid, vestGlow);
        canoGrp.position.set(8.2, 0, -8.2);
        zs.add(canoGrp);

        // Adjacent Classic Red-Brick Geology Dept Specimen Hall wing on the left (-X, visible in image_3d427b.png & image_3d421e.png!)
        const geoWing = new THREE.Mesh(
          new THREE.BoxGeometry(12.5, 11.2, 16.5),
          new THREE.MeshLambertMaterial({ map: makeDetailedFacadeTex('#9c4a38', '#222d3a', '#e2dcd0', 3, 3, 'campus') })
        ); geoWing.position.set(-22.5, 5.6, 1.2);
        const geoRoof = new THREE.Mesh(new THREE.ConeGeometry(10.5, 2.8, 4), roofTileMat);
        geoRoof.rotation.y = Math.PI / 4; geoRoof.scale.set(0.9, 1, 1.2); geoRoof.position.set(-22.5, 12.6, 1.2);
        // Blue Zhoushan Rd campus directory sign + foreground lush tropical shrubs & shade trees
        const dirSign = makeSignBoard(1.6, 2.6, '舟山路', '展書樓・地質館', '#2563eb', '#ffffff');
        dirSign.position.set(16.8, 1.6, -12.2);
        const zShrub = new THREE.Mesh(new THREE.BoxGeometry(14, 1.15, 2.4), pineMat); zShrub.position.set(-7.5, 0.58, -11.5);
        zs.add(geoWing, geoRoof, dirSign, zShrub);
        addCampusTree(zs, -14.5, 0, -11.8, 1.35);
        addCampusTree(zs,  14.5, 0, -11.6, 1.25);

        zs.position.set(-462.0, -0.98, 368.0);
        zs.rotation.y = zhYaw;
        grp.add(zs);
      }

      // -----------------------------------------------------------------------
      // 7. 🧱 舟山路尾端・大一女舍／研一舍側邊 2.0 (紅棕5層宿舍立面＋斜坡紅磚外梯＋半圓磚拱穿廊＋現代紅磚混凝土方盒亭＋長段紅磚矮牆花台！)
      // -----------------------------------------------------------------------
      {
        const fd = new THREE.Group();
        const dormBrickMat = new THREE.MeshLambertMaterial({ map: makeDetailedFacadeTex('#9c6855', '#232c38', '#8d7f72', 7, 5, 'campus') });
        const warmRedBrick = new THREE.MeshLambertMaterial({ map: makeBrickTex('#9c5240', '#6d3629') });

        const fdPlinth = new THREE.Mesh(new THREE.BoxGeometry(50, 4.2, 32), stoneTrimMat); fdPlinth.position.y = -2.1;
        // Main 5-story reddish-brown brick dormitory block (大一女 / 研一舍)
        const fdMain = new THREE.Mesh(new THREE.BoxGeometry(36, 17.5, 19), dormBrickMat); fdMain.position.set(4, 8.75, -2.5);
        const fdCorn = new THREE.Mesh(new THREE.BoxGeometry(37.0, 0.9, 20.0), stoneTrimMat); fdCorn.position.set(4, 17.8, -2.5);
        // Protruding exterior air-con compressor boxes
        for (let ax = -10; ax <= 18; ax += 7) {
          for (let ay = 5; ay <= 14; ay += 4.5) {
            const ac = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.75, 0.65), concMat);
            ac.position.set(ax, ay, 7.25);
            fd.add(ac);
          }
        }
        fd.add(fdPlinth, fdMain, fdCorn);

        // (a) Right-side (+X, east): Iconic rising diagonal red-brick exterior staircase & parapet wall! (image_3d3ef7.png)
        const stSh = new THREE.Shape();
        stSh.moveTo(0, 0); stSh.lineTo(14.5, 0); stSh.lineTo(14.5, 5.4); stSh.lineTo(9.2, 5.4); stSh.lineTo(2.4, 2.0); stSh.lineTo(0, 2.0); stSh.closePath();
        const stGeo = new THREE.ExtrudeGeometry(stSh, { depth: 3.6, bevelEnabled: false });
        const stMesh = new THREE.Mesh(stGeo, warmRedBrick); stMesh.position.set(7.5, 0, 7.2);
        const stCap  = new THREE.Mesh(new THREE.BoxGeometry(14.8, 0.35, 3.9), concMat); stCap.position.set(14.7, 0.18, 9.0);
        fd.add(stMesh, stCap);

        // (b) Center: Authentic Semicircular Red-Brick Archway Passage leading into the dorm plaza! (image_3d3ef7.png & image_3d3e7c.png)
        const archSh = new THREE.Shape();
        archSh.moveTo(-4.8, 0); archSh.lineTo(-2.6, 0); archSh.lineTo(-2.6, 2.5);
        archSh.absarc(0, 2.5, 2.6, Math.PI, 0, true);
        archSh.lineTo(2.6, 0); archSh.lineTo(4.8, 0); archSh.lineTo(4.8, 6.2); archSh.lineTo(-4.8, 6.2); archSh.closePath();
        const archGeo = new THREE.ExtrudeGeometry(archSh, { depth: 4.4, bevelEnabled: false });
        const archMesh = new THREE.Mesh(archGeo, warmRedBrick); archMesh.position.set(1.2, 0, 6.8);
        const archVoid = new THREE.Mesh(new THREE.BoxGeometry(5.0, 5.0, 3.8), new THREE.MeshLambertMaterial({ color: 0x161412 })); archVoid.position.set(1.2, 2.5, 9.2);
        const archCap  = new THREE.Mesh(new THREE.BoxGeometry(10.0, 0.45, 4.8), concMat); archCap.position.set(1.2, 6.4, 9.0);
        fd.add(archMesh, archVoid, archCap);

        // (c) Left (-X, toward Roosevelt Rd): Signature Brutalist Red-Brick & Concrete Rectangular Pavilion Box! (image_3d3e7c.png & image_3d3b95.png)
        const pavBox = new THREE.Mesh(new THREE.BoxGeometry(11.5, 6.4, 7.2), warmRedBrick); pavBox.position.set(-14.5, 3.2, 7.8);
        const pavFace = new THREE.Mesh(new THREE.BoxGeometry(7.8, 4.0, 0.6), stoneTrimMat); pavFace.position.set(-14.5, 4.0, 11.45);
        const pavRecess = new THREE.Mesh(new THREE.BoxGeometry(7.8, 2.1, 1.4), darkTileMat); pavRecess.position.set(-14.5, 1.05, 11.0);
        const pavCap = new THREE.Mesh(new THREE.BoxGeometry(11.9, 0.48, 7.6), concMat); pavCap.position.set(-14.5, 6.55, 7.8);
        // Long stepped red-brick retaining wall + green grass strip + campus trees framing Zhoushan Rd!
        const retWall = new THREE.Mesh(new THREE.BoxGeometry(38, 1.35, 1.0), warmRedBrick); retWall.position.set(-6, 0.68, 13.5);
        const retGrass = new THREE.Mesh(new THREE.BoxGeometry(37, 0.55, 2.8), new THREE.MeshLambertMaterial({ color: 0x45803c })); retGrass.position.set(-6, 0.28, 12.2);
        fd.add(pavBox, pavFace, pavRecess, pavCap, retWall, retGrass);
        addCampusTree(fd, -19.5, 0.3, 12.2, 1.25);
        addCampusTree(fd,  -6.5, 0.3, 12.2, 1.35);

        fd.position.set(-574.0, -0.92, 332.0);
        fd.rotation.y = zhYaw;
        grp.add(fd);
      }

      // -----------------------------------------------------------------------
      // 8. 🌺 羅斯福路×舟山路入口草皮 NTU 標誌 (修剪綠籬橢圓花島＋鮮紅花叢＋NTU 入口立牌＋黃色柵欄機！image_3d3b95.png)
      // -----------------------------------------------------------------------
      {
        const ne = new THREE.Group();
        const islBase = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.6, 2.6, 24), stoneTrimMat); islBase.scale.set(1.25, 1, 0.78); islBase.position.y = -1.2;
        const islGrass = new THREE.Mesh(new THREE.CylinderGeometry(4.0, 4.1, 0.32, 24), new THREE.MeshLambertMaterial({ color: 0x43853b })); islGrass.scale.set(1.22, 1, 0.76); islGrass.position.y = 0.16;
        // Trimmed dark-green hedge ring + iconic bright crimson flowerbed in front!
        const hRing = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.6, 0.72, 20), pineMat); hRing.scale.set(1.18, 1, 0.72); hRing.position.y = 0.55;
        const redBed = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 2.1, 0.62, 16), crimsonMat); redBed.scale.set(1.25, 1, 0.72); redBed.position.set(-1.1, 0.92, 0.3);
        // Sculpted purple-green NTU entrance monument + yellow parking barrier gate box!
        const monL = new THREE.Mesh(new THREE.BoxGeometry(0.45, 2.6, 0.45), new THREE.MeshLambertMaterial({ color: 0x5b4b8a })); monL.position.set(1.0, 1.5, -1.4);
        const monR = new THREE.Mesh(new THREE.BoxGeometry(0.45, 2.6, 0.45), new THREE.MeshLambertMaterial({ color: 0x5b4b8a })); monR.position.set(1.0, 1.5,  1.4);
        const ntuSign = makeSignBoard(4.6, 1.8, 'N T U', '國立臺灣大學 舟山路', '#14532d', '#fde047');
        ntuSign.position.set(1.0, 2.1, 0); ntuSign.rotation.y = Math.PI / 2;
        const gateBox = new THREE.Mesh(new THREE.BoxGeometry(0.55, 1.25, 0.55), new THREE.MeshLambertMaterial({ color: 0xeab308 })); gateBox.position.set(-0.5, 0.62, 3.6);
        ne.add(islBase, islGrass, hRing, redBed, monL, monR, ntuSign, gateBox);
        ne.position.set(-590.0, -0.88, 412.0);
        ne.rotation.y = zhYaw;
        grp.add(ne);
      }

      // -----------------------------------------------------------------------
      // 9. 🌈 銘傳國小 2.0 (面向舟山路口彩色彩虹半圓扇窗＋面向羅斯福路圓弧銀藍浪板雨庇＋二樓白格圓弧玻璃室＋斜向白格柵＋紅磚校徽大門！)
      // -----------------------------------------------------------------------
      {
        const mc = new THREE.Group();
        const mcWallMat = new THREE.MeshLambertMaterial({ map: makeDetailedFacadeTex('#ddd0b8', '#2a3848', '#e5e0d5', 8, 3, 'campus') });
        const mcPlinth = new THREE.Mesh(new THREE.BoxGeometry(52, 4.4, 44), stoneTrimMat); mcPlinth.position.y = -2.2;
        // L-shaped main 3F school building (Mingchuan Bldg + Shuxiang Bldg)
        const mcMain = new THREE.Mesh(new THREE.BoxGeometry(44, 13.8, 34), mcWallMat); mcMain.position.set(2, 6.9, 2);
        const mcRoofTrim = new THREE.Mesh(new THREE.BoxGeometry(45.2, 0.9, 35.2), whiteMat); mcRoofTrim.position.set(2, 14.0, 2);
        mc.add(mcPlinth, mcMain, mcRoofTrim);

        // (a) North-West Wing (-Z, directly visible when exiting Zhoushan Rd! image_3d3b95.png & image_3d3ab7.png):
        //     Tall cream-beige stair tower crowned with the ICONIC Colorful 4-Color Rainbow Fan Semicircular Window!
        const fanTower = new THREE.Mesh(new THREE.BoxGeometry(13.5, 16.5, 10.0), new THREE.MeshLambertMaterial({ color: 0xdcc9a8 }));
        fanTower.position.set(-12.5, 8.25, -14.5);
        const fanWin = new THREE.Mesh(
          new THREE.PlaneGeometry(8.8, 4.8),
          new THREE.MeshBasicMaterial({ map: makeRainbowFanTex(), alphaTest: 0.2, side: THREE.DoubleSide })
        );
        fanWin.position.set(-12.5, 13.4, -19.65); fanWin.rotation.y = Math.PI;
        const fanFrame = new THREE.Mesh(new THREE.BoxGeometry(8.8, 6.2, 0.45), whiteMat); fanFrame.position.set(-12.5, 7.6, -19.55);
        const fanGlass = new THREE.Mesh(new THREE.BoxGeometry(7.6, 5.2, 0.55), darkGlassMat); fanGlass.position.set(-12.5, 7.6, -19.6);
        mc.add(fanTower, fanWin, fanFrame, fanGlass);

        // (b) West Facade facing Roosevelt Rd (-X, image_3d3753.png!):
        //     SIGNATURE Curved Corrugated Silver-Blue Drum Canopy + Red LED Clock Ticker + 2F White-Mullioned Curved Glass Sunroom!
        const drumX = -20.0, drumZ = -4.5;
        const drumCanopy = new THREE.Mesh(
          new THREE.CylinderGeometry(6.4, 6.4, 2.65, 22, 1, true, Math.PI, Math.PI),
          new THREE.MeshBasicMaterial({ map: makeMingchuanCanopyTex(), side: THREE.DoubleSide })
        );
        drumCanopy.position.set(drumX, 5.1, drumZ);
        const drumSoffit = new THREE.Mesh(new THREE.CylinderGeometry(6.35, 6.35, 0.3, 22, 1, false, Math.PI, Math.PI), whiteMat);
        drumSoffit.position.set(drumX, 3.82, drumZ);
        // 2F Curved Glass Sunroom with crisp white vertical mullions!
        const drumGlass = new THREE.Mesh(
          new THREE.CylinderGeometry(6.1, 6.1, 3.4, 22, 1, true, Math.PI, Math.PI),
          new THREE.MeshStandardMaterial({ color: 0x3b607a, metalness: 0.45, roughness: 0.2 })
        );
        drumGlass.position.set(drumX, 8.15, drumZ);
        for (let k = 0; k <= 8; k++) {
          const a = Math.PI + (k / 8) * Math.PI;
          const mull = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.55, 0.18), whiteMat);
          mull.position.set(drumX + Math.sin(a) * 6.2, 8.15, drumZ + Math.cos(a) * 6.2);
          mc.add(mull);
        }
        const drumBandTop = new THREE.Mesh(new THREE.CylinderGeometry(6.25, 6.25, 0.25, 22, 1, false, Math.PI, Math.PI), whiteMat);
        drumBandTop.position.set(drumX, 9.85, drumZ);
        // Glowing red LED date/time ticker under the curved entrance canopy
        const mcLedBox = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.65, 5.2), darkTileMat); mcLedBox.position.set(drumX - 5.2, 3.35, drumZ);
        const mcLedRed = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.24, 4.6), new THREE.MeshBasicMaterial({ color: 0xff3b30 })); mcLedRed.position.set(drumX - 5.25, 3.35, drumZ);
        mc.add(drumCanopy, drumSoffit, drumGlass, drumBandTop, mcLedBox, mcLedRed);

        // Rhythmic Row of 11 Tall Angled White Concrete Louver Fins to the right of the curved entrance! (image_3d3753.png)
        for (let fz = 3.5; fz <= 17.5; fz += 1.35) {
          const fin = new THREE.Mesh(new THREE.BoxGeometry(1.15, 7.2, 0.32), whiteMat);
          fin.position.set(-20.6, 6.4, fz); fin.rotation.y = 0.42;
          mc.add(fin);
        }

        // Authentic Red-Brick Gate Pillars + Vertical Silver-Barred Sliding School Gate + Round Blue "銘傳" Crest!
        const gateX = -25.2;
        [-12.5, 4.5].forEach((gz) => {
          const p = new THREE.Mesh(new THREE.BoxGeometry(1.1, 3.1, 1.1), brick13Mat); p.position.set(gateX, 1.55, gz);
          const c = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.24, 1.28), stoneTrimMat); c.position.set(gateX, 3.15, gz);
          mc.add(p, c);
        });
        const gTopBar = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 16.4), concMat); gTopBar.position.set(gateX, 2.45, -4.0);
        const gBotBar = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 16.4), concMat); gBotBar.position.set(gateX, 0.35, -4.0);
        mc.add(gTopBar, gBotBar);
        for (let bz = -11.6; bz <= 3.6; bz += 0.95) {
          const bar = new THREE.Mesh(new THREE.BoxGeometry(0.10, 2.15, 0.10), concMat);
          bar.position.set(gateX, 1.4, bz);
          mc.add(bar);
        }
        const crestDisc = new THREE.Mesh(
          new THREE.PlaneGeometry(1.85, 1.85),
          new THREE.MeshBasicMaterial({ map: makeMingchuanCrestTex(), alphaTest: 0.25, side: THREE.DoubleSide })
        );
        crestDisc.rotation.y = -Math.PI / 2; crestDisc.position.set(gateX - 0.16, 1.45, -2.5);
        mc.add(crestDisc);

        mc.position.set(-536.0, -0.92, 424.0);
        mc.rotation.y = rgYaw;
        grp.add(mc);
      }

      // -----------------------------------------------------------------------
      // 10. 🎨 水源市場 2.0 (公館超醒目亮青藍＋寶藍雙色階梯塔＋實體 3D 凸出粉/紫/藍/白 Agam 動態馬賽克百葉＋頂樓機房＋白底藍字水源市場！)
      // -----------------------------------------------------------------------
      {
        const sm = new THREE.Group();
        const cyanMat   = new THREE.MeshLambertMaterial({ color: 0x00b8ff });
        const cobaltMat = new THREE.MeshLambertMaterial({ color: 0x1d4ed8 });
        const towerCyanMat   = new THREE.MeshLambertMaterial({ map: makeShuiyuanTowerTex('#00b8ff') });
        const towerCobaltMat = new THREE.MeshLambertMaterial({ map: makeShuiyuanTowerTex('#1d4ed8') });
        const mosaicMat = new THREE.MeshLambertMaterial({ map: makeShuiyuanMosaicTex() });

        const smPlinth = new THREE.Mesh(new THREE.BoxGeometry(56, 4.4, 56), concMat); smPlinth.position.y = -2.2;
        // Main 11-story market & municipal office block wrapped in vibrant mosaic louver texture
        const smCore = new THREE.Mesh(new THREE.BoxGeometry(46, 35, 46), mosaicMat); smCore.position.y = 17.5;

        // 4 Monumental Corner Stair/Elevator Towers (bright cyan outer + royal cobalt inner bands with pink/white squares! image_3d3ab7.png)
        [[-22.5, -22.5], [22.5, -22.5], [-22.5, 22.5], [22.5, 22.5]].forEach(([cxS, czS], idx) => {
          const tOut = new THREE.Mesh(new THREE.BoxGeometry(10.5, 37.5, 10.5), idx % 2 === 0 ? towerCyanMat : cyanMat);
          tOut.position.set(cxS, 18.75, czS);
          const tBand = new THREE.Mesh(new THREE.BoxGeometry(4.2, 37.7, 10.8), towerCobaltMat);
          tBand.position.set(cxS - Math.sign(cxS) * 2.2, 18.8, czS);
          sm.add(tOut, tBand);
        });

        // REAL 3D Protruding Kinetic Colored Louver Fins across the main Roosevelt-facing (+X) & North (-Z) facades!
        const finPal = [0xec4899, 0xd946ef, 0xffffff, 0x1d4ed8, 0x38bdf8, 0xa855f7, 0xf472b6].map(
          c => new THREE.MeshLambertMaterial({ color: c })
        );
        for (let fl = 0; fl < 7; fl++) {
          const fy = 8.5 + fl * 3.7;
          const slabX = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.55, 36), cyanMat); slabX.position.set(23.4, fy - 1.6, 0);
          const slabZ = new THREE.Mesh(new THREE.BoxGeometry(36, 0.55, 1.4), cyanMat); slabZ.position.set(0, fy - 1.6, -23.4);
          sm.add(slabX, slabZ);
          for (let j = 0; j < 11; j++) {
            const posAlong = -15.5 + j * 3.1;
            const matIdx = (fl * 3 + j * 2) % finPal.length;
            const finX = new THREE.Mesh(new THREE.BoxGeometry(1.15, 3.1, 0.32), finPal[matIdx]);
            finX.position.set(23.55, fy, posAlong);
            const finZ = new THREE.Mesh(new THREE.BoxGeometry(0.32, 3.1, 1.15), finPal[(matIdx + 2) % finPal.length]);
            finZ.position.set(posAlong, fy, -23.55);
            sm.add(finX, finZ);
          }
        }

        // Bold cyan roof cornice frame + recessed white mechanical rooftop penthouse + iconic "水源市場" base canopy!
        const smTopFrame = new THREE.Mesh(new THREE.BoxGeometry(50, 2.4, 50), cyanMat); smTopFrame.position.y = 36.2;
        const smPent     = new THREE.Mesh(new THREE.BoxGeometry(28, 4.8, 22), whiteMat); smPent.position.set(-2, 39.2, 0);
        const smBaseCanopy = new THREE.Mesh(new THREE.BoxGeometry(4.0, 2.6, 36), cyanMat); smBaseCanopy.position.set(24.5, 4.8, 0);
        const smSign = makeSignBoard(20, 3.6, '水 源 市 場', 'SHUIYUAN MARKET', '#0284c7', '#ffffff');
        smSign.position.set(26.6, 5.0, 0); smSign.rotation.y = Math.PI / 2;
        const mktGlow = new THREE.Mesh(new THREE.BoxGeometry(0.8, 3.4, 30), warmGlowMat); mktGlow.position.set(23.2, 1.7, 0);
        sm.add(smPlinth, smCore, smTopFrame, smPent, smBaseCanopy, smSign, mktGlow);

        sm.position.set(-646.0, -0.80, 506.0);
        sm.rotation.y = rgYaw;
        grp.add(sm);
      }

      // -----------------------------------------------------------------------
      // 11. 🍔 公館麥當勞＆壽司郎商業大樓＋老騎樓街屋 (戀戀台大15F高樓＋多幅壽司郎紅白橫幅＋麥當勞金色大M＋OWNDAYS/O-chi老街屋！image_3d3b33.png)
      // -----------------------------------------------------------------------
      {
        const gc = new THREE.Group();
        const gcPlinth = new THREE.Mesh(new THREE.BoxGeometry(44, 4.4, 68), concMat); gcPlinth.position.y = -2.2;
        gc.add(gcPlinth);

        // (a) North Block (-Z, directly ahead when exiting Zhoushan Rd): 15-Story 戀戀台大 Commercial Tower!
        const towerBody = new THREE.Mesh(
          new THREE.BoxGeometry(30, 48, 38),
          new THREE.MeshLambertMaterial({ map: makeDetailedFacadeTex('#aca296', '#253548', '#d6d1c8', 8, 14, 'glass') })
        ); towerBody.position.set(-4, 24, -13);
        const towerCap = new THREE.Mesh(new THREE.BoxGeometry(31, 1.4, 39), stoneTrimMat); towerCap.position.set(-4, 48.5, -13);
        // Dark-gray/warm-brown 3F commercial podium + pedestrian arcade canopy facing Roosevelt Rd (+X!)
        const podium = new THREE.Mesh(new THREE.BoxGeometry(34, 12.2, 41), new THREE.MeshLambertMaterial({ color: 0x7c746c }));
        podium.position.set(-2, 6.1, -13);
        const arcadeRoof = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.55, 42), darkConcMat); arcadeRoof.position.set(16.8, 4.2, -13);
        const shop1FGlow = new THREE.Mesh(new THREE.BoxGeometry(0.6, 3.6, 36), warmGlowMat); shop1FGlow.position.set(15.2, 1.9, -13);
        const shop1FGlass = new THREE.Mesh(new THREE.BoxGeometry(0.9, 3.8, 37), clearGlassMat); shop1FGlass.position.set(15.3, 1.9, -13);
        gc.add(towerBody, towerCap, podium, arcadeRoof, shop1FGlow, shop1FGlass);

        // Crisp Protruding 3D Signboards facing Roosevelt Rd (+X, straight from image_3d3b33.png!):
        //   - 2F & 3F Multiple iconic white-and-red SUSHIRO (スシロー 壽司郎) banners!
        const sushiroMat = new THREE.MeshBasicMaterial({ map: makeSushiroTex(), side: THREE.DoubleSide });
        [[-22, 8.6], [-22, 11.4], [-9, 8.6], [-9, 11.4]].forEach(([sz, sy]) => {
          const sb = new THREE.Mesh(new THREE.BoxGeometry(0.35, 2.1, 10.5), [sushiroMat, sushiroMat, signFrameMat, signFrameMat, signFrameMat, signFrameMat]);
          sb.position.set(15.4, sy, sz);
          gc.add(sb);
        });
        //   - 1F Iconic McDonald's Dark Fascia with GOLDEN ARCHES 'M'!
        const mcdMat = new THREE.MeshBasicMaterial({ map: makeMcDonaldsTex(), side: THREE.DoubleSide });
        const mcdBoard = new THREE.Mesh(new THREE.BoxGeometry(0.45, 2.3, 11.8), [mcdMat, mcdMat, signFrameMat, signFrameMat, signFrameMat, signFrameMat]);
        mcdBoard.position.set(15.6, 5.2, -2.5);
        //   - Chunghwa Telecom blue-white sign beside McDonald's
        const chtSign = makeSignBoard(8.2, 1.7, '中華電信', 'CHUNGHWA TELECOM', '#1d4ed8', '#ffffff');
        chtSign.position.set(15.5, 5.4, -18.0); chtSign.rotation.y = Math.PI / 2;
        gc.add(mcdBoard, chtSign);

        // (b) South Block (+Z, right beside 水源市場): Retro 4-Story Dark-Brown Taipei Shophouses (OWNDAYS / O-chi / 公館商圈!)
        const shophouse = new THREE.Mesh(
          new THREE.BoxGeometry(24, 15.8, 25),
          new THREE.MeshLambertMaterial({ map: makeDetailedFacadeTex('#5e534a', '#1e293b', '#877a6e', 6, 4, 'taipei') })
        ); shophouse.position.set(3, 7.9, 20.5);
        const ribbedWing = new THREE.Mesh(new THREE.BoxGeometry(25, 16.5, 6.2), new THREE.MeshLambertMaterial({ color: 0x4b4038 }));
        ribbedWing.position.set(3, 8.25, 30.2);
        const ownSign = makeSignBoard(8.5, 1.55, 'OWNDAYS', '', '#0f172a', '#ffffff');
        ownSign.position.set(15.4, 4.4, 27.2); ownSign.rotation.y = Math.PI / 2;
        const ochiSign = makeSignBoard(6.5, 1.45, 'O-chi', '', '#1e3a5f', '#93c5fd');
        ochiSign.position.set(15.4, 6.4, 18.8); ochiSign.rotation.y = Math.PI / 2;
        const redShopSign = makeSignBoard(6.5, 1.45, '公館商圈', 'GONGGUAN', '#c2410c', '#fde047');
        redShopSign.position.set(15.4, 6.4, 11.4); redShopSign.rotation.y = Math.PI / 2;
        const retroGlow = new THREE.Mesh(new THREE.BoxGeometry(0.6, 3.2, 23), warmGlowMat); retroGlow.position.set(15.1, 1.7, 20.0);
        gc.add(shophouse, ribbedWing, ownSign, ochiSign, redShopSign, retroGlow);

        gc.position.set(-700.0, -0.85, 426.0);
        gc.rotation.y = rgYaw;
        grp.add(gc);
      }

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

      // =======================================================================
      // v7a (Pass 1) — 羅斯福路中後段 4 大實景精雕地標群
      //     1. 台大捷絲旅尊賢館 (Just Sleep NTU)   2. 台大第二學生活動中心 (二活)
      //     3. 羅斯福路西側・二活對岸公館街屋群     4. 羅斯福路尾端西側・台大寰宇堂高樓與老街屋
      // =======================================================================

      // Custom high-craft Canvas textures for v7a Roosevelt Rd landmarks
      function makeJustSleepTowerTex() {
        const c = document.createElement('canvas'); c.width = 512; c.height = 512;
        const ctx = c.getContext('2d');
        // Soft pinkish-beige textured ceramic tile facade (image_3cc713.png)
        ctx.fillStyle = '#d3ada0'; ctx.fillRect(0, 0, 512, 512);
        for (let y = 0; y < 512; y += 10) {
          ctx.fillStyle = 'rgba(130,85,72,0.10)'; ctx.fillRect(0, y, 512, 1.5);
        }
        const rows = 5, cols = 6;
        const rh = 512 / rows, cw = 512 / cols;
        for (let r = 0; r < rows; r++) {
          for (let cl = 0; cl < cols; cl++) {
            const wx = cl * cw + cw * 0.14, wy = r * rh + rh * 0.28;
            const ww = cw * 0.72, wh = rh * 0.42;
            // Deep recessed curved window bay shadow
            ctx.fillStyle = '#6e564d'; ctx.fillRect(wx - 3, wy - 4, ww + 6, wh + 6);
            // Glass with pale sheer hotel curtains inside
            ctx.fillStyle = '#c8d6dc'; ctx.fillRect(wx, wy, ww, wh);
            ctx.fillStyle = '#475569'; ctx.fillRect(wx + ww * 0.22, wy, ww * 0.22, wh);
            // Central vertical pinkish cylindrical mullion splitting each guestroom window pair
            ctx.fillStyle = '#c49d90'; ctx.fillRect(wx + ww * 0.44, wy - 2, ww * 0.12, wh + 4);
            // Subtle window sill highlight
            ctx.fillStyle = '#e6cfc6'; ctx.fillRect(wx - 3, wy + wh, ww + 6, 4);
          }
        }
        const tex = new THREE.CanvasTexture(c);
        tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.ClampToEdgeWrapping;
        tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
      }

      function makeJustSleepPodiumTex() {
        const c = document.createElement('canvas'); c.width = 1024; c.height = 256;
        const ctx = c.getContext('2d');
        // Warm brownish-terracotta mosaic tile cladding for the cantilevered 2F/3F drum
        ctx.fillStyle = '#b48a78'; ctx.fillRect(0, 0, 1024, 256);
        for (let y = 0; y < 256; y += 10) {
          ctx.fillStyle = 'rgba(70,45,36,0.16)'; ctx.fillRect(0, y, 1024, 2);
        }
        // Continuous curved dark-green panoramic 2F dining glass ribbon across middle!
        const g = ctx.createLinearGradient(0, 96, 0, 162);
        g.addColorStop(0, '#1e3533'); g.addColorStop(0.5, '#335752'); g.addColorStop(1, '#122120');
        ctx.fillStyle = g; ctx.fillRect(0, 96, 1024, 66);
        ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 3;
        for (let x = 0; x < 1024; x += 48) { ctx.beginPath(); ctx.moveTo(x, 96); ctx.lineTo(x, 162); ctx.stroke(); }
        // Bold silver 3D-shaded lettering centered on Roosevelt Rd front face (around x=512)
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillStyle = 'rgba(30,20,16,0.55)';
        ctx.font = '900 44px -apple-system, "PingFang TC", sans-serif';
        ctx.fillText('捷 絲 旅 臺 大 尊 賢 館', 514, 54);
        ctx.fillStyle = '#e8ecf2';
        ctx.fillText('捷 絲 旅 臺 大 尊 賢 館', 512, 51);
        ctx.fillStyle = 'rgba(30,20,16,0.55)';
        ctx.font = '800 48px -apple-system, sans-serif';
        ctx.fillText('Just Sleep', 514, 208);
        ctx.fillStyle = '#f1f5f9';
        ctx.fillText('Just Sleep', 512, 205);
        const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
      }

      function make2ndActTowerTex() {
        const c = document.createElement('canvas'); c.width = 512; c.height = 512;
        const ctx = c.getContext('2d');
        // Signature warm reddish-orange NTU 2nd Student Center ceramic tile wall (image_3cc6da.png)
        ctx.fillStyle = '#d36f4c'; ctx.fillRect(0, 0, 512, 512);
        for (let y = 0; y < 512; y += 8) {
          ctx.fillStyle = 'rgba(120,45,25,0.12)'; ctx.fillRect(0, y, 512, 1.5);
        }
        const rows = 8, cols = 8;
        const rh = 512 / rows, cw = 512 / cols;
        for (let r = 0; r < rows; r++) {
          for (let cl = 0; cl < cols; cl++) {
            const wx = cl * cw + 6, wy = r * rh + 12;
            const ww = cw - 12, wh = rh * 0.44;
            // Deep recessed shadowed lintel + mullioned ribbon windows
            ctx.fillStyle = '#332924'; ctx.fillRect(wx, wy, ww, wh);
            ctx.fillStyle = '#5f6f7d'; ctx.fillRect(wx + 3, wy + 7, ww - 6, wh - 9);
            ctx.fillStyle = '#cbd5e1';
            ctx.fillRect(wx + ww * 0.33, wy + 7, 2.5, wh - 9);
            ctx.fillRect(wx + ww * 0.66, wy + 7, 2.5, wh - 9);
            // Concrete sill band under each window
            ctx.fillStyle = '#c8bfb2'; ctx.fillRect(wx - 2, wy + wh, ww + 4, 4);
          }
        }
        const tex = new THREE.CanvasTexture(c);
        tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.RepeatWrapping;
        tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
      }

      function make2ndActPodiumFasciaTex() {
        const c = document.createElement('canvas'); c.width = 1024; c.height = 128;
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#f8fafc'; ctx.fillRect(0, 0, 1024, 128);
        ctx.fillStyle = '#9f1239'; ctx.fillRect(0, 0, 1024, 12); ctx.fillRect(0, 116, 1024, 12);
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillStyle = '#b91c1c'; ctx.font = '900 54px -apple-system, "PingFang TC", sans-serif';
        ctx.fillText('龐德羅莎   PONDEROSA   牛排・沙拉', 512, 66);
        const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
      }

      function make2ndActShopsTex() {
        const c = document.createElement('canvas'); c.width = 1024; c.height = 192;
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#292524'; ctx.fillRect(0, 0, 1024, 192);
        // 4 iconic 1F storefronts straight from image_3cc373.png & image_3cc6da.png:
        // (1) PONDEROSA red-white sign
        ctx.fillStyle = '#f8fafc'; ctx.fillRect(8, 12, 236, 58);
        ctx.fillStyle = '#b91c1c'; ctx.font = '900 32px serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('PONDEROSA', 126, 42);
        ctx.fillStyle = '#7f1d1d'; ctx.fillRect(8, 76, 236, 106);
        ctx.fillStyle = '#fde68a'; ctx.fillRect(24, 92, 204, 76);
        // (2) Bright green SUBWAY
        ctx.fillStyle = '#15803d'; ctx.fillRect(256, 12, 240, 58);
        ctx.fillStyle = '#facc15'; ctx.font = '900 38px sans-serif'; ctx.fillText('SUBWAY', 376, 42);
        ctx.fillStyle = '#fef3c7'; ctx.fillRect(268, 84, 216, 94);
        // (3) Mövenpick Café / 喜鍋物
        ctx.fillStyle = '#1e293b'; ctx.fillRect(508, 12, 250, 58);
        ctx.fillStyle = '#ffffff'; ctx.font = '800 28px sans-serif'; ctx.fillText('MÖVENPICK CAFÉ', 633, 42);
        ctx.fillStyle = '#fed7aa'; ctx.fillRect(520, 84, 226, 94);
        // (4) FamilyMart 全家
        ctx.fillStyle = '#ffffff'; ctx.fillRect(770, 12, 244, 58);
        ctx.fillStyle = '#0284c7'; ctx.fillRect(770, 12, 244, 12);
        ctx.fillStyle = '#16a34a'; ctx.fillRect(770, 58, 244, 12);
        ctx.fillStyle = '#0f172a'; ctx.font = '900 28px sans-serif'; ctx.fillText('全家 FamilyMart', 892, 41);
        ctx.fillStyle = '#e0f2fe'; ctx.fillRect(782, 84, 220, 94);
        const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
      }

      function makeArchWinFanTex() {
        const c = document.createElement('canvas'); c.width = 160; c.height = 160;
        const ctx = c.getContext('2d');
        ctx.clearRect(0, 0, 160, 160);
        ctx.beginPath(); ctx.arc(80, 84, 72, Math.PI, 0); ctx.lineTo(152, 156); ctx.lineTo(8, 156); ctx.closePath();
        ctx.fillStyle = '#dce8ef'; ctx.fill();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.arc(80, 84, 72, Math.PI, 0); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(8, 84); ctx.lineTo(152, 84); ctx.stroke();
        for (let k = 1; k < 4; k++) {
          const a = Math.PI + (k / 4) * Math.PI;
          ctx.beginPath(); ctx.moveTo(80, 84); ctx.lineTo(80 + Math.cos(a) * 72, 84 + Math.sin(a) * 72); ctx.stroke();
        }
        const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
      }

      function makeRocFlagTex() {
        const c = document.createElement('canvas'); c.width = 128; c.height = 84;
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#dc2626'; ctx.fillRect(0, 0, 128, 84);
        ctx.fillStyle = '#1e3a8a'; ctx.fillRect(0, 0, 64, 42);
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(32, 21, 11, 0, Math.PI * 2); ctx.fill();
        const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
      }

      // -----------------------------------------------------------------------
      // 12. 🏨 台大捷絲旅 尊賢館 (Just Sleep NTU — 圓柱粉橘磚塔樓＋懸挑圓平頂＋2F全景弧形玻璃帶＋雙米白圓柱大門！image_3cc713.png)
      // -----------------------------------------------------------------------
      {
        const jsH = new THREE.Group();
        const creamColMat = new THREE.MeshLambertMaterial({ color: 0xefe9db });
        const pinkBrickMat = new THREE.MeshLambertMaterial({ color: 0xd1aaa0 });
        const jsPlinth = new THREE.Mesh(new THREE.BoxGeometry(36, 4.2, 36), stoneTrimMat); jsPlinth.position.y = -2.1;

        // Ground-floor recessed cylindrical dark-glass hotel lobby core
        const lobbyCore = new THREE.Mesh(new THREE.CylinderGeometry(10.8, 10.8, 5.2, 24), new THREE.MeshLambertMaterial({ color: 0x45342d }));
        lobbyCore.position.y = 2.6;
        const lobbyDoor = new THREE.Mesh(new THREE.BoxGeometry(0.6, 3.8, 8.6), darkGlassMat); lobbyDoor.position.set(-10.8, 1.9, 0);
        const lobbyGlow = new THREE.Mesh(new THREE.BoxGeometry(0.4, 3.2, 7.2), warmGlowMat); lobbyGlow.position.set(-10.5, 1.9, 0);

        // Two Signature Chunky Cream-White Entrance Columns with black stone base collars (facing Roosevelt Rd -X!)
        [-4.2, 4.2].forEach((cz) => {
          const col = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.78, 5.2, 16), creamColMat); col.position.set(-12.6, 2.6, cz);
          const bot = new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.84, 0.35, 16), darkTileMat); bot.position.set(-12.6, 0.18, cz);
          const top = new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.82, 0.25, 16), darkTileMat); top.position.set(-12.6, 5.1, cz);
          jsH.add(col, bot, top);
        });

        // Cantilevered Wider Cylindrical 2F-3F Brown-Brick Podium Drum + Curved Glass Ribbon + "捷絲旅臺大尊賢館" & "Just Sleep"!
        const podDrum = new THREE.Mesh(
          new THREE.CylinderGeometry(14.8, 14.8, 7.2, 32, 1, true),
          new THREE.MeshLambertMaterial({ map: makeJustSleepPodiumTex(), side: THREE.DoubleSide })
        );
        // Rotate so texture center (u=0.5, originally -Z) faces -X (Roosevelt Rd!)
        podDrum.rotation.y = Math.PI / 2;
        podDrum.position.y = 8.8;
        const podBottom = new THREE.Mesh(new THREE.CylinderGeometry(14.8, 14.8, 0.35, 32), creamColMat); podBottom.position.y = 5.25;
        const podTop    = new THREE.Mesh(new THREE.CylinderGeometry(14.9, 14.9, 0.45, 32), pinkBrickMat); podTop.position.y = 12.4;

        // Upper 5-Story Cylindrical Pinkish-Tan Guestroom Tower
        const upperTower = new THREE.Mesh(
          new THREE.CylinderGeometry(11.6, 11.6, 19.5, 32),
          new THREE.MeshLambertMaterial({ map: makeJustSleepTowerTex() })
        );
        upperTower.position.y = 22.0;

        // Top Recessed Rooftop Loggia Colonnade + Sweeping Overhanging Circular Flat Roof Disc! (image_3cc713.png)
        const topRecess = new THREE.Mesh(new THREE.CylinderGeometry(10.0, 10.0, 2.6, 28), darkGlassMat); topRecess.position.y = 33.0;
        for (let k = 0; k < 10; k++) {
          const a = (k / 10) * Math.PI * 2;
          const pCol = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.44, 2.8, 10), stoneTrimMat);
          pCol.position.set(Math.cos(a) * 11.4, 33.0, Math.sin(a) * 11.4);
          jsH.add(pCol);
        }
        const roofDisc = new THREE.Mesh(new THREE.CylinderGeometry(13.6, 13.4, 0.85, 32), stoneTrimMat); roofDisc.position.y = 34.7;
        const roofRim  = new THREE.Mesh(new THREE.CylinderGeometry(13.8, 13.8, 0.28, 32), darkConcMat);  roofRim.position.y = 35.15;

        // Classic black lamppost + lush flanking trees at hotel forecourt
        const lampP = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 4.2, 6), darkTileMat); lampP.position.set(-15.8, 2.1, -6.2);
        const lampH = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.58, 0.42), warmGlowMat); lampH.position.set(-15.8, 4.4, -6.2);
        jsH.add(jsPlinth, lobbyCore, lobbyDoor, lobbyGlow, podDrum, podBottom, podTop, upperTower, topRecess, roofDisc, roofRim, lampP, lampH);
        addCampusTree(jsH, -14.8, 0, -11.5, 1.15);
        addCampusTree(jsH, -14.8, 0,  11.5, 1.15);

        jsH.position.set(-500.0, -0.70, 514.0);
        jsH.rotation.y = 0.62;
        grp.add(jsH);
      }

      // -----------------------------------------------------------------------
      // 13. 🏢 台大第二學生活動中心 (二活 2.0 — 10F橘紅磚主樓＋9道灰白直肋＋西北弧形圓角梯塔＋6連半圓白拱窗商街＋龐德羅莎/SUBWAY/全家＋雙石柱大拱門主入口！)
      // -----------------------------------------------------------------------
      {
        const e2 = new THREE.Group();
        const e2BrickMat = new THREE.MeshLambertMaterial({ map: makeBrickTex('#c75e3c', '#8c3b22') });
        const e2TowerMat = new THREE.MeshLambertMaterial({ map: make2ndActTowerTex() });
        const e2Plinth = new THREE.Mesh(new THREE.BoxGeometry(42, 4.4, 66), stoneTrimMat); e2Plinth.position.y = -2.2;
        e2.add(e2Plinth);

        // Main 10-Story Terracotta-Orange Rectangular Tower (image_3cc6da.png & image_3cc373.png)
        const towerW = 24, towerH = 34.5, towerL = 52;
        const mainTower = new THREE.Mesh(new THREE.BoxGeometry(towerW, towerH, towerL), e2TowerMat);
        mainTower.position.set(6, towerH * 0.5 + 8.5, 0);
        e2.add(mainTower);

        // 9 Iconic Vertical Gray-Beige Structural Pilaster Ribs dividing the front Roosevelt facade into 8 bays + Arched Parapet Crests!
        for (let i = 0; i <= 8; i++) {
          const rz = -25.6 + i * 6.4;
          const rib = new THREE.Mesh(new THREE.BoxGeometry(0.85, towerH + 1.2, 0.72), stoneTrimMat);
          rib.position.set(-6.1, towerH * 0.5 + 8.6, rz);
          e2.add(rib);
          // Decorative curved terracotta crest at roof top of central bays (image_3cc6da.png)
          if (i < 8 && (i === 1 || i === 2 || i === 5 || i === 6)) {
            const crest = new THREE.Mesh(new THREE.CylinderGeometry(3.1, 3.1, 0.75, 12, 1, false, 0, Math.PI), e2BrickMat);
            crest.rotation.z = Math.PI / 2; crest.position.set(-5.8, towerH + 8.6, rz + 3.2);
            e2.add(crest);
          }
        }
        // Signature North-Left Curved Rounded Staircase Tower (seen on left of image_3cc373.png!)
        const roundCorner = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 5.6, towerH + 1.0, 18), e2BrickMat);
        roundCorner.position.set(1.5, towerH * 0.5 + 8.5, -26.5);
        for (let cy = 12; cy <= 40; cy += 4.2) {
          const band = new THREE.Mesh(new THREE.CylinderGeometry(5.78, 5.78, 0.48, 18), stoneTrimMat);
          band.position.set(1.5, cy, -26.5);
          e2.add(band);
        }
        e2.add(roundCorner);

        // 2-Story Commercial Podium projecting toward Roosevelt Rd (-X)
        const podMain = new THREE.Mesh(new THREE.BoxGeometry(36, 9.6, 58), e2BrickMat); podMain.position.set(0, 4.8, 0);
        // 3 granite sidewalk steps spanning the full podium front
        for (let st = 0; st < 3; st++) {
          const sM = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.25, 60), concMat);
          sM.position.set(-18.6 - st * 0.9, 0.65 - st * 0.22, 0);
          e2.add(sM);
        }
        e2.add(podMain);

        // (a) Left/North Commercial Zone (z = -28 .. +4): PONDEROSA Fascia + 5 Semicircular Arched 2F Windows + 1F Shops!
        const pondSign = new THREE.Mesh(
          new THREE.PlaneGeometry(31.5, 2.3),
          new THREE.MeshBasicMaterial({ map: make2ndActPodiumFasciaTex(), side: THREE.DoubleSide })
        );
        pondSign.rotation.y = -Math.PI / 2; pondSign.position.set(-18.18, 9.6, -12.0);
        const shopFace = new THREE.Mesh(
          new THREE.PlaneGeometry(31.5, 4.2),
          new THREE.MeshBasicMaterial({ map: make2ndActShopsTex(), side: THREE.DoubleSide })
        );
        shopFace.rotation.y = -Math.PI / 2; shopFace.position.set(-18.18, 2.3, -12.0);
        e2.add(pondSign, shopFace);

        // 5 Classic Semicircular Arched 2F Windows with white fan-mullions above the shops (image_3cc6da.png & image_3cc373.png!)
        const archFanMat = new THREE.MeshBasicMaterial({ map: makeArchWinFanTex(), alphaTest: 0.2, side: THREE.DoubleSide });
        for (let i = 0; i < 5; i++) {
          const az = -24.2 + i * 6.0;
          const aw = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 3.8), archFanMat);
          aw.rotation.y = -Math.PI / 2; aw.position.set(-18.16, 6.4, az);
          e2.add(aw);
        }

        // (b) Right/South Grand Recessed Main Entrance Portal (z = +5 .. +28): Twin Chunky Stone Columns + Wide Glass Arch + Gold NTU Title!
        const entRecess = new THREE.Mesh(new THREE.BoxGeometry(5.5, 9.2, 20), e2BrickMat); entRecess.position.set(-15.8, 4.6, 15.5);
        const entVoid   = new THREE.Mesh(new THREE.BoxGeometry(2.6, 4.6, 12.5), new THREE.MeshLambertMaterial({ color: 0x161412 })); entVoid.position.set(-17.4, 2.3, 15.5);
        // Massive wide semicircular arched dark-glass transom above main entrance
        const bigEntArch = new THREE.Mesh(new THREE.CircleGeometry(5.2, 20, 0, Math.PI), darkGlassMat);
        bigEntArch.rotation.y = -Math.PI / 2; bigEntArch.scale.set(1.25, 0.52, 1); bigEntArch.position.set(-18.22, 5.4, 15.5);
        // Two monumental gray-stone round columns framing the portal
        [9.2, 21.8].forEach((cz) => {
          const col = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.02, 8.2, 14), concMat); col.position.set(-18.3, 4.1, cz);
          const bse = new THREE.Mesh(new THREE.BoxGeometry(2.3, 1.2, 2.3), stoneTrimMat); bse.position.set(-18.3, 0.6, cz);
          e2.add(col, bse);
        });
        const e2TitleSign = makeSignBoard(18.5, 2.2, '國立臺灣大學第二學生活動中心', 'NTU 2ND STUDENT CENTER', '#a04528', '#fde047');
        e2TitleSign.rotation.y = Math.PI / 2; e2TitleSign.position.set(-18.55, 8.8, 15.5);
        e2.add(entRecess, entVoid, bigEntArch, e2TitleSign);

        // Signature row of parked campus bicycles & sidewalk shade trees in front of 二活!
        for (let bz = -24; bz <= 24; bz += 3.6) {
          const bike = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.95, 0.22), darkConcMat);
          bike.position.set(-20.4, 0.48, bz);
          e2.add(bike);
        }
        addCampusTree(e2, -20.5, 0, 22.5, 1.15);
        addCampusTree(e2, -20.5, 0, -27.5, 1.20);

        e2.position.set(-464.0, -0.64, 566.0);
        e2.rotation.y = 0.56;
        grp.add(e2);
      }

      // -----------------------------------------------------------------------
      // 14. 🏙️ 羅斯福路西側・二活＆捷絲旅對岸公館街屋群 (SONY / 24H藍招 / 青綠老店 / 多彩騎樓＋飄揚國旗路燈！image_3cc65c.png)
      // -----------------------------------------------------------------------
      {
        const ws = new THREE.Group();
        const wsPlinth = new THREE.Mesh(new THREE.BoxGeometry(32, 4.2, 70), concMat); wsPlinth.position.y = -2.1;
        ws.add(wsPlinth);

        // 4 distinct Taipei 3F-4F Gongguan shophouse blocks lined seamlessly along Roosevelt Rd West (+X faces road!)
        const blocks = [
          // [zCenter, lenZ, h, wallHex, trimHex, signTitle, signSub, signBg, signBorder]
          [-24, 16, 13.5, '#6e655e', '#94a3b8', '公館餐飲街', 'GONGGUAN', '#1e3a5f', '#38bdf8'],
          [ -8, 15, 16.0, '#7c746c', '#cbd5e1', 'S O N Y', '影音・數位', '#64748b', '#ffffff'],
          [  8, 15, 14.5, '#59504a', '#a19588', '24H 商場', '鵝肉・美食', '#0284c7', '#fde047'],
          [ 24, 16, 12.8, '#2d8a7e', '#e2e8f0', '老字號茶飲', '公館老店', '#0f766e', '#fef08a'],
        ];
        blocks.forEach(([zc, lzB, hB, wCol, tCol, st, ss, sBg, sBd], idx) => {
          const bMesh = new THREE.Mesh(
            new THREE.BoxGeometry(22, hB, lzB - 0.5),
            new THREE.MeshLambertMaterial({ map: makeDetailedFacadeTex(wCol, '#1f2937', tCol, 4, 4, 'taipei') })
          );
          bMesh.position.set(-2, hB * 0.5, zc);
          // Rooftop parapet & corrugated Taipei metal roof shed (鐵皮加蓋!)
          const para = new THREE.Mesh(new THREE.BoxGeometry(22.6, 0.8, lzB - 0.2), darkConcMat); para.position.set(-2, hB + 0.4, zc);
          const shed = new THREE.Mesh(new THREE.BoxGeometry(16, 2.4, lzB - 2.5), new THREE.MeshLambertMaterial({ color: idx % 2 === 0 ? 0x3b6e5c : 0x64748b }));
          shed.position.set(-3, hB + 1.6, zc);
          // 1F Recessed Glowing Pedestrian Arcade + Awning + Bold Street Signboard facing Roosevelt Rd (+X)!
          const awning = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.35, lzB - 0.6), new THREE.MeshLambertMaterial({ color: idx === 3 ? 0x10b981 : 0x334155 }));
          awning.position.set(10.2, 3.8, zc); awning.rotation.z = -0.18;
          const shopGlow = new THREE.Mesh(new THREE.BoxGeometry(0.5, 3.2, lzB - 2.2), warmGlowMat); shopGlow.position.set(9.1, 1.7, zc);
          const sBoard = makeSignBoard(lzB - 2.2, 2.1, st, ss, sBg, sBd);
          sBoard.rotation.y = Math.PI / 2; sBoard.position.set(9.45, 5.2 + (idx % 2) * 1.4, zc);
          ws.add(bMesh, para, shed, awning, shopGlow, sBoard);
        });
        // Signature tall blue vertical "24H" protruding blade sign (seen right in center of image_3cc65c.png!)
        const blade24 = makeSignBoard(2.4, 7.5, '24H', '公館', '#0284c7', '#ffffff');
        blade24.position.set(11.4, 8.2, 1.5);
        ws.add(blade24);

        // Twin ROC Flags mounted on Roosevelt Rd streetlights (seen in image_3cc65c.png, 3cc373.png, 3cc319.png!)
        const flagMat = new THREE.MeshBasicMaterial({ map: makeRocFlagTex(), side: THREE.DoubleSide });
        [-22, 0, 22].forEach((fz) => {
          const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 9.2, 6), darkConcMat); pole.position.set(13.2, 4.6, fz);
          const fL = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.2), flagMat); fL.position.set(13.2, 6.2, fz - 1.0); fL.rotation.y = Math.PI / 2;
          const fR = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.2), flagMat); fR.position.set(13.2, 6.2, fz + 1.0); fR.rotation.y = Math.PI / 2;
          ws.add(pole, fL, fR);
        });

        ws.position.set(-568.0, -0.71, 558.0);
        ws.rotation.y = 0.60;
        grp.add(ws);
      }

      // -----------------------------------------------------------------------
      // 15. 🏙️ 羅斯福路尾端西側・台大寰宇堂 15F 奶油古典高樓＋左側深棕現代磚樓＋右側京旺開發老街屋！(image_3cc319.png)
      // -----------------------------------------------------------------------
      {
        const wt = new THREE.Group();
        const wtPlinth = new THREE.Mesh(new THREE.BoxGeometry(40, 4.4, 84), concMat); wtPlinth.position.y = -2.2;
        wt.add(wtPlinth);

        // (a) Centerpiece: 15-Story Classical Cream-Stone Residential Tower (台大寰宇堂 — image_3cc319.png!)
        const creamStoneMat = new THREE.MeshLambertMaterial({ map: makeDetailedFacadeTex('#d9d1c2', '#263442', '#ebe4d8', 5, 13, 'taipei') });
        const tallMain = new THREE.Mesh(new THREE.BoxGeometry(24, 48, 25), creamStoneMat); tallMain.position.set(-2, 24, 0);
        // Sculpted stepped classical stone corner pilasters & crowning cornice + rooftop green garden!
        [[-12.6], [12.6]].forEach(([pz]) => {
          const p = new THREE.Mesh(new THREE.BoxGeometry(25.2, 48.5, 2.2), stoneTrimMat); p.position.set(-2, 24.25, pz);
          wt.add(p);
        });
        const crown1 = new THREE.Mesh(new THREE.BoxGeometry(26.2, 1.6, 27.2), stoneTrimMat); crown1.position.set(-2, 48.6, 0);
        const crown2 = new THREE.Mesh(new THREE.BoxGeometry(19.0, 3.8, 19.0), creamWallMat); crown2.position.set(-2, 51.0, 0);
        // Recessed balcony ledges along the Roosevelt Rd face (+X)
        for (let by = 10; by <= 44; by += 6.5) {
          const bal = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.85, 18), darkTileMat);
          bal.position.set(10.4, by, 0);
          wt.add(bal);
        }
        // Dark-stone 2F grand classical residential base
        const tallBase = new THREE.Mesh(new THREE.BoxGeometry(25.5, 7.2, 26.2), new THREE.MeshLambertMaterial({ color: 0x5c554f }));
        tallBase.position.set(-1.5, 3.6, 0);
        wt.add(tallMain, crown1, crown2, tallBase);

        // (b) South-Left Neighbor (+Z, toward 公館路口): Sleek Modern 10-Story Dark-Brown Brick Building with Rooftop Terrace!
        const brownMod = new THREE.Mesh(
          new THREE.BoxGeometry(22, 31, 22),
          new THREE.MeshLambertMaterial({ map: makeDetailedFacadeTex('#6e483c', '#1c2633', '#9e897c', 4, 9, 'campus') })
        ); brownMod.position.set(-1, 15.5, 26);
        const brownRoofGreen = new THREE.Mesh(new THREE.BoxGeometry(20, 1.6, 20), pineMat); brownRoofGreen.position.set(-1, 31.8, 26);
        const brownPodium = new THREE.Mesh(new THREE.BoxGeometry(23.2, 4.5, 22.8), darkTileMat); brownPodium.position.set(-0.5, 2.25, 26);
        wt.add(brownMod, brownRoofGreen, brownPodium);

        // (c) North-Right Neighbor (-Z): Retro 4F Taipei Shophouses ("京旺開發" red-brick parapet + green tea shop awning!)
        const oldRow = new THREE.Mesh(
          new THREE.BoxGeometry(20, 15.2, 26),
          new THREE.MeshLambertMaterial({ map: makeDetailedFacadeTex('#857468', '#1f2937', '#aba096', 6, 4, 'taipei') })
        ); oldRow.position.set(1, 7.6, -27);
        const jwSign = makeSignBoard(5.2, 3.2, '京旺開發', '', '#7f1d1d', '#fde68a');
        jwSign.rotation.y = Math.PI / 2; jwSign.position.set(11.4, 13.8, -21);
        const teaAwning = new THREE.Mesh(new THREE.BoxGeometry(3.2, 3.2, 11.5), new THREE.MeshLambertMaterial({ color: 0x16a34a }));
        teaAwning.position.set(10.6, 2.2, -33.5);
        const teaGlow = new THREE.Mesh(new THREE.BoxGeometry(0.6, 2.8, 22), warmGlowMat); teaGlow.position.set(11.1, 1.5, -27);
        wt.add(oldRow, jwSign, teaAwning, teaGlow);
        addCampusTree(wt, 13.5, 0, -24, 1.15);
        addCampusTree(wt, 13.5, 0,  16, 1.10);

        wt.position.set(-524.0, -0.60, 642.0);
        wt.rotation.y = 0.48;
        grp.add(wt);
      }

      // =======================================================================
      // v7b (Pass 2) — 公館路口至基隆路 4 大實景精雕地標群
      //     16. 台大進修推廣學院 (NTU SPECS)      17. 台電綜合研究所 (TPRI)
      //     18. 台大基隆路側門 (管院144巷側門)     19. 國立臺灣科技大學正門 (NTUST Main Gate)
      // =======================================================================

      // Custom high-craft Canvas textures for v7b landmarks
      function makeSpecsBannerTex() {
        const c = document.createElement('canvas'); c.width = 1024; c.height = 192;
        const ctx = c.getContext('2d');
        // Signature dusty deep-purple / indigo NTU SPECS signboard (image_3cc25d.png)
        const g = ctx.createLinearGradient(0, 0, 1024, 0);
        g.addColorStop(0, '#5a5378'); g.addColorStop(0.5, '#68608a'); g.addColorStop(1, '#524b70');
        ctx.fillStyle = g; ctx.fillRect(0, 0, 1024, 192);
        ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 6; ctx.strokeRect(4, 4, 1016, 184);
        // Circular white NTU emblem on left
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.arc(148, 96, 46, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#ffffff'; ctx.font = '900 32px serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('臺大', 148, 98);
        // Crisp white Chinese & English title
        ctx.textAlign = 'left';
        ctx.font = '900 56px -apple-system, "PingFang TC", sans-serif';
        ctx.fillText('國立臺灣大學進修推廣學院', 222, 82);
        ctx.fillStyle = '#e2e8f0';
        ctx.font = '600 22px -apple-system, sans-serif';
        ctx.fillText('National Taiwan University School of Professional Education and Continuing Studies', 224, 140);
        const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
      }

      function makeSpecsSubBannerTex() {
        const c = document.createElement('canvas'); c.width = 1024; c.height = 110;
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#1f232b'; ctx.fillRect(0, 0, 1024, 110);
        ctx.fillStyle = '#38bdf8'; ctx.fillRect(18, 16, 150, 78);
        ctx.fillStyle = '#ffffff'; ctx.font = '900 34px -apple-system, "PingFang TC", sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('管理碩士班', 93, 55);
        ctx.fillStyle = '#f8fafc'; ctx.font = '900 42px -apple-system, "PingFang TC", sans-serif';
        ctx.fillText('生成式 AI 與職場協作・推廣教育課程', 530, 56);
        ctx.fillStyle = '#dc2626'; ctx.fillRect(880, 16, 126, 78);
        ctx.fillStyle = '#ffffff'; ctx.font = '900 30px sans-serif'; ctx.fillText('招生中', 943, 55);
        const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
      }

      function makeTpriCurveTex() {
        const c = document.createElement('canvas'); c.width = 512; c.height = 512;
        const ctx = c.getContext('2d');
        // Warm pinkish-tan concrete bands alternating with sleek horizontal blue-gray ribbon glass (image_3cbf90.png!)
        ctx.fillStyle = '#c8aca4'; ctx.fillRect(0, 0, 512, 512);
        const floors = 11;
        const fh = 512 / floors;
        for (let r = 0; r < floors; r++) {
          const y = r * fh + fh * 0.34;
          const wh = fh * 0.44;
          const g = ctx.createLinearGradient(0, y, 0, y + wh);
          g.addColorStop(0, '#2a425e'); g.addColorStop(0.55, '#466789'); g.addColorStop(1, '#1c2b3d');
          ctx.fillStyle = g; ctx.fillRect(0, y, 512, wh);
          // Subtle vertical aluminum mullions
          ctx.fillStyle = '#a89b96';
          for (let x = 0; x < 512; x += 28) ctx.fillRect(x, y, 2.5, wh);
          // Soft horizontal shadow line under spandrel
          ctx.fillStyle = 'rgba(40,25,25,0.22)'; ctx.fillRect(0, y, 512, 3);
        }
        const tex = new THREE.CanvasTexture(c);
        tex.wrapS = THREE.RepeatWrapping; tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
      }

      function makeTpriLogoTex() {
        const c = document.createElement('canvas'); c.width = 384; c.height = 256;
        const ctx = c.getContext('2d');
        ctx.clearRect(0, 0, 384, 256);
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        // Authentic dark-blue Taipower TPRI stacked lettering on the pinkish-tan tower flank (image_3cbf90.png)
        ctx.fillStyle = '#1e3a8a';
        ctx.font = '900 32px -apple-system, "PingFang TC", sans-serif';
        ctx.fillText('台灣電力公司', 192, 54);
        ctx.font = '900 48px -apple-system, "PingFang TC", sans-serif';
        ctx.fillText('綜合研究所', 192, 118);
        ctx.fillStyle = '#1d4ed8';
        ctx.font = 'italic 900 72px Arial, sans-serif';
        ctx.fillText('T P R I', 192, 198);
        const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
      }

      function makeNtustWallTex() {
        const c = document.createElement('canvas'); c.width = 1024; c.height = 256;
        const ctx = c.getContext('2d');
        // Textured light-gray granite stone blocks (image_3cbb54.png!)
        ctx.fillStyle = '#aeb3b8'; ctx.fillRect(0, 0, 1024, 256);
        for (let y = 0; y < 256; y += 32) {
          ctx.fillStyle = 'rgba(45,50,55,0.16)'; ctx.fillRect(0, y, 1024, 2);
          const off = (y % 64 === 0) ? 0 : 48;
          for (let x = off; x < 1024; x += 96) ctx.fillRect(x, y, 2, 32);
        }
        // Subtle granite speckle
        for (let i = 0; i < 400; i++) {
          ctx.fillStyle = (i % 2 === 0) ? 'rgba(255,255,255,0.12)' : 'rgba(30,35,40,0.10)';
          ctx.fillRect((i * 73) % 1024, (i * 41) % 256, 4, 3);
        }
        // Bold dark calligraphy "國立臺灣科技大學" & English subtitle!
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillStyle = '#181c22';
        ctx.font = '900 76px "Kaiti TC", "STKaiti", "PingFang TC", serif';
        ctx.fillText('國 立 臺 灣 科 技 大 學', 512, 102);
        ctx.font = '800 24px -apple-system, sans-serif';
        ctx.fillText('NATIONAL TAIWAN UNIVERSITY OF SCIENCE AND TECHNOLOGY', 512, 174);
        const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
      }

      // -----------------------------------------------------------------------
      // 16. 🎓 國立臺灣大學進修推廣學院 (NTU SPECS — 紫藍大招牌挑高門廊＋米白6層主樓＋北側紅磚舊翼＋整排白色方形花台＋南側平面停車場！image_3cc25d.png)
      // -----------------------------------------------------------------------
      {
        const sp = new THREE.Group();
        const spPlinth = new THREE.Mesh(new THREE.BoxGeometry(40, 4.4, 54), new THREE.MeshLambertMaterial({ color: 0x6b7280 }));
        spPlinth.position.y = -2.2;
        sp.add(spPlinth);

        // Main 6-story pale cream-white NTU SPECS academic building behind the portico
        const spTower = new THREE.Mesh(
          new THREE.BoxGeometry(22, 23.5, 28),
          new THREE.MeshLambertMaterial({ map: makeDetailedFacadeTex('#e4dfd6', '#2a3746', '#cbd5e1', 6, 6, 'campus') })
        ); spTower.position.set(7, 11.75, -2);
        const spPent = new THREE.Mesh(new THREE.BoxGeometry(12, 4.2, 16), creamWallMat); spPent.position.set(9, 25.5, -2);
        // Classic 3-story dark red-brick wing on the North/Left side (-Z, visible in image_3cc25d.png!)
        const spBrickWing = new THREE.Mesh(
          new THREE.BoxGeometry(18, 12.5, 16),
          new THREE.MeshLambertMaterial({ map: makeDetailedFacadeTex('#8c4332', '#202935', '#c8beb0', 4, 3, 'campus') })
        ); spBrickWing.position.set(2, 6.25, -20);
        sp.add(spTower, spPent, spBrickWing);

        // SIGNATURE Projecting Street-Front Entrance Portico + Large Deep-Purple NTU SPECS Signboard + Lower Dark Course Banner!
        const portSlab = new THREE.Mesh(new THREE.BoxGeometry(13.5, 1.4, 18.5), concMat); portSlab.position.set(-10.5, 6.4, -2);
        const portRoofTrim = new THREE.Mesh(new THREE.BoxGeometry(13.8, 0.45, 18.8), darkConcMat); portRoofTrim.position.set(-10.5, 7.25, -2);
        const specsBanner = new THREE.Mesh(
          new THREE.PlaneGeometry(18.2, 3.0),
          new THREE.MeshBasicMaterial({ map: makeSpecsBannerTex(), side: THREE.DoubleSide })
        );
        specsBanner.rotation.y = -Math.PI / 2; specsBanner.position.set(-17.45, 5.7, -2);
        const specsSubBanner = new THREE.Mesh(
          new THREE.PlaneGeometry(16.6, 1.45),
          new THREE.MeshBasicMaterial({ map: makeSpecsSubBannerTex(), side: THREE.DoubleSide })
        );
        specsSubBanner.rotation.y = -Math.PI / 2; specsSubBanner.position.set(-17.42, 3.45, -2);
        // 4 Square gray portico columns + recessed glass lobby entrance + red parking bollard
        [-10.2, -5.0, 1.0, 6.2].forEach((pz) => {
          const col = new THREE.Mesh(new THREE.BoxGeometry(0.85, 5.8, 0.85), concMat); col.position.set(-16.5, 2.9, pz);
          sp.add(col);
        });
        const spLobby = new THREE.Mesh(new THREE.BoxGeometry(1.2, 4.4, 13.5), darkGlassMat); spLobby.position.set(-11.5, 2.2, -2);
        const spGlow  = new THREE.Mesh(new THREE.BoxGeometry(0.6, 3.6, 10.5), warmGlowMat); spGlow.position.set(-11.0, 2.0, -2);
        const redBox  = new THREE.Mesh(new THREE.BoxGeometry(0.65, 1.9, 0.55), crimsonMat); redBox.position.set(-18.6, 0.95, -11.5);
        sp.add(portSlab, portRoofTrim, specsBanner, specsSubBanner, spLobby, spGlow, redBox);

        // Neat Row of 6 White Square Stone Street Planters with little green shrubs (image_3cc25d.png!)
        for (let pz = -13; pz <= 17; pz += 6.0) {
          const pl = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.65, 1.35), whiteMat); pl.position.set(-18.6, 0.32, pz);
          const sh = new THREE.Mesh(new THREE.DodecahedronGeometry(0.65, 1), pineMat); sh.scale.set(1, 0.72, 1); sh.position.set(-18.6, 0.85, pz);
          sp.add(pl, sh);
        }
        // Open Gongguan Surface Parking Lot on the South/Right side (+Z) with parked cars!
        const carCols = [0x1e293b, 0x334155, 0x94a3b8, 0x0f172a];
        [10.5, 14.5, 18.5, 22.5].forEach((cz, idx) => {
          const carB = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.15, 1.85), new THREE.MeshLambertMaterial({ color: carCols[idx] }));
          carB.position.set(-10.5, 0.65, cz);
          const carTop = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.65, 1.65), darkGlassMat);
          carTop.position.set(-10.3, 1.45, cz);
          sp.add(carB, carTop);
        });
        addCampusTree(sp, -13.5, 0, -16.5, 1.50);
        addCampusTree(sp, -13.5, 0, -23.5, 1.35);
        addCampusTree(sp,  -1.5, 0,  16.0, 1.30);

        sp.position.set(-414.0, -0.52, 672.0);
        sp.rotation.y = 0.45;
        grp.add(sp);
      }

      // -----------------------------------------------------------------------
      // 17. ⚡ 台灣電力公司綜合研究所 (TPRI — 12層粉褐圓弧玻璃帶主樓＋深藍「台灣電力公司 綜合研究所 TPRI」大字側塔＋北側4F副樓＋南側「一統徵信」商辦！image_3cbf90.png)
      // -----------------------------------------------------------------------
      {
        const tp = new THREE.Group();
        const tpriPinkMat  = new THREE.MeshLambertMaterial({ color: 0xcab0a8 });
        const tpriCurveMat = new THREE.MeshLambertMaterial({ map: makeTpriCurveTex(), side: THREE.DoubleSide });
        const tpPlinth = new THREE.Mesh(new THREE.BoxGeometry(42, 4.4, 62), concMat); tpPlinth.position.y = -2.2;
        tp.add(tpPlinth);

        // (a) SIGNATURE Sweeping Convex Curved 12-Story Ribbon-Glass Main Tower (弧形粉褐帶狀窗高樓 — facing Roosevelt Rd +X!)
        const curveCyl = new THREE.Mesh(
          new THREE.CylinderGeometry(18.5, 18.5, 42, 24, 1, false, Math.PI * 0.15, Math.PI * 0.72),
          tpriCurveMat
        );
        curveCyl.position.set(-4.5, 21.0, 2.0);
        // Solid curved rooftop cap + horizontal parapet cornice
        const curveCap = new THREE.Mesh(
          new THREE.CylinderGeometry(18.8, 18.8, 1.4, 24, 1, false, Math.PI * 0.15, Math.PI * 0.72),
          tpriPinkMat
        );
        curveCap.position.set(-4.5, 42.4, 2.0);
        // Solid pinkish-tan core behind the curved front
        const backCore = new THREE.Mesh(new THREE.BoxGeometry(20, 42, 30), tpriPinkMat);
        backCore.position.set(-9.5, 21.0, 0.5);
        tp.add(curveCyl, curveCap, backCore);

        // (b) Tall Solid Pinkish-Tan North-Flank Concrete Core Wall with Bold Dark-Blue "台灣電力公司 綜合研究所 TPRI"! (image_3cbf90.png)
        const logoWall = new THREE.Mesh(new THREE.BoxGeometry(15.5, 43.5, 11.5), tpriPinkMat);
        logoWall.position.set(2.8, 21.75, -10.8);
        const tpriLogo = new THREE.Mesh(
          new THREE.PlaneGeometry(11.0, 7.6),
          new THREE.MeshBasicMaterial({ map: makeTpriLogoTex(), alphaTest: 0.15, side: THREE.DoubleSide })
        );
        tpriLogo.rotation.y = Math.PI / 2; tpriLogo.position.set(10.72, 34.5, -10.8);
        // Also place TPRI logo facing slightly NE so oncoming cars down Roosevelt Rd read it effortlessly!
        const tpriLogoFront = new THREE.Mesh(
          new THREE.PlaneGeometry(10.2, 7.0),
          new THREE.MeshBasicMaterial({ map: makeTpriLogoTex(), alphaTest: 0.15, side: THREE.DoubleSide })
        );
        tpriLogoFront.rotation.y = Math.PI; tpriLogoFront.position.set(2.8, 34.5, -16.72);
        tp.add(logoWall, tpriLogo, tpriLogoFront);

        // (c) North-Right 4-Story Cream-Beige Concrete Annex Building (image_3cbf90.png right side!)
        const annex = new THREE.Mesh(
          new THREE.BoxGeometry(24, 14.5, 19),
          new THREE.MeshLambertMaterial({ map: makeDetailedFacadeTex('#cfc5b4', '#2b3644', '#a89f90', 6, 4, 'campus') })
        ); annex.position.set(0, 7.25, -24.5);
        const annexCap = new THREE.Mesh(new THREE.BoxGeometry(24.8, 0.85, 19.8), stoneTrimMat); annexCap.position.set(0, 14.8, -24.5);
        tp.add(annex, annexCap);

        // (d) South-Left Neighbor (+Z, right beside 公館路口 overpass): 7-Story Beige Commercial Block + Blue "一統徵信" Vertical Banner!
        const southCom = new THREE.Mesh(
          new THREE.BoxGeometry(19, 23.0, 16),
          new THREE.MeshLambertMaterial({ map: makeDetailedFacadeTex('#d4cfc7', '#263445', '#94a3b8', 5, 7, 'taipei') })
        ); southCom.position.set(3.5, 11.5, 24.0);
        const blueVertSign = makeSignBoard(14.5, 2.4, '一統徵信 0800-000-007', '', '#3b6ea5', '#ffffff');
        blueVertSign.rotation.y = Math.PI / 2; blueVertSign.position.set(13.2, 20.5, 24.0);
        tp.add(southCom, blueVertSign);

        // Lush row of mature Roosevelt Rd shade trees lining the front of TPRI
        for (let tz = -22; tz <= 16; tz += 9.5) {
          addCampusTree(tp, 14.8, 0, tz, 1.30);
        }

        tp.position.set(-482.0, -0.50, 726.0);
        tp.rotation.y = 0.44;
        grp.add(tp);
      }

      // -----------------------------------------------------------------------
      // 18. 🚩 台大基隆路側門 (基隆路四段144巷管院側門 — 紅磚門柱與國旗、左側管院教研館、中央斑馬線警衛亭車道、右側大王椰子樹排與白色斜頂校舍！image_3cbe96.png)
      // -----------------------------------------------------------------------
      {
        const sg = new THREE.Group();
        const sgPlinth = new THREE.Mesh(new THREE.BoxGeometry(44, 4.2, 56), new THREE.MeshLambertMaterial({ color: 0x525862 }));
        sgPlinth.position.y = -2.1;
        sg.add(sgPlinth);

        // Note: rotation.y = klYaw (+2.311) -> local -X faces Keelung Rd (SE), local +X goes NW INTO NTU campus!
        //       local -Z is SW (left when looking into campus), local +Z is NE (right when looking into campus)!

        // Central campus access lane (asphalt + white zebra crossing stripes + yellow-striped central security booth!)
        const laneAsph = new THREE.Mesh(new THREE.BoxGeometry(42, 0.14, 15.5), new THREE.MeshLambertMaterial({ color: 0x3b4048 }));
        laneAsph.position.set(0, 0.08, 0);
        sg.add(laneAsph);
        for (let zz = -6.0; zz <= 6.0; zz += 2.0) {
          const stripe = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.18, 0.95), whiteMat);
          stripe.position.set(-18.5, 0.10, zz);
          sg.add(stripe);
        }
        // Small central security booth & barrier island inside the side gate lane
        const booth = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.7, 2.2), concMat); booth.position.set(1.5, 1.35, 0);
        const boothRoof = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.35, 2.8), darkConcMat); boothRoof.position.set(1.5, 2.85, 0);
        const boothWin = new THREE.Mesh(new THREE.BoxGeometry(3.3, 1.1, 2.3), darkGlassMat); boothWin.position.set(1.5, 1.8, 0);
        sg.add(booth, boothRoof, boothWin);

        // Classic NTU Red-Brick Low Fence + Square Brick Gate Pillars + Waving Twin ROC Flags flanking the lane! (image_3cbe96.png)
        const flagMatSG = new THREE.MeshBasicMaterial({ map: makeRocFlagTex(), side: THREE.DoubleSide });
        [-1, 1].forEach((side) => {
          const pillarZ = side * 9.2;
          const pil = new THREE.Mesh(new THREE.BoxGeometry(1.3, 3.2, 1.3), brick13Mat); pil.position.set(-19.5, 1.6, pillarZ);
          const cap = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.3, 1.5), stoneTrimMat); cap.position.set(-19.5, 3.3, pillarZ);
          const wall = new THREE.Mesh(new THREE.BoxGeometry(0.85, 1.7, 17.5), brick13Mat); wall.position.set(-19.5, 0.85, side * 18.6);
          const hedge = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.4, 17.0), pineMat); hedge.position.set(-18.3, 1.2, side * 18.6);
          // Waving ROC Flag mounted right behind each brick fence!
          const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 4.6, 6), concMat); pole.position.set(-18.8, 2.3, side * 12.2);
          const flg  = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 1.4), flagMatSG); flg.position.set(-18.8, 3.9, side * 13.3);
          sg.add(pil, cap, wall, hedge, pole, flg);
        });
        const sideGateSign = makeSignBoard(10.5, 2.1, '國立臺灣大學 基隆路側門', 'NTU MANAGEMENT GATE', '#7c2d12', '#fde047');
        sideGateSign.rotation.y = Math.PI / 2; sideGateSign.position.set(-20.2, 4.4, -14.5);
        sg.add(sideGateSign);

        // Left/SW Side (-Z): 4-Story Beige-Gray Concrete NTU College of Management Bldg (管理學院教研館 — image_3cbe96.png left!)
        const mgmtBldg = new THREE.Mesh(
          new THREE.BoxGeometry(30, 16.5, 16),
          new THREE.MeshLambertMaterial({ map: makeDetailedFacadeTex('#b8b2a6', '#28323e', '#d6d0c4', 7, 4, 'campus') })
        ); mgmtBldg.position.set(1, 8.25, -18.5);
        const mgmtCorn = new THREE.Mesh(new THREE.BoxGeometry(30.8, 0.9, 16.8), darkConcMat); mgmtCorn.position.set(1, 16.8, -18.5);
        sg.add(mgmtBldg, mgmtCorn);

        // Right/NE Side (+Z): Iconic Pale-Gray 2-Story Pitched-Roof Campus Pavilions + Tall Row of Royal Palms! (image_3cbe96.png right!)
        for (let ix = -11; ix <= 15; ix += 13) {
          const hall = new THREE.Mesh(
            new THREE.BoxGeometry(11.5, 8.2, 13.5),
            new THREE.MeshLambertMaterial({ map: makeDetailedFacadeTex('#d4d2cc', '#2a343f', '#e5e7eb', 4, 2, 'campus') })
          ); hall.position.set(ix, 4.1, 19.5);
          const hRoof = new THREE.Mesh(new THREE.ConeGeometry(9.6, 2.6, 4), darkConcMat);
          hRoof.rotation.y = Math.PI / 4; hRoof.position.set(ix, 9.5, 19.5);
          sg.add(hall, hRoof);
        }
        // Row of 4 tall slender palm trees lining the right side of the lane into NTU
        const pTrunkM = new THREE.MeshLambertMaterial({ map: makePalmTrunkTex() });
        for (let px = -12; px <= 14; px += 8.5) {
          const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.36, 11.5, 7), pTrunkM); tr.position.set(px, 5.75, 10.2);
          const cr = new THREE.Mesh(new THREE.DodecahedronGeometry(2.6, 1), pineMat); cr.scale.set(1.2, 0.65, 1.2); cr.position.set(px, 11.8, 10.2);
          sg.add(tr, cr);
        }
        addCampusTree(sg, -12, 0, -9.8, 1.25);

        sg.position.set(-192.2, -0.05, 517.9);
        sg.rotation.y = klYaw;
        grp.add(sg);
      }

      // -----------------------------------------------------------------------
      // 19. 🏛️ 國立臺灣科技大學正門 (NTUST Main Gate — 左側水平混凝土警衛室大雨庇＋中央長幅灰花崗岩「國立臺灣科技大學」校名牆＋右側高聳米石柱配藍色校徽雕塑＋後方國際大樓白高樓與棕櫚樹！image_3cbb54.png)
      // -----------------------------------------------------------------------
      {
        const nt = new THREE.Group();
        const ntGraniteMat = new THREE.MeshLambertMaterial({ color: 0xadb2b8 });
        const ntPylonMat   = new THREE.MeshLambertMaterial({ color: 0xcfc4b0 });
        const ntWallMat    = new THREE.MeshBasicMaterial({ map: makeNtustWallTex(), side: THREE.DoubleSide });

        // Note: rotation.y = klYaw (+2.311) -> local +X faces Keelung Rd (NW), local -X goes SE INTO NTUST campus!
        //       local +Z is NE (LEFT when facing into NTUST from road -> Guardhouse canopy!)
        //       local -Z is SW (RIGHT when facing into NTUST from road -> Monument wall + Tall Cream Pylon + White Tower!)

        // Grounded campus entrance plaza & driveway
        const ntPlinth = new THREE.Mesh(new THREE.BoxGeometry(44, 4.4, 64), new THREE.MeshLambertMaterial({ color: 0x646a73 }));
        ntPlinth.position.y = -2.2;
        nt.add(ntPlinth);

        // Wide asphalt campus entrance driveway with white entrance lane arrows & zebra stripes!
        const drive = new THREE.Mesh(new THREE.BoxGeometry(36, 0.14, 22), new THREE.MeshLambertMaterial({ color: 0x3b4048 }));
        drive.position.set(2, 0.08, 11);
        nt.add(drive);
        for (let zz = 2; zz <= 20; zz += 2.6) {
          const zbar = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.18, 1.1), whiteMat);
          zbar.position.set(19.5, 0.10, zz);
          nt.add(zbar);
        }
        // Red & white campus vehicle barrier arm inside driveway
        const barBase = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.15, 0.6), new THREE.MeshLambertMaterial({ color: 0x1d4ed8 })); barBase.position.set(11.5, 0.58, 2.5);
        const barArm  = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 7.5), crimsonMat); barArm.position.set(11.5, 1.0, 6.2);
        nt.add(barBase, barArm);

        // (a) Left/NE Side (+Z = +23): SIGNATURE Cantilevered Concrete Guardhouse Canopy (台科大警衛室水平大雨庇! image_3cbb54.png left!)
        const ghBody   = new THREE.Mesh(new THREE.BoxGeometry(9.5, 3.8, 8.0), concMat); ghBody.position.set(13.5, 1.9, 24.5);
        const ghGlass  = new THREE.Mesh(new THREE.BoxGeometry(6.2, 2.0, 8.2), darkGlassMat); ghGlass.position.set(14.5, 2.1, 24.5);
        const ghCanopy = new THREE.Mesh(new THREE.BoxGeometry(13.5, 1.35, 15.5), ntGraniteMat); ghCanopy.position.set(14.0, 4.45, 22.0);
        const ghWall   = new THREE.Mesh(new THREE.BoxGeometry(1.2, 3.4, 8.5), ntGraniteMat); ghWall.position.set(18.5, 1.7, 27.5);
        nt.add(ghBody, ghGlass, ghCanopy, ghWall);

        // (b) Center-Right (z = -15 .. +2): ICONIC Long Horizontal Gray Granite "國立臺灣科技大學" Monument Wall! (image_3cbb54.png center!)
        const monWall = new THREE.Mesh(new THREE.BoxGeometry(1.65, 4.4, 17.5), ntGraniteMat);
        monWall.position.set(16.5, 2.2, -6.5);
        const monTextFace = new THREE.Mesh(new THREE.PlaneGeometry(17.2, 4.15), ntWallMat);
        monTextFace.rotation.y = Math.PI / 2;
        monTextFace.position.set(17.38, 2.25, -6.5);
        const monStep = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.45, 18.2), stoneTrimMat); monStep.position.set(16.5, 0.22, -6.5);
        nt.add(monWall, monTextFace, monStep);

        // (c) Right Edge (z = -16.8): SIGNATURE Tall Sculptural Cream-Stone Vertical Pylon + Iconic BLUE Circular NTUST Sculpture Emblem!
        const pylon = new THREE.Mesh(new THREE.BoxGeometry(2.6, 13.8, 3.2), ntPylonMat);
        pylon.position.set(16.2, 6.9, -16.8);
        const pylonRib = new THREE.Mesh(new THREE.BoxGeometry(3.0, 14.0, 0.9), stoneTrimMat);
        pylonRib.position.set(16.2, 7.0, -16.8);
        // Blue hexagonal/cylindrical NTUST sculpture mounted high on the pylon side (image_3cbb54.png!)
        const blueSculpt = new THREE.Mesh(
          new THREE.CylinderGeometry(1.35, 1.35, 1.4, 6),
          new THREE.MeshStandardMaterial({ color: 0x1d4ed8, metalness: 0.35, roughness: 0.3 })
        );
        blueSculpt.rotation.x = Math.PI / 2;
        blueSculpt.position.set(16.8, 9.6, -18.5);
        const blueDot = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 1.55, 12), new THREE.MeshLambertMaterial({ color: 0x0f172a }));
        blueDot.rotation.x = Math.PI / 2; blueDot.position.set(16.8, 9.6, -18.5);
        nt.add(pylon, pylonRib, blueSculpt, blueDot);

        // (d) Behind Right Pylon (z = -24, x = +3): Tall Sleek White-and-Glass 11-Story NTUST Academic Tower + Tall Palms + Dark-Blue EMBA Banner!
        const ntTower = new THREE.Mesh(
          new THREE.BoxGeometry(18, 36, 16),
          new THREE.MeshLambertMaterial({ map: makeDetailedFacadeTex('#ebeae6', '#1e3a5f', '#ffffff', 5, 11, 'glass') })
        ); ntTower.position.set(-2, 18, -22);
        const ntTowerCap = new THREE.Mesh(new THREE.BoxGeometry(19, 1.2, 17), whiteMat); ntTowerCap.position.set(-2, 36.4, -22);
        // Mid-rise beige-white campus academic building visible behind the main monument wall (image_3cbb54.png!)
        const ntMidHall = new THREE.Mesh(
          new THREE.BoxGeometry(16, 15.5, 22),
          new THREE.MeshLambertMaterial({ map: makeDetailedFacadeTex('#d8d2c6', '#283442', '#e5e7eb', 6, 4, 'campus') })
        ); ntMidHall.position.set(-12, 7.75, -2);
        const embaSign = makeSignBoard(8.2, 2.2, '台科大 EMBA', 'NTUST · 730-1052', '#1e3a8a', '#f97316');
        embaSign.rotation.y = Math.PI / 2; embaSign.position.set(14.5, 2.6, -22.5);
        nt.add(ntTower, ntTowerCap, ntMidHall, embaSign);

        // Row of 3 Very Tall Slender NTUST Front Palm Trees + lush green campus foliage!
        const pTrunkN = new THREE.MeshLambertMaterial({ map: makePalmTrunkTex() });
        [-18.8, -23.5, -28.0].forEach((pz, idx) => {
          const hP = 15.5 + idx * 1.4;
          const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.40, hP, 7), pTrunkN); tr.position.set(13.5, hP * 0.5, pz);
          const cr = new THREE.Mesh(new THREE.DodecahedronGeometry(2.8, 1), pineMat); cr.scale.set(1.25, 0.65, 1.25); cr.position.set(13.5, hP + 0.4, pz);
          nt.add(tr, cr);
        });
        addCampusTree(nt, 6.5, 0, -10.0, 1.35);
        addCampusTree(nt, 4.5, 0,  -2.5, 1.25);
        addCampusTree(nt, 6.0, 0,  26.0, 1.30);

        nt.position.set(-42.6, 0.08, 497.8);
        nt.rotation.y = klYaw;
        grp.add(nt);
      }

      // =======================================================================
      // v8a (Pass 1) — 基隆路三段前中段 3 大實景精雕地標群
      //     20. 台大癌醫中心醫院／台大動物醫院 (155巷)
      //     21. 基隆路三段 147～131 號老街屋群 (仁記食品・美輪社單車・鐵皮雨庇塗鴉鐵門)
      //     22. 台大男生第一宿舍 (男一舍 — 4F灰水泥粗獷主義宿舍＋長段圍牆＋機車排)
      // =======================================================================

      function makeGraffitiShutterTex(accentHex) {
        const c = document.createElement('canvas'); c.width = 256; c.height = 128;
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#383e46'; ctx.fillRect(0, 0, 256, 128);
        for (let y = 0; y < 128; y += 8) {
          ctx.fillStyle = 'rgba(0,0,0,0.28)'; ctx.fillRect(0, y, 256, 2);
        }
        // Stylized colorful Taipei street-art graffiti tag on closed metal rolling shutter (image_3c5274.png & 3c51fc.png)
        ctx.strokeStyle = accentHex; ctx.lineWidth = 7; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(28, 92); ctx.bezierCurveTo(60, 20, 110, 110, 148, 36); ctx.bezierCurveTo(182, 18, 205, 96, 232, 48); ctx.stroke();
        ctx.strokeStyle = '#f8fafc'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(36, 86); ctx.bezierCurveTo(68, 28, 116, 102, 152, 42); ctx.stroke();
        const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
      }

      function makeMenDorm1Tex() {
        const c = document.createElement('canvas'); c.width = 512; c.height = 256;
        const ctx = c.getContext('2d');
        // Classic weathered gray-concrete brutalist NTU Men's Dorm 1 (image_3c4ef6.png & 3c4e9a.png)
        ctx.fillStyle = '#8d9196'; ctx.fillRect(0, 0, 512, 256);
        for (let y = 0; y < 256; y += 12) {
          ctx.fillStyle = 'rgba(40,44,50,0.10)'; ctx.fillRect(0, y, 512, 2);
        }
        const rows = 4, cols = 8;
        const rh = 256 / rows, cw = 512 / cols;
        for (let r = 0; r < rows; r++) {
          ctx.fillStyle = '#6c7076'; ctx.fillRect(0, r * rh, 512, 5);
          for (let cl = 0; cl < cols; cl++) {
            const wx = cl * cw + 6, wy = r * rh + 12;
            const ww = cw - 12, wh = rh * 0.54;
            ctx.fillStyle = '#252a30'; ctx.fillRect(wx, wy, ww, wh);
            ctx.fillStyle = '#475569'; ctx.fillRect(wx + 3, wy + 5, ww - 6, wh - 8);
            ctx.fillStyle = '#9ca3af'; ctx.fillRect(wx + ww * 0.48, wy + 5, 2, wh - 8);
          }
        }
        const tex = new THREE.CanvasTexture(c);
        tex.wrapS = THREE.RepeatWrapping; tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
      }

      // -----------------------------------------------------------------------
      // 20. 🏥 台大癌醫中心醫院／台大動物醫院 (10F 粉紅磚雙翼弧角醫院大樓＋直向圓弧玻璃柱＋路口石碑與 155 巷綠牌！image_3c52d5.png)
      // -----------------------------------------------------------------------
      {
        const ch = new THREE.Group();
        const hospPinkMat = new THREE.MeshLambertMaterial({ map: makeDetailedFacadeTex('#d49a8e', '#26384a', '#e8cfc8', 6, 9, 'glass') });
        const hospSolidPink = new THREE.MeshLambertMaterial({ color: 0xd1988c });
        const chPlinth = new THREE.Mesh(new THREE.BoxGeometry(38, 4.4, 46), stoneTrimMat); chPlinth.position.y = -2.2;
        ch.add(chPlinth);

        // Main 10-Story Pinkish-Terracotta Hospital Wings (L-shape meeting at the signature curved glass corner!)
        const wingL = new THREE.Mesh(new THREE.BoxGeometry(20, 34, 24), hospPinkMat); wingL.position.set(-4, 17, -7);
        const wingR = new THREE.Mesh(new THREE.BoxGeometry(26, 31, 18), hospPinkMat); wingR.position.set(-1, 15.5, 12);
        // SIGNATURE Curved Cylindrical Corner Tower with Alternating Pink Stone & Blue Glass Ribbon Bands! (image_3c52d5.png)
        const cornerCyl = new THREE.Mesh(
          new THREE.CylinderGeometry(5.6, 5.6, 35.5, 20),
          new THREE.MeshLambertMaterial({ map: makeTpriCurveTex() })
        ); cornerCyl.position.set(6.5, 17.75, -14.5);
        const cornerCap = new THREE.Mesh(new THREE.CylinderGeometry(5.8, 5.8, 1.4, 20), hospSolidPink); cornerCap.position.set(6.5, 35.8, -14.5);
        const wingCapL  = new THREE.Mesh(new THREE.BoxGeometry(20.8, 1.4, 24.8), hospSolidPink); wingCapL.position.set(-4, 34.4, -7);
        const wingCapR  = new THREE.Mesh(new THREE.BoxGeometry(26.8, 1.4, 18.8), hospSolidPink); wingCapR.position.set(-1, 31.4, 12);

        // Ground-floor warm terracotta-brick NTU Veterinary Hospital entrance arcade & stone corner monument signs!
        const vetBase = new THREE.Mesh(new THREE.BoxGeometry(14, 6.2, 16), brick13Mat); vetBase.position.set(6.5, 3.1, 11.5);
        const cancerSign = makeSignBoard(8.8, 1.85, '台大癌醫中心醫院', 'NTU CANCER CENTER', '#5c554d', '#f8fafc');
        cancerSign.rotation.y = Math.PI / 2; cancerSign.position.set(16.2, 2.2, -3.5);
        const vetSign = makeSignBoard(2.2, 4.4, '動物醫院', 'NTU', '#e5e7eb', '#334155');
        vetSign.rotation.y = Math.PI / 2; vetSign.position.set(16.4, 2.4, 4.8);
        // Green street sign "基隆路三段 155巷" on corner pole
        const lanePole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.10, 5.8, 6), concMat); lanePole.position.set(17.0, 2.9, 9.5);
        const laneSign = makeSignBoard(1.4, 2.8, '155巷', '基隆路', '#15803d', '#ffffff');
        laneSign.rotation.y = Math.PI / 2; laneSign.position.set(17.2, 4.4, 9.5);
        ch.add(wingL, wingR, cornerCyl, cornerCap, wingCapL, wingCapR, vetBase, cancerSign, vetSign, lanePole, laneSign);
        addCampusTree(ch, 13.5, 0, -9.0, 1.35);
        addCampusTree(ch, 13.5, 0,  0.5, 1.30);

        ch.position.set(208.2, 0.35, 274.1);
        ch.rotation.y = klYaw;
        grp.add(ch);
      }

      // -----------------------------------------------------------------------
      // 21. 🏚️ 基隆路三段 147～131 號老街屋群 (2層斑駁水泥＆紅磚老透天、鐵窗、斜坡淺綠鐵皮雨庇、塗鴉鐵捲門、仁記食品＆美輪社單車直招、整排機車腳踏車！image_3c5274.png & 3c51fc.png)
      // -----------------------------------------------------------------------
      {
        const os = new THREE.Group();
        const osPlinth = new THREE.Mesh(new THREE.BoxGeometry(24, 4.2, 76), concMat); osPlinth.position.y = -2.1;
        os.add(osPlinth);

        const greenTinMat = new THREE.MeshLambertMaterial({ color: 0x8ea388 });
        const oldConcMat  = new THREE.MeshLambertMaterial({ map: makeDetailedFacadeTex('#7d776e', '#1f2429', '#615c54', 4, 2, 'taipei') });
        const oldBrickMat = new THREE.MeshLambertMaterial({ map: makeBrickTex('#8f4636', '#5e2a1f') });
        const whiteTileOld = new THREE.MeshLambertMaterial({ map: makeDetailedFacadeTex('#c8c4bc', '#262d35', '#9ca3af', 4, 2, 'taipei') });
        const grafMat1 = new THREE.MeshBasicMaterial({ map: makeGraffitiShutterTex('#dc2626') });
        const grafMat2 = new THREE.MeshBasicMaterial({ map: makeGraffitiShutterTex('#0ea5e9') });

        // 5 Low-rise 2-Story Weathered Keelung Rd Old Shophouse Units (front +X faces Keelung Rd!)
        const units = [
          [-28, 15, 6.8, oldConcMat,  grafMat1],
          [-13, 15, 6.6, oldConcMat,  grafMat2],
          [  2, 14, 7.2, oldBrickMat, grafMat1],
          [ 16, 14, 7.5, whiteTileOld, grafMat2],
          [ 30, 14, 6.8, oldConcMat,  grafMat1],
        ];
        units.forEach(([zc, lzU, hU, wMat, gMat], idx) => {
          const body = new THREE.Mesh(new THREE.BoxGeometry(16, hU, lzU - 0.3), wMat); body.position.set(-2, hU * 0.5, zc);
          // Corrugated green-gray slanted tin roof awning projecting over the sidewalk! (image_3c51fc.png)
          const awning = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.18, lzU - 0.2), greenTinMat);
          awning.position.set(7.6, 3.25, zc); awning.rotation.z = -0.22;
          // Closed metal rolling shutter with Taipei graffiti street art!
          const shut = new THREE.Mesh(new THREE.PlaneGeometry(lzU - 2.2, 2.8), gMat);
          shut.rotation.y = Math.PI / 2; shut.position.set(6.06, 1.45, zc);
          os.add(body, awning, shut);
        });

        // Iconic Protruding Vertical Taipei Blade Signs: "仁記食品" (red-on-white) & "美輪社單車" (dark-on-cream)!
        const renJiSign = makeSignBoard(1.6, 4.4, '仁記食品', '', '#f8fafc', '#dc2626');
        renJiSign.position.set(8.6, 5.0, -34.0);
        const bikeShopSign = makeSignBoard(1.8, 4.2, '美輪社單車', '平價單車', '#fef9c3', '#334155');
        bikeShopSign.position.set(8.8, 5.2, 26.5);
        os.add(renJiSign, bikeShopSign);

        // Parked scooters & bicycles lined up along the yellow-curbed sidewalk
        for (let sz = -32; sz <= 32; sz += 4.2) {
          const scoot = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.05, 0.65), idxCol(sz));
          scoot.position.set(8.6, 0.52, sz);
          os.add(scoot);
        }
        function idxCol(v) {
          const cols = [0x1e293b, 0x0284c7, 0x64748b, 0xb91c1c, 0x334155];
          return new THREE.MeshLambertMaterial({ color: cols[Math.abs(Math.round(v)) % cols.length] });
        }

        os.position.set(242.3, 0.40, 222.6);
        os.rotation.y = klYaw;
        grp.add(os);
      }

      // -----------------------------------------------------------------------
      // 22. 🏢 台大男生第一宿舍 (男一舍 — 4層灰水泥粗獷主義宿舍＋突出樓梯塔＋冷氣室外機＋長段灰磚綠網圍牆＋整排機車與大樹！image_3c4ef6.png & 3c4e9a.png)
      // -----------------------------------------------------------------------
      {
        const md = new THREE.Group();
        const dormWallMat = new THREE.MeshLambertMaterial({ map: makeMenDorm1Tex() });
        const dormConcMat = new THREE.MeshLambertMaterial({ color: 0x80858c });
        const mdPlinth = new THREE.Mesh(new THREE.BoxGeometry(36, 4.2, 74), stoneTrimMat); mdPlinth.position.y = -2.1;
        md.add(mdPlinth);

        // Main 4-Story Weathered Gray-Concrete Brutalist Dormitory Block
        const dMain = new THREE.Mesh(new THREE.BoxGeometry(20, 14.8, 62), dormWallMat); dMain.position.set(-4, 7.4, 0);
        // Protruding central & side raw-concrete exterior stairwells with open landings (image_3c4e9a.png!)
        [-14, 14].forEach((sz) => {
          const stBox = new THREE.Mesh(new THREE.BoxGeometry(5.2, 16.5, 6.8), dormConcMat); stBox.position.set(7.2, 8.25, sz);
          for (let sy = 3.5; sy <= 13.5; sy += 3.5) {
            const slot = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.9, 5.2), darkTileMat);
            slot.position.set(9.4, sy, sz);
            md.add(slot);
          }
          md.add(stBox);
        });
        // Scattered exterior AC compressor boxes on dorm facade
        for (let az = -26; az <= 26; az += 6.5) {
          for (let ay = 4.5; ay <= 12.5; ay += 3.8) {
            const ac = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.65, 0.95), concMat);
            ac.position.set(6.3, ay, az);
            md.add(ac);
          }
        }
        // Long Gray Stone/Brick Perimeter Wall + Green Chain-Link Mesh Fence + Metal Gate along Keelung Rd (+X)!
        const pWall = new THREE.Mesh(new THREE.BoxGeometry(0.65, 2.35, 70), new THREE.MeshLambertMaterial({ color: 0x6b6a65 }));
        pWall.position.set(13.8, 1.18, 0);
        const pMesh = new THREE.Mesh(new THREE.BoxGeometry(0.15, 1.65, 70), new THREE.MeshLambertMaterial({ color: 0x2d6a3e, transparent: true, opacity: 0.65 }));
        pMesh.position.set(13.8, 3.15, 0);
        const mGate = new THREE.Mesh(new THREE.BoxGeometry(0.85, 2.4, 5.2), concMat); mGate.position.set(13.8, 1.2, -18);
        // Row of parked student scooters neatly lined up outside the perimeter wall!
        for (let sz = -30; sz <= 30; sz += 2.8) {
          const sc = new THREE.Mesh(new THREE.BoxGeometry(1.55, 1.0, 0.62), darkConcMat);
          sc.position.set(15.6, 0.50, sz);
          md.add(sc);
        }
        const mdSign = makeSignBoard(14, 2.6, '國立臺灣大學 男生第一宿舍', 'NTU MEN\'S DORM 1', '#334155', '#e2e8f0');
        mdSign.rotation.y = Math.PI / 2; mdSign.position.set(6.4, 15.8, 0);
        md.add(dMain, pWall, pMesh, mGate, mdSign);
        addCampusTree(md, 11.2, 0, -24, 1.35);
        addCampusTree(md, 11.2, 0,  -4, 1.45);
        addCampusTree(md, 11.2, 0,  22, 1.40);

        md.position.set(313.4, 0.44, 169.9);
        md.rotation.y = klYaw;
        grp.add(md);
      }

      // =======================================================================
      // v8b (Pass 2) — 基隆路三段・長興街口至長興 BOT 太子學舍 2 大實景精雕建築群
      //     23. 長興 7-11・星巴克・MOS BURGER・ADAM 拱窗商店街 2.0 (含公車亭、電話亭、後方男八紅褐宿舍!)
      //     24. 台大長興 BOT 太子學舍 (13F 現代米灰水平窗帶雙棟宿舍高樓＋紅磚廣場＋綠籬!)
      // =======================================================================

      function makeStarbucksFasciaTex() {
        const c = document.createElement('canvas'); c.width = 512; c.height = 128;
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#181c20'; ctx.fillRect(0, 0, 512, 128);
        // Classic green Starbucks circular emblem on left
        ctx.fillStyle = '#00704a';
        ctx.beginPath(); ctx.arc(82, 64, 42, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(82, 64, 34, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#ffffff'; ctx.font = '900 44px -apple-system, sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('STARBUCKS', 310, 66);
        const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
      }

      function makeMosFasciaTex() {
        const c = document.createElement('canvas'); c.width = 512; c.height = 128;
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#991b1b'; ctx.fillRect(0, 0, 512, 128);
        ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.font = '900 48px -apple-system, sans-serif';
        ctx.fillText('MOS BURGER', 256, 66);
        const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
      }

      function makeAdamFasciaTex() {
        const c = document.createElement('canvas'); c.width = 512; c.height = 128;
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#14171c'; ctx.fillRect(0, 0, 512, 128);
        ctx.fillStyle = '#ef4444';
        ctx.beginPath(); ctx.arc(105, 64, 36, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.font = '900 40px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('a', 105, 64);
        ctx.font = '900 46px -apple-system, sans-serif';
        ctx.fillText('ADAM STORE', 318, 56);
        ctx.fillStyle = '#94a3b8'; ctx.font = '600 22px sans-serif';
        ctx.fillText('elements · 亞果元素', 318, 96);
        const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
      }

      function makeBotTowerTex() {
        const c = document.createElement('canvas'); c.width = 512; c.height = 512;
        const ctx = c.getContext('2d');
        // Signature Chang-Hsing BOT Prince Housing alternating cream concrete & dark-gray horizontal ribbon bands (image_3c4abb.png!)
        ctx.fillStyle = '#d6cfc2'; ctx.fillRect(0, 0, 512, 512);
        const floors = 12;
        const fh = 512 / floors;
        for (let r = 0; r < floors; r++) {
          const y = r * fh;
          // Recessed dark-gray spandrel & continuous horizontal dorm windows
          ctx.fillStyle = '#373e47'; ctx.fillRect(0, y + fh * 0.30, 512, fh * 0.56);
          // Glass panes with light mullions
          for (let x = 14; x < 500; x += 48) {
            ctx.fillStyle = '#1f2937'; ctx.fillRect(x, y + fh * 0.36, 36, fh * 0.42);
            ctx.fillStyle = '#64748b'; ctx.fillRect(x + 2, y + fh * 0.38, 16, fh * 0.36);
          }
          // Crisp cream concrete floor ledge
          ctx.fillStyle = '#e4dfd4'; ctx.fillRect(0, y, 512, fh * 0.24);
        }
        const tex = new THREE.CanvasTexture(c);
        tex.wrapS = THREE.RepeatWrapping; tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
      }

      // -----------------------------------------------------------------------
      // 23. 🏪 長興 7-11・星巴克・MOS BURGER・ADAM 拱窗商店街 2.0 (image_3c4e55.png, 3c4e1b.png, 3c4b11.png!)
      // -----------------------------------------------------------------------
      {
        const cx = new THREE.Group();
        const tanStoneMat = new THREE.MeshLambertMaterial({ map: makeBrickTex('#b89882', '#8f725e') });
        const brownDormMat = new THREE.MeshLambertMaterial({ map: makeDetailedFacadeTex('#916b58', '#222b36', '#b8a89a', 8, 6, 'campus') });
        const cxPlinth = new THREE.Mesh(new THREE.BoxGeometry(30, 4.4, 82), new THREE.MeshLambertMaterial({ color: 0x8c7b72 }));
        cxPlinth.position.y = -2.2;
        cx.add(cxPlinth);

        // (a) Background 7-Story Brown-Brick Dormitory Wing behind 7-11 & Starbucks (男八舍 — image_3c4e55.png & 3c4e1b.png!)
        const bgDorm = new THREE.Mesh(new THREE.BoxGeometry(18, 25.5, 42), brownDormMat);
        bgDorm.position.set(-14, 12.75, -14);
        const bgDormCap = new THREE.Mesh(new THREE.BoxGeometry(18.8, 1.0, 42.8), stoneTrimMat);
        bgDormCap.position.set(-14, 25.8, -14);
        cx.add(bgDorm, bgDormCap);

        // (b) SW Corner (z = -38 .. -18): 7-ELEVEN 長興門市 with Iconic Pitched Tile Gable Roof & Wraparound Stripes!
        const s7Body = new THREE.Mesh(new THREE.BoxGeometry(16, 5.2, 20), tanStoneMat); s7Body.position.set(2, 2.6, -28);
        const s7RoofL = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.28, 21.4), roofTileMat);
        s7RoofL.position.set(6.0, 6.2, -28); s7RoofL.rotation.z = -0.32;
        const s7RoofR = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.28, 21.4), roofTileMat);
        s7RoofR.position.set(-2.0, 6.2, -28); s7RoofR.rotation.z = 0.32;
        const s7Fascia = new THREE.Mesh(
          new THREE.BoxGeometry(16.8, 1.55, 20.6),
          new THREE.MeshBasicMaterial({ map: make711Tex() })
        ); s7Fascia.position.set(2.2, 4.45, -28);
        const s7Glow = new THREE.Mesh(new THREE.BoxGeometry(0.6, 3.2, 17.5), warmGlowMat); s7Glow.position.set(10.1, 1.7, -28);
        const s7Glass = new THREE.Mesh(new THREE.BoxGeometry(0.85, 3.3, 18.0), clearGlassMat); s7Glass.position.set(10.2, 1.7, -28);
        cx.add(s7Body, s7RoofL, s7RoofR, s7Fascia, s7Glow, s7Glass);

        // (c) Mid-SW (z = -18 .. -3): STARBUCKS 星巴克長興門市 (dark charcoal fascia + green Siren emblem + warm café glow!)
        const sbBody = new THREE.Mesh(new THREE.BoxGeometry(16, 6.2, 15), tanStoneMat); sbBody.position.set(2, 3.1, -10.5);
        const sbSign = new THREE.Mesh(
          new THREE.PlaneGeometry(14.4, 2.1),
          new THREE.MeshBasicMaterial({ map: makeStarbucksFasciaTex(), side: THREE.DoubleSide })
        ); sbSign.rotation.y = Math.PI / 2; sbSign.position.set(10.15, 4.4, -10.5);
        const sbGlow = new THREE.Mesh(new THREE.BoxGeometry(0.6, 3.1, 13.0), warmGlowMat); sbGlow.position.set(10.05, 1.65, -10.5);
        cx.add(sbBody, sbSign, sbGlow);

        // (d) NE Half (z = -3 .. +39): SIGNATURE 2-Story Terracotta-Tan Arched-Window Shopping Pavilion (ADAM / MOS BURGER / ADAM STORE! image_3c4b11.png & 3c4abb.png)
        const arcMain = new THREE.Mesh(new THREE.BoxGeometry(18, 10.6, 42), tanStoneMat); arcMain.position.set(1, 5.3, 18);
        const arcCorn = new THREE.Mesh(new THREE.BoxGeometry(19.0, 0.9, 43.0), stoneTrimMat); arcCorn.position.set(1, 10.9, 18);
        cx.add(arcMain, arcCorn);
        // 4 Dramatic Semicircular Arched 2F Display Windows + Red Vertical ADAM Hanging Banners on the Piers!
        const archWinMatCX = new THREE.MeshBasicMaterial({ map: makeArchWinFanTex(), alphaTest: 0.2, side: THREE.DoubleSide });
        for (let i = 0; i < 4; i++) {
          const az = 2.5 + i * 10.2;
          const aw = new THREE.Mesh(new THREE.PlaneGeometry(8.2, 4.4), archWinMatCX);
          aw.rotation.y = Math.PI / 2; aw.position.set(10.15, 7.6, az);
          const pier = new THREE.Mesh(new THREE.BoxGeometry(0.75, 10.6, 1.35), tanStoneMat);
          pier.position.set(10.25, 5.3, az - 5.1);
          // Red vertical ADAM STORE fabric banner hanging on pier (image_3c4b11.png & 3c4abb.png)
          const rBan = new THREE.Mesh(new THREE.BoxGeometry(0.18, 4.2, 0.72), crimsonMat);
          rBan.position.set(10.68, 6.2, az - 5.1);
          cx.add(aw, pier, rBan);
        }
        // Ground-floor storefronts along the arched pavilion: ADAM elements -> MOS BURGER -> ADAM STORE!
        const adamMatCX = new THREE.MeshBasicMaterial({ map: makeAdamFasciaTex(), side: THREE.DoubleSide });
        const mosMatCX  = new THREE.MeshBasicMaterial({ map: makeMosFasciaTex(), side: THREE.DoubleSide });
        const adamSign1 = new THREE.Mesh(new THREE.PlaneGeometry(11.0, 2.0), adamMatCX); adamSign1.rotation.y = Math.PI / 2; adamSign1.position.set(10.25, 4.1, 4.5);
        const mosSign1  = new THREE.Mesh(new THREE.PlaneGeometry(14.0, 2.0), mosMatCX);  mosSign1.rotation.y = Math.PI / 2;  mosSign1.position.set(10.25, 4.1, 18.0);
        const adamSign2 = new THREE.Mesh(new THREE.PlaneGeometry(11.5, 2.0), adamMatCX); adamSign2.rotation.y = Math.PI / 2; adamSign2.position.set(10.25, 4.1, 32.0);
        const arcAwning = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.25, 41.0), darkTileMat); arcAwning.position.set(11.1, 3.1, 18); arcAwning.rotation.z = -0.22;
        const arcGlow   = new THREE.Mesh(new THREE.BoxGeometry(0.5, 2.8, 38.0), warmGlowMat); arcGlow.position.set(10.05, 1.5, 18);
        cx.add(adamSign1, mosSign1, adamSign2, arcAwning, arcGlow);

        // (e) Authentic Sidewalk Street Furniture: Taipei Glass Bus Shelter + Retro Wooden Phone Booth + Student Bikes!
        const busRoof = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.18, 9.2), darkConcMat); busRoof.position.set(13.2, 2.85, -8.5);
        const busBack = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.4, 8.8), clearGlassMat); busBack.position.set(12.2, 1.4, -8.5);
        const busAd   = new THREE.Mesh(new THREE.BoxGeometry(0.35, 2.3, 1.3), new THREE.MeshBasicMaterial({ color: 0xb91c1c })); busAd.position.set(13.2, 1.4, -4.2);
        // Classic retro brown-wood public telephone booth outside MOS Burger (image_3c4b11.png!)
        const pBooth = new THREE.Mesh(new THREE.BoxGeometry(1.15, 2.35, 1.15), richWoodMat); pBooth.position.set(13.2, 1.18, 17.5);
        const pGlass = new THREE.Mesh(new THREE.BoxGeometry(1.22, 1.35, 0.85), clearGlassMat); pGlass.position.set(13.2, 1.4, 17.5);
        cx.add(busRoof, busBack, busAd, pBooth, pGlass);
        for (let bz = 2; bz <= 36; bz += 3.0) {
          const bk = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.88, 0.22), darkConcMat);
          bk.position.set(11.8, 0.44, bz);
          cx.add(bk);
        }
        addCampusTree(cx, 12.6, 0, -24, 1.35);
        addCampusTree(cx, 12.6, 0,  11, 1.40);
        addCampusTree(cx, 12.6, 0,  26, 1.35);

        cx.position.set(389.8, 0.37, 91.9);
        cx.rotation.y = klYaw;
        grp.add(cx);
      }

      // -----------------------------------------------------------------------
      // 24. 🏢 台大長興 BOT 太子學舍 (13F 現代米白＋深灰水平窗帶雙棟高樓＋退縮頂層＋一樓挑高門廳＋紅磚廣場與綠籬！image_3c4abb.png)
      // -----------------------------------------------------------------------
      {
        const bot = new THREE.Group();
        const botWallMat = new THREE.MeshLambertMaterial({ map: makeBotTowerTex() });
        const botBaseMat = new THREE.MeshLambertMaterial({ color: 0xa69d91 });
        // Wide brick-paved pedestrian plaza connecting seamlessly to ADAM/MOS courtyard
        const botPlinth = new THREE.Mesh(new THREE.BoxGeometry(40, 4.4, 74), new THREE.MeshLambertMaterial({ color: 0x8f7d74 }));
        botPlinth.position.y = -2.2;
        bot.add(botPlinth);

        // Front 13-Story Sleek Modern Dormitory Tower A (directly overlooking Keelung Rd!)
        const tA = new THREE.Mesh(new THREE.BoxGeometry(22, 43.5, 32), botWallMat); tA.position.set(-4, 21.75, -14);
        const tACap = new THREE.Mesh(new THREE.BoxGeometry(23.2, 1.3, 33.2), creamWallMat); tACap.position.set(-4, 43.8, -14);
        const tAPent = new THREE.Mesh(new THREE.BoxGeometry(14, 3.8, 18), darkConcMat); tAPent.position.set(-5, 46.2, -14);
        // Distinct 2-Story Recessed Entrance Podium with chunky gray pillars & glowing lobby glass (image_3c4abb.png left!)
        const podA = new THREE.Mesh(new THREE.BoxGeometry(25, 6.8, 34), botBaseMat); podA.position.set(-2.5, 3.4, -14);
        const lobGlass = new THREE.Mesh(new THREE.BoxGeometry(1.0, 4.4, 16), darkGlassMat); lobGlass.position.set(9.8, 2.2, -14);
        const lobGlow  = new THREE.Mesh(new THREE.BoxGeometry(0.6, 3.6, 13), warmGlowMat); lobGlow.position.set(9.4, 2.0, -14);
        [-22, -14, -6].forEach((pz) => {
          const pil = new THREE.Mesh(new THREE.BoxGeometry(1.1, 6.6, 1.1), stoneTrimMat);
          pil.position.set(10.6, 3.3, pz);
          bot.add(pil);
        });
        bot.add(tA, tACap, tAPent, podA, lobGlass, lobGlow);

        // Second 12-Story Dormitory Wing B (NE wing, creating the authentic multi-tower Prince Housing skyline!)
        const tB = new THREE.Mesh(new THREE.BoxGeometry(22, 39.5, 28), botWallMat); tB.position.set(-5, 19.75, 20);
        const tBCap = new THREE.Mesh(new THREE.BoxGeometry(23.2, 1.2, 29.2), creamWallMat); tBCap.position.set(-5, 39.8, 20);
        // Connecting 3-story student lounge bridge between Tower A and Tower B
        const bridgeAB = new THREE.Mesh(new THREE.BoxGeometry(16, 10.5, 8), botBaseMat); bridgeAB.position.set(-4, 5.25, 4);
        const botSign = makeSignBoard(14, 2.6, '太子學舍 長興舍區', 'NTU CHANG-HSING BOT', '#1e293b', '#fde047');
        botSign.rotation.y = Math.PI / 2; botSign.position.set(11.2, 7.6, -14);
        // Neat low dark-green boxwood hedges & tall slender trees framing the wide brick courtyard! (image_3c4abb.png)
        const hedge1 = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.1, 24), pineMat); hedge1.position.set(15.2, 0.55, -16);
        const hedge2 = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.1, 22), pineMat); hedge2.position.set(15.2, 0.55,  18);
        const infoBox = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.8, 1.1), new THREE.MeshLambertMaterial({ color: 0xb91c1c }));
        infoBox.position.set(14.5, 0.9, -2.5);
        bot.add(tB, tBCap, bridgeAB, botSign, hedge1, hedge2, infoBox);
        addCampusTree(bot, 14.2, 0, -28, 1.45);
        addCampusTree(bot, 14.2, 0,  -4, 1.50);
        addCampusTree(bot, 14.2, 0,  22, 1.40);

        bot.position.set(456.5, 0.38, 41.8);
        bot.rotation.y = klYaw;
        grp.add(bot);
      }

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
