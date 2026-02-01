"use client";

import React, { Dispatch, SetStateAction, useState } from "react";
import { FieldGroup } from "@/components/ui/field";
import { Controller, Resolver, useForm } from "react-hook-form";
import FormField from "@/components/FormField";
import { rooms } from "@/constants";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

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
  setOpen,
}: {
  room?: string;
  setOpen?: Dispatch<SetStateAction<boolean>>;
}) => {
  const [isLoading, setIsLoading] = useState(false);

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
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    toast.success("Reservation submitted successfully!", {
      description: "We'll be in touch shortly.",
      position: "bottom-center",
      duration: 5000,
      // className: "bg-primary-main text-white",
    });

    // setOpen && setOpen(false);

    console.log(data);
  };

  return (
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
              selectOptions={rooms.map(({ id, title }) => ({ id, title }))}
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

      <button
        onClick={form.handleSubmit(onSubmit)}
        className="primary-btn flex-center mt-6 w-full gap-2"
        disabled={isLoading}
      >
        Submit
        {isLoading && <Loader2 className="animate-spin" />}
      </button>
    </form>
  );
};
export default ReservationForm;
