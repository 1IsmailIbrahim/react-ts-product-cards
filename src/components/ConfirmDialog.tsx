import Dialog from "./ui/Dialog";
import Button from "./ui/Button";

interface Props {
  open: boolean;
  name?: string;
  onCancel: () => void;
  onConfirm: () => void;
}

const ConfirmDialog = ({ open, name, onCancel, onConfirm }: Props) => (
  <Dialog
    open={open}
    onClose={onCancel}
    title="Delete this product?"
    description={
      name
        ? `“${name}” will be removed from your shelf. You can undo right after.`
        : undefined
    }
  >
    <div className="flex flex-col-reverse gap-2 px-5 py-4 sm:flex-row sm:justify-end sm:px-6">
      <Button variant="secondary" onClick={onCancel}>
        Keep it
      </Button>
      <Button variant="danger" onClick={onConfirm}>
        Delete
      </Button>
    </div>
  </Dialog>
);

export default ConfirmDialog;
