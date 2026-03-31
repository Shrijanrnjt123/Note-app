import { SquarePen, Trash2 } from "lucide-react";
import { Link } from "react-router";
import { formatDate } from "../lib/utils";

const NoteCard = ({ note }) => {
  return (
    <Link
      to={`/note/${note._id}`}
      className="card bg-base-200 hover:shadow-lg transition-all duration-200
  border-2 border-solid border-base-content "
    >
      <div className="card-body">
        <h3 className="card-title text-success font-bold tracking-wide">
          {note.title}
        </h3>
        <p className="text-info text-md font-semibold tracking-wide">
          {" "}
          {note.description}{" "}
        </p>
        <div className="card-action flex items-center justify-between mt-6">
          <span className="text-xs text-info font-semibold">
            {formatDate(new Date(note.createdAt))}
          </span>
          <div className="flex items-center gap-1">
            <SquarePen size={18} />
            <button className="btn btn-ghost btn-xs text-error">
              <Trash2 size={18} />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default NoteCard;
