class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const map = new Map();
        const finalArr = [];
       const alphavalue = (str)=>{
        const alphaArr = new Array(26).fill(0);
        for(let i = 0; i < str.length; i++) {
            const charValue = str[i].charCodeAt() - 'a'.charCodeAt();
            alphaArr[charValue] += 1;
        }
        return alphaArr.join(',');
       }

       for(let i =0; i < strs.length; i++){
        const strValue = alphavalue(strs[i]);
        if(map.has(strValue)){
    map.get(strValue).push(strs[i])
        } else {
            map.set(strValue, [strs[i]])
        }
       }

       for( const value of map.values()){
        finalArr.push(value);
       }

       return finalArr;

    }
}
