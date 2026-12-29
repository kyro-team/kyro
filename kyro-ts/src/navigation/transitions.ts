import type { StackCardStyleInterpolator, StackNavigationOptions } from "@react-navigation/stack";

const timing = { animation: "timing", config: { duration: 320 } } as const;

export const DISSOLVE_TIMING: NonNullable<StackNavigationOptions["transitionSpec"]> = {
  open: timing,
  close: timing,
};

export const dissolve: StackCardStyleInterpolator = ({ current }) => ({
  cardStyle: { opacity: current.progress },
});
