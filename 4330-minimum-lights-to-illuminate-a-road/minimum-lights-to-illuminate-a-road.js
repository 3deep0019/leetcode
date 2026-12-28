/**
 * @param {number[]} lights
 * @return {number}
 */
var minLights = function(lights) {
    const n = lights.length;
    const lit = new Int32Array(n + 1);
    lights.forEach((v, i) => {
        if (v > 0) {
            lit[Math.max(0, i - v)]++;
            lit[Math.min(n, i + v + 1)]--;
        }
    });

    for (let i = 1; i <= n; i++) {  // from the two ends to bulbs per cell
        lit[i] += lit[i - 1];
    }
    let ans = 0;
    for (let i = 0; i < n;) {
        if (lit[i] > 0) {
            i++;
        } else {  // dark: a new bulb at i + 1 lights i, i + 1, i + 2
            ans++;
            i += 3;
        }
    }
    return ans;
};