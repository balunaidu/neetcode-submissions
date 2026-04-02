class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        const output = [];
        output[0] = 1;
        for(let i=1;i<nums.length;i++){
            output[i] = output[i-1] * nums[i-1] 
        }
        console.log(output)
        let right =1;
        for(let i=nums.length-1;i>=0;i--){
            output[i] = output[i] * right; 
            right = nums[i] * right;
        }
        return output
    }
}
