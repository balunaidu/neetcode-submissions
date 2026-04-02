class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length !== t.length){
            return false;
        }else {
            const countT = {};
            const countS = {};

            for(let i = 0; i <s.length; i++){
                countT[t[i]] = (countT[t[i]] || 0) + 1;
                countS[s[i]] = (countS[s[i]] || 0) + 1;
            }

            for(let key in countT){
                if(countT[key] !== countS[key]){
                    return false;
                }
            }

            return true;
        }
    }
}
