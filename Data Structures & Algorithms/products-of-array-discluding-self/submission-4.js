class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        const result = [];
        result[0] = 1;
        for(let i =1; i<nums.length;i++){
            result[i] = result[i-1] * nums[i-1];
        }
        let post = 1;
        for(let i = nums.length-1; i>=0;i--){
            result[i] = post * result[i]
            post = post * nums[i]
        }
        return result;
    }
}
