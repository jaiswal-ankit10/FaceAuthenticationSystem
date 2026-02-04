export const euclideanDistance = (a, b) => {
  if (!a || !b || a.length !== b.length) {
    throw new Error("Invalid face descriptors");
  }

  let sum = 0;
  for (let i = 0; i < a.length; i++) {
    sum += Math.pow(a[i] - b[i], 2);
  }
  return Math.sqrt(sum);
};
