class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    getConcatenation(nums: number[]): number[] {
        const result = []
        const length = nums.length
        for (let i = 0; i < length; i++) {
            result[i] = nums[i]
            result[i+length] = nums[i]
        }
        return result
    }
}
