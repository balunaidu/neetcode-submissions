class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length != t.length){
            return false
        }

        const firstMap = new Map();
        const secondMap = new Map();
        for(let i = 0; i < s.length; i++) {
            firstMap.set(s[i], (firstMap.get(s[i]) || 0) + 1);
            secondMap.set(t[i], (secondMap.get(t[i]) || 0) + 1);
        }

        for(let[key, value] of firstMap){
            if(firstMap.get(key) !== secondMap.get(key)){
                return false
            }
        }

        return true;
    }
}
