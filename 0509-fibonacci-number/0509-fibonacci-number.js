/**
 * @param {number} n
 * @return {number}
 */
var fib = function(n) {
if(n<2){
    return n
}
let pre=0,cur=1,next;
for(let i = 2;i<=n;i++){
    next = pre+cur
    pre=cur
    cur=next
}
return next
};