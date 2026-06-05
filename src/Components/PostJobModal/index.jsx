import { useState } from "react";
import Modal from "../Modal/index";
import { useAuth } from "../../context/AuthContext";
import { addPostedJob } from "../../utils/localAuth";

const inputClass =
  "w-full py-2.5 px-4 bg-slate-800/80 text-slate-200 text-sm rounded-lg border border-slate-700 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-colors";

const selectClass =
  "w-full py-2.5 px-4 bg-slate-800/80 text-slate-200 text-sm rounded-lg border border-slate-700 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-colors cursor-pointer appearance-none";

const initialForm = {
  title: "",
  company: "",
  type: "Full Time",
  experience: "Mid Level",
  location: "Remote",
  salary: "",
  category: "Web",
  description: "",
  skills: "",
  job_link: "",
};

const PostJobModal = ({ open, onClose, onJobPosted }) => {
  const { user } = useAuth();
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    setError("");
  };

  const handleClose = () => {
    setForm(initialForm);
    setError("");
    setSuccess(false);
    onClose();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!form.title.trim() || !form.company.trim() || !form.description.trim()) {
      setError("Title, company, and description are required.");
      return;
    }

    const skills = form.skills
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    if (skills.length === 0) {
      setError("Please add at least one skill (comma-separated).");
      return;
    }

    setLoading(true);
    try {
      const postedOn = new Date().toISOString().split("T")[0];

      addPostedJob({
        title: form.title.trim(),
        company: form.company.trim(),
        type: form.type,
        experience: form.experience,
        location: form.location,
        salary: form.salary.trim() || "Not disclosed",
        category: form.category,
        description: form.description.trim(),
        skills,
        job_link: form.job_link.trim() || "#",
        postedOn,
        postedBy: user.uid,
        postedByName: user.displayName || user.email,
      });

      setSuccess(true);
      onJobPosted?.();

      setTimeout(() => {
        handleClose();
      }, 1500);
    } catch (err) {
      setError(err.message || "Failed to post job. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal open={open} onClose={handleClose} title="Post a Job">
      {success ? (
        <div className="text-center py-8">
          <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center">
            <svg className="w-7 h-7 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <p className="text-lg font-semibold text-white">Job posted successfully!</p>
          <p className="text-sm text-slate-400 mt-2">Your listing is now live.</p>
        </div>
      ) : (
        <>
          <p className="text-sm text-slate-400 mb-5">
            Posting as{" "}
            <span className="text-violet-400 font-medium">
              {user?.displayName || user?.email}
            </span>
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-slate-300 mb-1.5">
                  Job Title *
                </label>
                <input
                  type="text"
                  className={inputClass}
                  placeholder="e.g. Frontend Developer"
                  value={form.title}
                  onChange={handleChange("title")}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">
                  Company *
                </label>
                <input
                  type="text"
                  className={inputClass}
                  placeholder="Company name"
                  value={form.company}
                  onChange={handleChange("company")}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">
                  Salary
                </label>
                <input
                  type="text"
                  className={inputClass}
                  placeholder="e.g. ₹12–18 LPA"
                  value={form.salary}
                  onChange={handleChange("salary")}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">
                  Job Type
                </label>
                <select className={selectClass} value={form.type} onChange={handleChange("type")}>
                  <option value="Full Time">Full Time</option>
                  <option value="Part Time">Part Time</option>
                  <option value="Contract">Contract</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">
                  Experience
                </label>
                <select
                  className={selectClass}
                  value={form.experience}
                  onChange={handleChange("experience")}
                >
                  <option value="Fresher">Fresher</option>
                  <option value="Junior Level">Junior Level</option>
                  <option value="Mid Level">Mid Level</option>
                  <option value="Senior Level">Senior Level</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">
                  Location
                </label>
                <select
                  className={selectClass}
                  value={form.location}
                  onChange={handleChange("location")}
                >
                  <option value="Remote">Remote</option>
                  <option value="In-Office">In-Office</option>
                  <option value="Hybrid">Hybrid</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">
                  Category
                </label>
                <select
                  className={selectClass}
                  value={form.category}
                  onChange={handleChange("category")}
                >
                  <option value="Web">Web</option>
                  <option value="Mobile">Mobile</option>
                  <option value="Backend">Backend</option>
                  <option value="AI/ML">AI/ML</option>
                  <option value="Design">Design</option>
                  <option value="DevOps">DevOps</option>
                  <option value="DevRel">DevRel</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-slate-300 mb-1.5">
                  Description *
                </label>
                <textarea
                  className={`${inputClass} min-h-[90px] resize-y`}
                  placeholder="Describe the role, responsibilities, and requirements..."
                  value={form.description}
                  onChange={handleChange("description")}
                  required
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-slate-300 mb-1.5">
                  Skills * <span className="text-slate-500 font-normal">(comma-separated)</span>
                </label>
                <input
                  type="text"
                  className={inputClass}
                  placeholder="React, TypeScript, Node.js"
                  value={form.skills}
                  onChange={handleChange("skills")}
                  required
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-slate-300 mb-1.5">
                  Apply Link
                </label>
                <input
                  type="url"
                  className={inputClass}
                  placeholder="https://yourcompany.com/careers"
                  value={form.job_link}
                  onChange={handleChange("job_link")}
                />
              </div>
            </div>

            {error && (
              <p className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-violet-600 hover:bg-violet-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition-colors"
            >
              {loading ? "Posting..." : "Publish Job"}
            </button>
          </form>
        </>
      )}
    </Modal>
  );
};

export default PostJobModal;
