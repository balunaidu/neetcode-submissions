class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        const leftArr = []
        const rightArr = []
        const outputArr = []
        //left array creation
        for(let i=0;i<nums.length;i++){
          if(i===0){
            leftArr.push(1);
          }else{
            // last item * previous item in array
            leftArr.push((leftArr[i-1]*nums[i-1]))
          }
        }

        //right array creation
        for(let i=nums.length;i>0;i--){
          if(i===nums.length){
            rightArr.unshift(1);
          }else{
            //last right item * current i
            rightArr.unshift((rightArr[0]*nums[i]))
          }
        }
        // multiplying two arrays
        leftArr.forEach((res,i)=>{
            outputArr.push(res*rightArr[i])
        })
        return outputArr;
    }
}
