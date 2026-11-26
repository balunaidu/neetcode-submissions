class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        const alphaArray = Array(26).fill(0);
        const len = s.length;
        if(s.length !== t.length){
            return false;
        }
        for(let i =0; i < len; i++){
            alphaArray[s[i].charCodeAt() - 'a'.charCodeAt()]++;
            alphaArray[t[i].charCodeAt() - 'a'.charCodeAt()]--;
        }

       const match = alphaArray.every(res=> res == 0);
       if(match){
        return true
       } else {
        return false;
       }

    }
}
