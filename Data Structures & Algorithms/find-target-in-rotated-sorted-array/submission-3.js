class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        let left = 0;
        let right = nums.length -1;
        while(left<right){
            const mid = Math.floor((left+right)/2)
            if(mid === 0) {
                if(target === nums[mid]) {
                    return mid
                }else if(target === nums[right]){
                    return right;
                }
            }
         if(nums[left] <= nums[mid]) {
            if(target >= nums[left] && target <= nums[mid]){
                right = mid;
            } else {
                left = mid + 1;
            } 
         }else {
            if(target<=nums[right] && target >= nums[mid]){
                left = mid;
            }else {
                right = mid -1;
            }
         }
        }
        return nums[left] === target ? left : -1;
    }
}
