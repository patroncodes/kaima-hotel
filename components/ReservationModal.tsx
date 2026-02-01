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
import { Calendar1 } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import ReservationForm from "@/components/ReservationForm";

interface Props {
  room?: string;
  className?: string;
  showIcon?: boolean;
  iconPosition?: "left" | "right";
}

const ReservationModal = ({
  room,
  className,
  showIcon = false,
  iconPosition = "right",
}: Props) => {
  const [isOpen, setIsOpen] = useState(false);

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

        <ReservationForm room={room} setOpen={setIsOpen} />

        <DialogFooter>
          <DialogClose className="secondary-btn w-full">Close</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
export default ReservationModal;
