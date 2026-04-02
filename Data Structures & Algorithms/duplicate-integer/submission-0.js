class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */

    hasDuplicate(nums) {
        if(nums.length<2){
            return false;
        }
        const dupObj = {};
        let hasDup = false;
       nums.forEach(res=> {
        if(!dupObj[res]){
            dupObj[res] = 1;
        }else{
            hasDup = true;
            return;
        }
       })
       return hasDup
    }
}
