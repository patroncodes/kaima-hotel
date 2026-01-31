import { type ControllerFieldState } from "react-hook-form";
import { HTMLInputTypeAttribute } from "react";

declare interface SearchParams {
  params: Promise<{ [key: string]: string }>;
}

declare interface Room {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  catch?: string;
  price: number;
  size: number;
  capacity: string;
  bed: string;
  services: string[];
  image: string;
  gallery: string[];
}

declare interface Facility {
  id: string;
  title: string;
  description: string;
  image: string;
  features: string[];
}

declare interface FormFieldProps {
  label: string;
  field: any;
  fieldState: ControllerFieldState;
  type: "input" | "select" | "date-picker";
  inputType?: HTMLInputTypeAttribute;
  className?: string;
  selectOptions?: { id: string; title: string }[];
  disabled?: boolean;
}
