/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @return {boolean}
     */
    hasCycle(head) {
        if(!head?.next?.next || !head){
                return false;
            }
        let fast = head?.next?.next;
        let slow = head.next;
         
        while(fast && slow && fast != slow ){
        if(fast.next === null){
            return false
        }else {
            fast = fast.next?.next;
            slow = slow.next;
            if(!fast){
                return false;
            }
        }
        }
        return true;
    }
}
