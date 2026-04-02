class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    countMap(nums){
        const map = {}
        for(let i =0; i <nums.length;i++){
            map[nums[i]] = (map[nums[i]] || 0) + 1
        }

        return map;
    }
 
    topKFrequent(nums, k) {
        const map = this.countMap(nums);
        const frequvancyArr = Array.from({length: nums.length+1}, ()=>[]); 
        for(let key in map){
            frequvancyArr[map[key]].push(key);
        }
        const result = [];
        for(let i = frequvancyArr.length -1; i > 0; i--) {
            for(let val of frequvancyArr[i]) {
                result.push(val);
                if(result.length === k){
                    return result;
                }
            }
        }   
    }
}
