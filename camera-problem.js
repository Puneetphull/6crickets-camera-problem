// Advanced Optimized Solution for Software Camera Coverage

function canSupportSoftwareCamera(Dmin, Dmax, Lmin, Lmax, cameras) {

  let points = new Set([Dmin, Dmax]);

  for (let cam of cameras) {
    points.add(cam.dMin);
    points.add(cam.dMax);
  }

  let boundaries = [...points].sort((a, b) => a - b);

  for (let i = 0; i < boundaries.length - 1; i++) {

    let segStart = boundaries[i];
    let segEnd = boundaries[i + 1];
    if (segEnd <= Dmin || segStart >= Dmax) continue;

    segStart = Math.max(segStart, Dmin);
    segEnd = Math.min(segEnd, Dmax);

    let intervals = [];
    for (let cam of cameras) {
      if (cam.dMin <= segStart && cam.dMax >= segEnd) {
        intervals.push([cam.lMin, cam.lMax]);
      }
    }

    if (intervals.length === 0) return false;
    intervals.sort((a, b) => a[0] - b[0]);

    let current = Lmin;

    for (let [start, end] of intervals) {

      if (start > current) {
        return false;
      }

      current = Math.max(current, end);

      if (current >= Lmax) break;
    }

    if (current < Lmax) return false;
  }

  return true;
}

const cameras = [
  { dMin: 1, dMax: 5, lMin: 10, lMax: 50 },
  { dMin: 4, dMax: 10, lMin: 40, lMax: 100 },
  { dMin: 8, dMax: 15, lMin: 20, lMax: 80 }
];


const softwareDistanceMin = 1;
const softwareDistanceMax = 10;
const softwareLightMin = 10;
const softwareLightMax = 100;


const result = canSupportSoftwareCamera(
  softwareDistanceMin,
  softwareDistanceMax,
  softwareLightMin,
  softwareLightMax,
  cameras
);


console.log(result);