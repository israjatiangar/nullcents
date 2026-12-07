export const haptics = {
  lightTap: () => navigator.vibrate?.([10]),
  tap: () => navigator.vibrate?.([20]),
  heavyTap: () => navigator.vibrate?.([30]),
  success: () => navigator.vibrate?.([20, 60, 40]),
  error: () => navigator.vibrate?.([50, 50, 50, 50, 80]),
  select: () => navigator.vibrate?.([10, 50, 15]),
  unselect: () => navigator.vibrate?.([15, 50, 10]),
};
