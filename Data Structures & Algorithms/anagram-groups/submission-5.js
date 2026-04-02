class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    findAlphaMap(str){
        const mapArr = new Array(26).fill(0);
        for(let x of str){
            mapArr[x.charCodeAt(0) - 'a'.charCodeAt(0)] +=1;
        }
        return mapArr.join('*')
    }
    groupAnagrams(strs) {
        const map = new Map();
        for(let x of strs){
            const alphaMap = this.findAlphaMap(x)
            if(map.has(alphaMap)){
                map.get(alphaMap).push(x);
            }else{
                map.set(alphaMap, [x]);
            }
        }
        return Array.from(map.values())
    }
}
