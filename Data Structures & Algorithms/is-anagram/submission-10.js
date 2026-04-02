class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    findMap(str){
        const mapTable = new Array(24).fill(0);
        for(let x of str){
            mapTable[x.charCodeAt(0)- 'a'.charCodeAt(0)] +=1;
        }

        return mapTable.join()
    }

    isAnagram(s, t) {
        if(s.length !== t.length){
            return false;
        }
        return this.findMap(s) === this.findMap(t)
    }
}
