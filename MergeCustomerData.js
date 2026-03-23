function MergeCustomerData(customerData1, m, customerData2, n) {
  let i = m - 1; //last valid element customerData1
  let j = n - 1; //last element customerData2
  let k = m + n - 1; // last element in combined array

  while (j >= 0) {
    if (i >= 0 && customerData1[i] > customerData2[j]) {
      customerData1[k] = customerData1[i];
      i--;
    } else {
      customerData1[k] = customerData2[j];
      j--;
    }
    k--;
  }
  return customerData1;
}
//Time complexity is O(m+n) = O(n)
//Space complexity is O(1)
console.log(MergeCustomerData([101, 104, 107, 0, 0, 0], 3, [102, 105, 108], 3));
console.log(MergeCustomerData([103], 1, [], 0));
console.log(MergeCustomerData([], 0, [102, 104, 107], 3));
console.log(MergeCustomerData([2, 0], 1, [1], 1));
