class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */

    characterReplacement(s, k) {
        let maxRepChar = 0;
        let maxWindowSize = 0;
        let i =0;
        const frequvancyMap = new Map();
        for(let j =0; j< s.length; j++) {
            frequvancyMap.set(s[j], (frequvancyMap.get(s[j])||0) + 1);
            maxRepChar = Math.max(maxRepChar, frequvancyMap.get(s[j]));
            let windowSize = (j-i) + 1;
            let possibleReplaceCharCount = windowSize - maxRepChar;
            
            if(possibleReplaceCharCount <= k){
                maxWindowSize = Math.max(maxWindowSize, windowSize);
            }
            if(possibleReplaceCharCount>k){
            frequvancyMap.set(s[i], (frequvancyMap.get(s[i])||0) -1);
            i++;
            }
        }
        return maxWindowSize;
    }
}
