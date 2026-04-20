import React, { useEffect, useRef, useState } from "react";
import { assets, blogCategories } from "../../assets/assets";
import { parse } from 'marked'
import Quill from 'quill'
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const AddBlog = () => {

  const { axios } = useAppContext()

  const [ isAdding, setIsAdding ] = useState(false) // take some time until disable everything
   
  const editorRef = useRef(null);
  const quillRef = useRef(null);

  const [image, setImage] = useState(false); // used to store image
  const [title, setTitle] = useState("");
  const [subTitle, setSubTitle] = useState("");
  const [category, setCategory] = useState("startup");
  const [isPublished, setIsPublished] = useState(false);
  const [ loading, setLoading ] = useState(false)

  const onSubmitHandle = async (e) => {
    try {
         e.preventDefault();
         setIsAdding(true)

         const blog = {
          title,
          subTitle,
          description: quillRef.current.root.innerHTML,
          category,
          isPublished
         }

         const formData = new FormData()
         formData.append('blog', JSON.stringify(blog))
          formData.append('image', image)

          const { data } = await axios.post('/api/blog/add',formData)

          if (data.success) {
              toast.success(data.message)
              setImage(false)
              setTitle('')
              quillRef.current.root.innerHTML = ''
              setCategory('Startup')
          } else {
            toast.error(data.message)
          }

    } catch (error) {
        toast.error(error.message)
    } finally {
      setIsAdding(false)
    }

  };

  // AI Backend integrated here 
  const generateContent = async () => {
      if(!title) return toast.error('Please Enter a title')

        try {
            setLoading(true)
            const { data } = await axios.post('/api/blog/generate', {prompt: title})

            if (data.success) {
                quillRef.current.root.innerHTML = parse(data.content)
            } else {
              toast.error(data.message)
            }
        } catch (error) {
          toast.error(error.message)
        } finally {
          setLoading(false)
        }
  };

  useEffect(()=>{
    // initiate quill only once
    if (!quillRef.current && editorRef.current) {
        quillRef.current = new Quill(editorRef.current, {theme: 'snow'})
    }
  },[])

  return (
    <form
      onSubmit={onSubmitHandle}
      className="flex-1 bg-blue-50/50 text-gray-600 h-full overflow-y-auto">

      <div className="bg-white w-full max-w-3xl p-6 md:p-10 m-4 md:m-10 shadow rounded flex flex-col gap-6">

        {/* Upload */}
        <div>
          <p className="font-medium">Upload Thumbnail</p>
          <label htmlFor="image" className="block mt-2">
            <img
              src={!image ? assets.upload_area : URL.createObjectURL(image)}
              alt=""
              className="h-20 rounded cursor-pointer"
            />
            <input
              type="file"
              id="image"
              hidden
              required
              onChange={(e) => setImage(e.target.files[0])}
            />
          </label>
        </div>

        {/* Title */}
        <div>
          <p className="font-medium">Blog Title</p>
          <input
            type="text"
            placeholder="Type here"
            required
            className="w-full mt-2 p-2 border border-gray-300 outline-none rounded"
            onChange={(e) => setTitle(e.target.value)}
            value={title}
          />
        </div>

        {/* Subtitle */}
        <div>
          <p className="font-medium">Sub Title</p>
          <input
            type="text"
            placeholder="Type here"
            required
            className="w-full mt-2 p-2 border border-gray-300 outline-none rounded"
            onChange={(e) => setSubTitle(e.target.value)}
            value={subTitle}
          />
        </div>

        {/* Editor */}
        <div>
          <p className="font-medium">Blog Description</p>

          <div className="w-full h-64 mt-2 relative border rounded overflow-hidden">
            <div ref={editorRef} className="h-full" />
            {loading && ( 
              <div className="absolute right-0 top-0 bottom-0 left-0 flex items-center justify-center bg-black/10 mt-2 ">
                  <div className="w-8 h-8 rounded-full border-2 border-t-white animate-spin"></div>
              </div>)}
            <button
              disabled={loading}
              type="button"
              onClick={generateContent}
              className="absolute bottom-2 right-2 text-xs text-white bg-black/70 px-4 py-1.5 rounded hover:underline cursor-pointer flex items-center gap-2">
              Generate With AI
              <img src={assets.star_icon} alt="" className="w-3" />
            </button>
          </div>
        </div>

        {/* Category */}
        <div className="flex flex-col gap-2">
          <p className="font-medium">Blog Category</p>
          <select
            name="category"
            value={category}
            onChange={(e)=>setCategory(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 text-gray-500 outline-none rounded"
          >
            <option value="">Select category</option>
            {blogCategories.map((item, index)=>(
              <option key={index} value={item}>{item}</option>
            ))}
          </select>
        </div>

        {/* Publish */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={isPublished}
              className="scale-110 cursor-pointer"
              onChange={(e)=>setIsPublished(e.target.checked)}
            />
            <p className="text-sm">Publish Now</p>
          </div>
        </div>

        {/* Submit */}
        <div>
          <button disabled={isAdding}
            type="submit"
            className="w-44 h-11 bg-primary text-white rounded-md cursor-pointer text-sm font-medium hover:opacity-90 transition">
            {isAdding ? 'Adding ' : 'Add Blog'}
          </button>
        </div>

      </div>
    </form>
  );
};

export default AddBlog;