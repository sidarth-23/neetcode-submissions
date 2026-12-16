class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if (s.length !== t.length) {
            return false
        }

        const dump = new Map<string, number>

        for (const char of s) {
            dump.set(char, (dump.get(char) ?? 0) + 1)
        }

        for (const char of t) {
            const value = dump.get(char)

            if (value === undefined) {
                return false
            }

            if (value > 1) {
                dump.set(char, value - 1)
            } else {
                dump.delete(char)
            }
        }

        return dump.size === 0
    }
}
