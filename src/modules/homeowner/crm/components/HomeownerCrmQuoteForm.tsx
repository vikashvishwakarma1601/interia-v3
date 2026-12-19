"use client";

import type { HomeownerCrmQuoteStatus } from "@/mocks/homeowner-crm";
import { HOMEOWNER_CRM_QUOTE_STAGE_OPTIONS } from "@/modules/homeowner/crm/constants";

import { Button, Input, Select, Textarea } from "@/components/ui";

interface HomeownerCrmQuoteFormProps {
  title: string;
  meta: string;
  desc: string;
  status?: HomeownerCrmQuoteStatus;
  submitLabel: string;
  titlePlaceholder?: string;
  metaPlaceholder?: string;
  onTitleChange: (value: string) => void;
  onMetaChange: (value: string) => void;
  onDescChange: (value: string) => void;
  onStatusChange?: (value: HomeownerCrmQuoteStatus) => void;
  onCancel: () => void;
  onSubmit: () => void;
}

function HomeownerCrmQuoteForm({
  title,
  meta,
  desc,
  status,
  submitLabel,
  titlePlaceholder,
  metaPlaceholder,
  onTitleChange,
  onMetaChange,
  onDescChange,
  onStatusChange,
  onCancel,
  onSubmit,
}: HomeownerCrmQuoteFormProps) {
  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <Input
        label="Project Title"
        value={title}
        required
        placeholder={titlePlaceholder}
        onChange={(event) => onTitleChange(event.target.value)}
      />
      {status && onStatusChange ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Input
            label="Budget & Timeline"
            value={meta}
            required
            placeholder={metaPlaceholder}
            onChange={(event) => onMetaChange(event.target.value)}
          />
          <Select
            label="Stage"
            value={status}
            options={[...HOMEOWNER_CRM_QUOTE_STAGE_OPTIONS]}
            onValueChange={(value) =>
              onStatusChange(value as HomeownerCrmQuoteStatus)
            }
          />
        </div>
      ) : (
        <Input
          label="Budget & Timeline"
          value={meta}
          required
          placeholder={metaPlaceholder}
          onChange={(event) => onMetaChange(event.target.value)}
        />
      )}
      <Textarea
        label="Project Description"
        value={desc}
        rows={3}
        onChange={(event) => onDescChange(event.target.value)}
      />
      <div className="flex items-center justify-end gap-3 pt-2">
        <Button type="button" variant="ghost" size="sm" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" size="sm">
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}

HomeownerCrmQuoteForm.displayName = "HomeownerCrmQuoteForm";

export { HomeownerCrmQuoteForm };
