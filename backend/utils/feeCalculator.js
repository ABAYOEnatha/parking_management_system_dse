export function calculateFee(entryTime, exitTime) {
  const entry = new Date(entryTime);
  const exit = new Date(exitTime);
  const diffMs = exit - entry;
  const diffHours = Math.ceil(diffMs / (1000 * 60 * 60)); // partial as full
  const totalHours = diffHours;
  let totalAmount = 1500; // first hour
  if (totalHours > 1) {
    totalAmount += (totalHours - 1) * 1000;
  }
  return { totalHours, totalAmount };
}