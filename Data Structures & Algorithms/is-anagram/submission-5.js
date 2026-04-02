class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        const frequvancyMap1 = new Array(26).fill(0);
        const frequvancyMap2 = new Array(26).fill(0);
        for(let str of s){
            frequvancyMap1[str.charCodeAt()-'a'.charCodeAt()]++
        }
        for(let str of t){
            frequvancyMap2[str.charCodeAt()-'a'.charCodeAt()]++
        }
        return frequvancyMap1.join('') === frequvancyMap2.join('') 
    }
}
