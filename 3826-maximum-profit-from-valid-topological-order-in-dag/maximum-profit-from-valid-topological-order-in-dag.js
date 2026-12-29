/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} score
 * @return {number}
 */
var maxProfit = function(n, edges, score) {
    if (edges.length === 0) {
        score.sort((a, b) => a - b);
        return score.reduce((total, s, i) => total + (i + 1) * s, 0);
    }

    const pre = new Array(n).fill(0);
    for (const [u, v] of edges) pre[v] |= 1 << u;

    const full = (1 << n) - 1;
    const dp = new Int32Array(1 << n).fill(-1);
    dp[0] = 0;

    for (let mask = 0; mask < full; mask++) {
        if (dp[mask] < 0) continue;

        let pos = 1;
        for (let m = mask; m; m &= m - 1) pos++;

        for (let rest = full ^ mask; rest; rest &= rest - 1) {
            const v = 31 - Math.clz32(rest & -rest);
            if ((mask & pre[v]) !== pre[v]) continue;

            const next = mask | (1 << v);
            dp[next] = Math.max(dp[next], dp[mask] + pos * score[v]);
        }
    }
    return dp[full];
};