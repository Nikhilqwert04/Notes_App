import React from 'react';
import axios from 'axios'
import { useNavigate} from 'react-router-dom';

const CreatePost = () => {
      const navigate = useNavigate()
      const handleSubmit = async (e)=>{
      e.preventDefault()
      console.log(e.target)
      const formData = new FormData(e.target)
      axios.post("http://localhost:3000/create-post", formData)
      .then((res)=>{
        navigate("/feed")
      })
    }
  return (
    <section className="min-h-screen flex flex-col justify-center items-center py-12 sm:px-6 lg:px-8 bg-gradient-to-br from-indigo-50 via-white to-cyan-50 text-slate-800">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h1 className="mt-6 text-center text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-cyan-600">
          Create Post
        </h1>
        <p className="mt-2 text-center text-sm text-slate-500">
          Share your beautiful moments with the world
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white/80 backdrop-blur-xl py-8 px-4 shadow-2xl shadow-indigo-100 sm:rounded-3xl sm:px-10 border border-white/50">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="caption" className="block text-sm font-semibold text-slate-700">
                Caption
              </label>
              <div className="mt-2">
                <input
                  id="caption"
                  name="caption"
                  type="text"
                  placeholder="Enter Caption"
                  className="block w-full appearance-none rounded-xl border border-slate-200 bg-white/50 px-4 py-3 placeholder-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all duration-200 sm:text-sm"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700">
                Upload Image
              </label>
              <div className="mt-2 flex justify-center rounded-xl border-2 border-dashed border-slate-300 px-6 pt-5 pb-6 hover:border-indigo-500 hover:bg-indigo-50/50 transition-all duration-200 group cursor-pointer">
                <div className="space-y-2 text-center">
                  <svg
                    className="mx-auto h-12 w-12 text-slate-400 group-hover:text-indigo-500 transition-colors"
                    stroke="currentColor"
                    fill="none"
                    viewBox="0 0 48 48"
                    aria-hidden="true"
                  >
                    <path
                      d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <div className="flex text-sm text-slate-600 justify-center">
                    <label
                      htmlFor="file-upload"
                      className="relative cursor-pointer rounded-md font-medium text-indigo-600 focus-within:outline-none focus-within:ring-2 focus-within:ring-indigo-500 focus-within:ring-offset-2 hover:text-indigo-500"
                    >
                      <span>Upload a file</span>
                      <input id="file-upload" name="image" type="file" className="sr-only" accept="image/*" />
                    </label>
                    <p className="pl-1">or drag and drop</p>
                  </div>
                  <p className="text-xs text-slate-500">PNG, JPG, GIF up to 10MB</p>
                </div>
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="mt-4 flex w-full justify-center rounded-xl border border-transparent bg-gradient-to-r from-indigo-600 to-cyan-600 py-3 px-4 text-sm font-semibold text-white shadow-lg shadow-indigo-200 hover:shadow-indigo-300 hover:from-indigo-700 hover:to-cyan-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              >
                Share Post
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default CreatePost;
