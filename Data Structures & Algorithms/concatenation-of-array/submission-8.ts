class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    getConcatenation(nums: number[]): number[] {
        const length = nums.length
        const result = new Array(2*length)
        
        for (let i = 0; i < length; i++) {
            result[i] = result[i+length] = nums[i]
        }
        return result
    }
}
