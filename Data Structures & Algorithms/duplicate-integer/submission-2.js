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
       for(let res of nums){
        console.log(res)
        if(!dupObj[res]){

            dupObj[res] = 1;
        }else{
            return true;
        }
    }
       return false

    }
}
