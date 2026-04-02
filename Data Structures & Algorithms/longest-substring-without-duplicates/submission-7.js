class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        const map = new Map()
        let finalMaxString = 0;
        let i = 0,  j = 0;
        while(j<s.length){
            if(map.has(s[j]) && map.get(s[j]) >= i){
                i = Number(map.get(s[j])) + 1;
            }
            finalMaxString = Math.max(finalMaxString , (j-i)+1);
                map.set(s[j], j);
                j++
        }
        return finalMaxString;
    }
}
