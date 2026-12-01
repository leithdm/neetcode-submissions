class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let sorted = nums.sort(); 
        for (let i=0; i<sorted.length; i++) {
            if (nums[i] === nums[i+1]) {
                return true; 
            }
        }
        return false; 
    }
}
