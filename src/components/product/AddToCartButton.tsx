import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface AddToCartButtonProps {
  onClick: () => void;
  disabled?: boolean;
  className?: string;
}

const AddToCartButton = ({ onClick, disabled, className }: AddToCartButtonProps) => (
  <Button
    onClick={onClick}
    disabled={disabled}
    size="sm"
    className={cn("gap-2", className)}
  >
    <ShoppingCart className="h-4 w-4" />
    ADD TO CART
  </Button>
);

export default AddToCartButton;
