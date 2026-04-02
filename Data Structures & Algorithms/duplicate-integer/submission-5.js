class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const matchObj = {};
        for(let i = 0; i<nums.length; i++){
            if(matchObj[nums[i]] > 0){
                return true
            }else {
                matchObj[nums[i]] = 1;
            }
        }
        return false
    }
}
