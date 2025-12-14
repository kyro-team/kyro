/**
 * Navigation Types
 * TypeScript definitions for React Navigation routes and params
 */

import { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import { CompositeScreenProps } from "@react-navigation/native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

/**
 * Bottom Tab Navigator param list
 * Defines the screens available in the main tab navigation
 */
export type TabParamList = {
  Home: undefined;
  Talk: undefined;
  Plan: undefined;
  Learn: undefined;
  Profile: undefined; // <- must exist
};

/**
 * Screen props type helpers
 * Use these to type your screen components
 */
export type HomeScreenProps = BottomTabScreenProps<TabParamList, "Home">;
export type TalkScreenProps = BottomTabScreenProps<TabParamList, "Talk">;
export type PlanScreenProps = BottomTabScreenProps<TabParamList, "Plan">;
export type LearnScreenProps = BottomTabScreenProps<TabParamList, "Learn">;

/**
 * Declare global navigation types for type-safe navigation
 */
declare global {
  namespace ReactNavigation {
    interface RootParamList extends TabParamList {}
  }
}
