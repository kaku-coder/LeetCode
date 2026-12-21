class Solution:
    def isPalindrome(self, x: int) -> bool:
        replace = x
        reverse = 0
        while replace>0:
            lastNumber = replace %10
            reverse = (reverse*10)+lastNumber
            replace = replace // 10
        if x == reverse:
            return True
        else:
            return False