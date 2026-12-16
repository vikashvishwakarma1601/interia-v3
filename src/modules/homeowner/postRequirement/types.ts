export type PostRequirementStep = 1 | 2 | 3 | 4;

export interface PostRequirementFormState {
  projectTypeId: string | null;
  location: string;
  budgetTierId: string | null;
  timelineId: string | null;
  /** Local file previews (object URLs — revoked when removed or on unmount). */
  inspirationItems: { id: string; previewUrl: string }[];
  projectTitle: string;
  projectDescription: string;
  investmentBandId: string | null;
  aestheticId: string | null;
  materialTags: string[];
}

export const INITIAL_POST_REQUIREMENT_STATE: PostRequirementFormState = {
  projectTypeId: null,
  location: "",
  budgetTierId: null,
  timelineId: null,
  inspirationItems: [],
  projectTitle: "",
  projectDescription: "",
  investmentBandId: null,
  aestheticId: null,
  materialTags: [],
};
