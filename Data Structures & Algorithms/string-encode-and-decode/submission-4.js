class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
     globalStrs = null;

    encode(strs) {
        let str = '';
        for(let s of strs){
            str = str + `${s.length}#${s}`;
        }
        return str;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        let startIndex = 0;
        const newArr = [];
        for(let i=0;i<str.length;i++){
             console.log(startIndex, i)
            if(str[i]==='#'){
             const num = parseInt(str.substring(startIndex,i),10);
             const st = str.slice(i+1, i+num+1)
             newArr.push(st)
             startIndex = i+num+1;
             i=startIndex-1;
             console.log(str,startIndex, i, num)
            }
        }
        return newArr;
    }
}
