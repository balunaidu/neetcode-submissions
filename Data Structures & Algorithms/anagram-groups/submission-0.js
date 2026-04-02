class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const frequancyMap = {};
        for(let s of strs){
        const frequancyCounter = new Array(26).fill(0); 
            for(let str of s){
           frequancyCounter[str.charCodeAt() - 'a'.charCodeAt()]++
            }
            const freQCounter = frequancyCounter.join('#');
            if(!frequancyMap[freQCounter]){
                frequancyMap[freQCounter] = [s];
            }else {
                frequancyMap[freQCounter].push(s)
            }
        }
        return Object.values(frequancyMap)
    }
}
