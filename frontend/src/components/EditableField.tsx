"use client";

import {
  useId,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
} from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

type EditableFieldProps = {
  label?: string;
  value: string;
  // A real page can use onSave to send the new value to its backend API.
  onSave: (value: string) => void | Promise<void>;
  mode?: "input" | "textarea";
  editLabel?: string;
  saveLabel?: string;
  cancelLabel?: string;
  placeholder?: string;
  emptyText?: string;
  disabled?: boolean;
  required?: boolean;
  maxLength?: number;
  rows?: number;
  className?: string;
  displayClassName?: string;
  editorClassName?: string;
  // Use this when the locked value needs custom formatting, such as a list.
  renderValue?: (value: string) => ReactNode;
};

export function EditableField({
  label,
  value,
  onSave,
  mode = "input",
  editLabel = "Edit Here",
  saveLabel = "Save",
  cancelLabel = "Cancel",
  placeholder,
  emptyText = "No information provided.",
  disabled = false,
  required = false,
  maxLength,
  rows = 6,
  className,
  displayClassName,
  editorClassName,
  renderValue,
}: EditableFieldProps) {
  const fieldId = useId();
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [draftValue, setDraftValue] = useState(value);
  const [error, setError] = useState<string | null>(null);

  function startEditing() {
    // Reset the draft so reopening always starts with the latest saved value.
    setDraftValue(value);
    setError(null);
    setIsEditing(true);
  }

  function cancelEditing() {
    setDraftValue(value);
    setError(null);
    setIsEditing(false);
  }

  async function saveValue(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsSaving(true);

    try {
      await onSave(draftValue);
      setIsEditing(false);
    } catch (saveError) {
      // Keep the editor open so the user does not lose what they typed.
      setError(
        saveError instanceof Error
          ? saveError.message
          : "The change could not be saved. Please try again."
      );
    } finally {
      setIsSaving(false);
    }
  }

  function handleEditorKeyDown(
    event: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    if (event.key === "Escape") {
      cancelEditing();
    }

    // Command/Ctrl + Enter provides a quick way to save a long text block.
    if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      event.currentTarget.form?.requestSubmit();
    }
  }

  return (
    <div className={cn("w-full", className)}>
      <div className="mb-2 flex min-h-5 items-center gap-4">
        {label ? <p className="text-sm font-medium">{label}</p> : null}

        {!isEditing ? (
          // This is a button styled like a link, not a navigation link.
          <Button
            type="button"
            variant="link"
            className="ml-auto h-auto p-0 text-xs"
            onClick={startEditing}
            disabled={disabled}
          >
            {editLabel}
          </Button>
        ) : null}
      </div>

      {!isEditing ? (
        // whitespace-pre-wrap preserves paragraphs and line breaks in text blocks.
        <div
          className={cn(
            "min-h-10 whitespace-pre-wrap rounded-lg border bg-muted/20 p-3 text-sm",
            displayClassName
          )}
        >
          {value ? (renderValue ? renderValue(value) : value) : emptyText}
        </div>
      ) : (
        <form onSubmit={saveValue} className="space-y-3">
          {/* The visible label is connected to the active input for accessibility. */}
          <Label htmlFor={fieldId} className="sr-only">
            {label ?? editLabel}
          </Label>

          {mode === "textarea" ? (
            <Textarea
              id={fieldId}
              value={draftValue}
              onChange={(event) => setDraftValue(event.target.value)}
              onKeyDown={handleEditorKeyDown}
              placeholder={placeholder}
              required={required}
              maxLength={maxLength}
              rows={rows}
              autoFocus
              disabled={isSaving}
              aria-invalid={Boolean(error)}
              className={editorClassName}
            />
          ) : (
            <Input
              id={fieldId}
              value={draftValue}
              onChange={(event) => setDraftValue(event.target.value)}
              onKeyDown={handleEditorKeyDown}
              placeholder={placeholder}
              required={required}
              maxLength={maxLength}
              autoFocus
              disabled={isSaving}
              aria-invalid={Boolean(error)}
              className={editorClassName}
            />
          )}

          {error ? (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          ) : null}

          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="ghost"
              onClick={cancelEditing}
              disabled={isSaving}
            >
              {cancelLabel}
            </Button>
            <Button type="submit" disabled={isSaving}>
              {isSaving ? "Saving..." : saveLabel}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
