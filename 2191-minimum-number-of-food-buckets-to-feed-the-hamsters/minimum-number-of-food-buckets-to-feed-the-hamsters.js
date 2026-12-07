/**
 * @param {string} hamsters
 * @return {number}
 */
var minimumBuckets = function(hamsters) {
    if (`H${hamsters}H`.includes('HHH'))
        return -1;
    const count = pattern => hamsters.split(pattern).length - 1;
    return count('H') - count('H.H');
};