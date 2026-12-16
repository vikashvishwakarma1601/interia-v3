import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { RequirementJourneyStepper } from "@/modules/homeowner/postRequirement/components/requirement-journey-stepper/RequirementJourneyStepper";

const meta = {
  title: "Shared/RequirementJourneyStepper",
  component: RequirementJourneyStepper,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  args: {
    currentStep: 1,
  },
} satisfies Meta<typeof RequirementJourneyStepper>;

export default meta;
type Story = StoryObj<typeof meta>;

export const StepOne: Story = { args: { currentStep: 1 } };

export const StepTwo: Story = { args: { currentStep: 2 } };

export const StepThree: Story = { args: { currentStep: 3 } };

export const StepFour: Story = { args: { currentStep: 4 } };
