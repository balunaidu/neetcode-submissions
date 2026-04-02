class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
let maxProfit = 0;
let minimum_order_value = prices[0];
for(let i =1; i< prices.length; i++){
    if(minimum_order_value < prices[i]){
       maxProfit = Math.max(prices[i] - minimum_order_value, maxProfit)
    }else{
        minimum_order_value = prices[i];
    }
}
return maxProfit;
    }
}
