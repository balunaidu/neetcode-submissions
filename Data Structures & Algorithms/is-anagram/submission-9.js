class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */

    findMatch (str){
        const alpha = new Array(26).fill(0);
        for(let i = 0; i<str.length;i++){
            alpha[str.charCodeAt(i) - 'a'.charCodeAt(0)]++
        }
        return alpha.join('*')
    }
    isAnagram(s, t) {
        return this.findMatch(s) === this.findMatch(t);
    }
}
