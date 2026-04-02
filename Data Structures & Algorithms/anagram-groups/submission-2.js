class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    findAlphaMatch(str) {
        const alpha = new Array(26).fill(0);
        for(let i=0; i< str.length;i++) {
            alpha[str.charCodeAt(i) - 'a'.charCodeAt()]++
        }

        return alpha.join('*')
    }
    groupAnagrams(strs) {
        const map = new Map();

        for(let i=0; i< strs.length;i++){
            const matchString = this.findAlphaMatch(strs[i]);
            if(map.has(matchString)){
                map.get(matchString).push(strs[i]);
            }else {
                map.set(matchString, [strs[i]]); 
            }
        }
        return Array.from(map.values())
    }
}
