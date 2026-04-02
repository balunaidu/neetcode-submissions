class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        let l = 0,
        r=nums.length -1;
        while(l<=r) {
            const mid = Math.floor((l+r)/2);
            if(nums[mid] === target) return mid;
            if(nums[l] <= nums[mid]){
                // left is sorted
                if(target < nums[l] || target > nums[mid]){
                    l = mid + 1;
                } else {
                    r = mid
                }
            }else {
                // right is sorted

                if(target < nums[mid] || target > nums[r]){
                    r = mid -1;
                }else {
                    l = mid;
                }
            }

        }
        return -1;
    }
}
