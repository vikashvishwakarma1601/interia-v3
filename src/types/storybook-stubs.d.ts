/** Stubs so `next build` typecheck passes without Storybook installed. */
declare module "@storybook/nextjs-vite" {
  export type Meta<T = unknown> = {
    title?: string;
    component?: T;
    decorators?: unknown[];
    parameters?: Record<string, unknown>;
    tags?: string[];
  };

  export type StoryObj<T = unknown> = {
    args?: Partial<T>;
    render?: (args: T) => React.ReactNode;
    play?: (context: { canvasElement: HTMLElement }) => Promise<void> | void;
    decorators?: unknown[];
    parameters?: Record<string, unknown>;
  };
}

declare module "storybook/test" {
  export function fn<T extends (...args: unknown[]) => unknown>(
    implementation?: T,
  ): T;
  export const expect: (value: unknown) => {
    toBeInTheDocument: () => void;
    toBeVisible: () => void;
  };
  export function within(element: HTMLElement): {
    getByRole: (role: string, options?: { name?: string }) => HTMLElement;
    getByText: (text: string | RegExp) => HTMLElement;
  };
}
