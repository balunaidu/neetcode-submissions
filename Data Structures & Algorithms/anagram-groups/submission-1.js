class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */

     findMatchStr(str){
        let alpha = new Array(26).fill(0);

        for(let i=0;i<str.length;i++) {
            alpha[str.charCodeAt(i) - 'a'.charCodeAt(0)]++
        }
        return alpha.join('#');
    }
    groupAnagrams(strs) {
        const maps = new Map();

        for(let i=0;i<strs.length;i++){
            const matchStr = this.findMatchStr(strs[i]);
            if(maps.has(matchStr)) {
             maps.get(matchStr).push(strs[i])
            } else {
                maps.set(matchStr, [strs[i]])
            }
        }

       return Array.from(maps.values());
    }
}                                                                                                                                  
