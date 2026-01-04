import { Plus } from "lucide-react";
import { useState } from "react";

interface AddItemButtonProps {
  onAdd: (title: string) => void;
  placeholder: string;
  buttonText: string;
}

export default function AddItemButton({
  onAdd,
  placeholder,
  buttonText,
}: AddItemButtonProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [title, setTitle] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onAdd(title.trim());
      setTitle("");
      setIsAdding(false);
    }
  };

  if (!isAdding) {
    return (
      <button
        onClick={() => setIsAdding(true)}
        className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
      >
        <Plus size={16} />
        {buttonText}
      </button>
    );
  }

  return (
    <div className="flex gap-2">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder={placeholder}
        className="flex-1 px-3 text-[#000000]  py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        autoFocus
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            setIsAdding(false);
            setTitle("");
          }
        }}
      />
      <button
        onClick={handleSubmit}
        className="px-4 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
      >
        Add
      </button>
      <button
        onClick={() => {
          setIsAdding(false);
          setTitle("");
        }}
        className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
      >
        Cancel
      </button>
    </div>
  );
}
