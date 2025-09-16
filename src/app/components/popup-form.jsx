import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import QuoteForm from "./quote-form";

export default function PopUpForm({ title}) {
  return (
    <>
      <Dialog>
        <DialogTrigger>{title}</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Order Now!</DialogTitle>
            <DialogDescription>
              Bring your idea into reality
            </DialogDescription>
            <QuoteForm />
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </>
  );
}
