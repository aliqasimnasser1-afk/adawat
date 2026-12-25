/** a تقابل b، و c تقابل المجهول */
export const solve = (a, b, c, inverse = false) => (inverse ? (a * b) / c : (b * c) / a);
