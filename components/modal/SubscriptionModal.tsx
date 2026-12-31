"use client";

import { useSubscriptionModal } from "@/hooks/useSubscriptionModal";
import { Dialog, DialogContent, DialogTitle } from "../ui/dialog";
import Image from "next/image";
import { Button } from "../ui/button";
import { useAction } from "@/hooks/useAction";
import { stripeRedirect } from "@/actions/StripeRedirect";
import { toast } from "sonner";

const SubscriptionModal = () => {
  const { isOpen, onClose } = useSubscriptionModal();
  const { execute, isLoading } = useAction(stripeRedirect, {
    onSuccess: (data) => {
      window.location.href = data;
    },
    onError: (error) => {
      toast.error(error);
    },
  });

  const onClick = () => {
    execute({});
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent
        className="max-w-md gap-0 p-0"
        aria-describedby={undefined}
      >
        <div className="aspect-5/2 relative flex items-center justify-center">
          <Image
            src="/logo.jpg"
            alt=""
            className="object-contain p-4"
            fill
            sizes="448px"
          />
        </div>
        <div className="text-neutral-700 space-y-5 p-6 pt-3">
          <DialogTitle className="text-2xl font-bold tracking-tight text-brand-ink">
            Upgrade to Planit Pro
          </DialogTitle>
          <p className="text-sm">
            Free workspaces can have up to 5 boards. Pro gives this workspace
            unlimited boards for ₹99 a month.
          </p>
          <Button disabled={isLoading} onClick={onClick} className="w-full">
            Upgrade
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SubscriptionModal;
