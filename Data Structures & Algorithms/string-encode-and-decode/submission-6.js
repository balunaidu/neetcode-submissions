class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
     globalStrs = null;

    encode(strs) {
        let str = '';
        if(strs.length===1 && strs[0]==''){
            return '1#'
        }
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
        console.log(str)
        const outputStrArr = []
        let startIndex = 0;
     for(let i=1; i<=str.length-1;i++){
        if(str[i] === '#'){
            const strLen = parseInt(str.substring(startIndex, i),10);
            const newStr = str.substring(i+1,strLen+1+i);
            if(!newStr){
            outputStrArr.push('');
            }else{
            outputStrArr.push(newStr);
            }
            startIndex = i+strLen+1;
            i=startIndex-1;
        }
     }
     return outputStrArr;
    }
}
