class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const matchObj = {};
        for(let i = 0; i <nums.length;i++){
            const res = nums[i];
            if(matchObj[res]){
                return true
            } else {
                matchObj[res] = 1;
            }
        }

        return false;
}
}