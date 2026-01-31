"use client";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import * as z from "zod";
import { Controller, Resolver, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FieldGroup } from "@/components/ui/field";
import { rooms } from "@/constants";
import { Calendar1 } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import FormField from "@/components/FormField";

interface Props {
  room?: string;
  className?: string;
  showIcon?: boolean;
  iconPosition?: "left" | "right";
}

const formSchema = z.object({
  room: z.string().min(1, { error: "Please select a room" }),
  startDate: z.coerce.date({ error: "Start Date is required" }),
  endDate: z.coerce.date({ error: "When are you leaving?" }).optional(),
  adults: z.coerce.number().min(1, "An adult is required to book a room"),
  children: z.coerce.number().min(0).optional(),
});

type FormSchema = z.infer<typeof formSchema>;

const ReservationForm = ({
  room,
  className,
  showIcon = false,
  iconPosition = "right",
}: Props) => {
  const [isOpen, setIsOpen] = useState(false);

  const form = useForm<FormSchema>({
    resolver: zodResolver(formSchema) as Resolver<FormSchema>,
    defaultValues: {
      room: room ?? "",
      startDate: new Date(),
      endDate: new Date(),
      adults: 1,
      children: 0,
    },
  });

  const onSubmit = async (data: FormSchema) => {
    console.log(data);
  };

  const formattedRooms = rooms.map(({ id, title }) => ({ id, title }));

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <button
          className={cn(
            "flex cursor-pointer items-center gap-3 rounded-2xl py-4",
            className,
            showIcon &&
              (iconPosition === "right" ? "flex-row-reverse" : "flex-row"),
          )}
          onClick={() => setIsOpen(true)}
        >
          <span>Book a Reservation</span>

          {showIcon && <Calendar1 className="h-5 w-5" />}
        </button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-primary text-xl font-semibold">
            Make A Reservation
          </DialogTitle>
        </DialogHeader>

        <form>
          <FieldGroup>
            <Controller
              name="room"
              control={form.control}
              render={({ field, fieldState }) => (
                <FormField
                  label="Room"
                  field={field}
                  fieldState={fieldState}
                  type="select"
                  selectOptions={formattedRooms}
                />
              )}
            />

            <div className="flex w-full items-center justify-between gap-4">
              <Controller
                name="adults"
                control={form.control}
                render={({ field, fieldState }) => (
                  <FormField
                    label="Adults"
                    field={field}
                    fieldState={fieldState}
                    type="input"
                    inputType="number"
                  />
                )}
              />

              <Controller
                name="children"
                control={form.control}
                render={({ field, fieldState }) => (
                  <FormField
                    label="Children"
                    field={field}
                    fieldState={fieldState}
                    type="input"
                    inputType="number"
                  />
                )}
              />
            </div>

            <div className="flex w-full items-center justify-between gap-4">
              <Controller
                name="startDate"
                control={form.control}
                render={({ field, fieldState }) => (
                  <FormField
                    label="Start Date"
                    field={field}
                    fieldState={fieldState}
                    type="date-picker"
                  />
                )}
              />

              <Controller
                name="endDate"
                control={form.control}
                render={({ field, fieldState }) => (
                  <FormField
                    label="End Date"
                    field={field}
                    fieldState={fieldState}
                    type="date-picker"
                  />
                )}
              />
            </div>
          </FieldGroup>
        </form>

        <DialogFooter>
          <DialogClose className="secondary-btn">Close</DialogClose>
          <button onClick={form.handleSubmit(onSubmit)} className="primary-btn">
            Submit
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
export default ReservationForm;
