// import { SquarePen, Trash2 } from 'lucide-react';

export default function TodoItem() {
  return (
    <div className="first:border-t border-b border-gray-200 flex justify-between items-center">
      <p className="p-2">{/* Insert todo title */}</p>
      <div className="flex items-center">
        <div className="px-2 py-3.5">
          {/* Below is status badge (bg-blue-500 for completed and bg-gray-500 for pending) */}
          <div className="py-1 px-2 rounded-md text-white text-xs bg-blue-500">
            {/* Insert todo status */}
          </div>
        </div>
        {/* Edit button */}
        <div className="p-2">
          {/* this link redirect to edit todo page (/todo/dynamic_todo_id/edit) */}
          <a>
            <div className="px-3 py-2 rounded-md border border-gray-200 text-blue-500">
              {/* <SquarePen /> */}
            </div>
          </a>
        </div>
        {/* Delete button */}
        <div className="p-2">
          <button className="px-3 py-2 rounded-md border border-gray-200 text-red-500">
            {/* <Trash2 /> */}
          </button>
        </div>
      </div>
    </div>
  );
}
