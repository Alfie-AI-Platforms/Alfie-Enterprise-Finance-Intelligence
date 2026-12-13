import { dataWorkspaceId as activeWorkspaceId } from "./workspace";
import * as enterprise from "./worlds/enterprise/onboarding-data";
import * as manufacturing from "./worlds/manufacturing/onboarding-data";
import * as mining from "./worlds/mining/onboarding-data";
import * as construction from "./worlds/construction/onboarding-data";
import * as municipal from "./worlds/municipal/onboarding-data";

const active = activeWorkspaceId === "manufacturing" ? manufacturing : activeWorkspaceId === "mining" ? mining : activeWorkspaceId === "construction" ? construction : activeWorkspaceId === "municipal" ? municipal : enterprise;

export const { onboardingGroups, onboardingTimeline, implementationTeam, onboardingSummary } = active;
export type { OnboardingItem, OnboardingGroup } from "./worlds/enterprise/onboarding-data";
