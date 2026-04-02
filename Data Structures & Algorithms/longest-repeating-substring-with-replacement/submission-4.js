class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */

    characterReplacement(s, k) {
        let longRepChar = -1;
        let i=0,j=0;
        let maxf = 0;
        const map = new Map();
        while(j<s.length){
            map.set(s[j], (map.get(s[j])||0)+1);
            maxf = Math.max(map.get(s[j]), maxf);
            let windowSize = (j-i) + 1;
            let maxReplacementChar = windowSize - maxf;
            while(maxReplacementChar>k){
             map.set(s[i], map.get(s[i])-1);
             i++;
             windowSize = (j-i) + 1;
             maxReplacementChar = windowSize - maxf;
             longRepChar = Math.max(longRepChar, windowSize);
            }
            
            if(maxReplacementChar <= k){
                longRepChar = Math.max(longRepChar, windowSize);
                j++;
            }
        }

        return longRepChar;
    }
}
