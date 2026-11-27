import './AddToBacklogButton.css';

interface AddToBacklogButtonProps {
  added: boolean;
  onToggle: () => void;
}

export function AddToBacklogButton({ added, onToggle }: AddToBacklogButtonProps) {
  return (
    <button
      type="button"
      className={added ? 'backlog-button backlog-button--added text-button' : 'backlog-button text-button'}
      aria-pressed={added}
      onClick={onToggle}
    >
      {added ? '✓ Added' : 'Add to backlog'}
    </button>
  );
}
