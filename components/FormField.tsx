"use client";

import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";

import { cn } from "@/lib/utils";
import { FormFieldProps } from "@/types";
import { format } from "date-fns";
import { ChevronDownIcon } from "lucide-react";

const FormField = ({
  label,
  field,
  fieldState,
  type,
  inputType,
  className,
  selectOptions,
}: FormFieldProps) => {
  const formField = () => {
    switch (type) {
      case "input":
        return (
          <Input
            {...field}
            id={field.name}
            aria-invalid={fieldState.invalid}
            autoComplete="off"
            type={inputType || "text"}
            className={cn("shad-input", className)}
          />
        );

      case "select":
        return (
          <Select value={field.value} onValueChange={field.onChange}>
            <SelectTrigger
              className={cn("shad-input !border-input px-1 py-2", className)}
            >
              <SelectValue placeholder="Select a room" />
            </SelectTrigger>

            <SelectContent>
              {selectOptions?.map(({ id, title }) => (
                <SelectItem key={id} value={id}>
                  {title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );

      case "date-picker":
        return (
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                data-empty={!field.value}
                className="shad-input data-[empty=true]:text-muted-foreground justify-between text-left font-normal"
              >
                {field.value ? (
                  format(field.value, "PPP")
                ) : (
                  <span>Pick a date</span>
                )}
                <ChevronDownIcon />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={field.value}
                onSelect={field.onChange}
                defaultMonth={field.value}
              />
            </PopoverContent>
          </Popover>
        );

      default:
        return <div></div>;
    }
  };

  return (
    <Field data-invalid={fieldState.invalid}>
      <FieldLabel htmlFor={field.name} className="font-medium text-neutral-700">
        {label}
      </FieldLabel>

      {formField()}

      {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
    </Field>
  );
};
export default FormField;
