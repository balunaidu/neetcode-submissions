class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const kFrequvantNumbersMaps = {};
        // finding count key pair
        for(let key of nums){
            if(!kFrequvantNumbersMaps[key]){
                kFrequvantNumbersMaps[key] = 1;
            } else{
                kFrequvantNumbersMaps[key] += 1;
            }
        }
        // returning if kFrequvantNumbersMaps length lesserthen or equval to k
        if(Object.keys(kFrequvantNumbersMaps).length<=k){
            return Object.keys(kFrequvantNumbersMaps)
        }else{
            // creating empty array of array using length +1 for bucket sort
            const countArr = new Array(nums.length+1).fill([]);
            // pushed each value of kFrequvantNumbersMaps as index and key push to that index
            for(let key of Object.keys(kFrequvantNumbersMaps)){
            console.log(key, kFrequvantNumbersMaps[+key]);
                countArr[kFrequvantNumbersMaps[+key]] = countArr[kFrequvantNumbersMaps[+key]].length>0 ? [...countArr[kFrequvantNumbersMaps[+key]],key]: [key]
            }
            let arr = [];
            console.log(countArr, kFrequvantNumbersMaps);
            for(let i = countArr.length-1; i>=0;i--){
                if(arr.length==k){
                    return arr;
                }
                if(countArr[i].length>0){
                    arr.push(...countArr[i]);
                }
            }

        }
    }
}
