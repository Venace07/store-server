import React, {useState} from "react";
import axios from "axios";
import "./style.css"

function DragDrop({onupload}) {
    const [preview, setpreview] = useState(null)
    const [dragging, setdragging] = useState(false)
    const [upload , setupload] = useState(false)


const handleDrop = async (e) => {
    e.preventDefault()
    e.stopPropagation()
    setdragging(false)

    const file = e.dataTransfer.files[0]
    if(!file) return


    setpreview(URL.createObjectURL(file))
    setupload(true)

    const formdata = new FormData()
    formdata.append("image", file)

    try {
        const res = await axios.post("http://localhost:8800/upload", formdata)
        onupload(res.data.imageurl)
    }catch(err) {
        console.error("Upload failed", err)
    }finally{
        setupload (false)
    }
}

const handleDragOver = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setdragging(true)
}

const handleDragleave  = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setdragging(false)
}

return(
    <div className="pic-file"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragleave}>
            {upload ? ( <p>Uploading...</p>
            ) : preview ? (
                <img src={preview} alt="preview" style={{maxWidth: "200px"}} />
            ) : (
                <p>Drag & Drop here</p>
           )
        }
    </div>
)}

export default DragDrop