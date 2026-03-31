import axios from "axios";
import { ArrowLeftIcon } from "lucide-react";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router";

const CreatePage = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      return toast.error("All feilds are required!");
    }

    setLoading(true);
    try {
      await axios.post("http://localhost:5000/api/notes/new", {
        title,
        description,
      });
      toast.success("Note created successfully!");
      navigate("/");
    } catch (error) {
      console.log(error);
      toast.error("Couldn't create new note!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Link to={"/"} className="btn btn-ghost mb-6">
            <ArrowLeftIcon size={20} />
            Back to Notes
          </Link>
          <div className="card bg-base-200">
            <div className="card-body">
              <h2 className="card-title text-2xl mb-4 w-full justify-center">
                Create New Note
              </h2>
              <form onSubmit={handleSubmit}>
                <div className="form-control mb-4">
                  <label className="label block mb-1">
                    <span className="label-text text-lg">Title</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Note title"
                    className="input input-primary w-full mb-4"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />

                  <label className="label block mb-3">
                    <span className="label-text text-lg">Desciption</span>
                  </label>
                  <textarea
                    placeholder="Write your note here..."
                    className="textarea textarea-primary w-full mb-4"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  ></textarea>
                </div>

                <div className="card-actions justify-center">
                  <button
                    className="btn btn-primary w-sm font-bold text-md"
                    disabled={loading}
                  >
                    {loading ? (
                      <div className="loading loading-spinner"></div>
                    ) : (
                      "Create Note"
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePage;
