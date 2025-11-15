/**
 * Format number as Indian Rupee currency
 * @param amount - Amount in rupees
 * @returns Formatted currency string (e.g., "₹2,500")
 */
export const formatINR = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

/**
 * Get INR symbol
 */
export const INR_SYMBOL = '₹'
