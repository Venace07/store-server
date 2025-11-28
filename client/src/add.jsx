import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios"
import DragDrop from "./DragDrop";

function Add() {

    const [item, setitem] = useState({
        title:"",
        description:"",
        price:null,
        cover:"",
    })      

    const navigate = useNavigate()

    const handlechange = (e) =>{
        setitem(prev=>({
            ...prev,
             [e.target.name] : e.target.value}))
    }

    const handleimgload = (imgUrl) => {
        setitem((prev) => ({
           ...prev,
           cover: imgUrl
        }))
    }

    const handleclick = async e => {
        e.preventDefault()
        try {
            await axios.post("http://localhost:8800/item", item)
            console.log("submit")
            navigate("/")
        } catch (err) {
            console.log(err)
        }
    }

    console.log(item)

    return(
        <div className="form">
           <h1>Add new item</h1>
           <input type="text" placeholder="title" onChange = {handlechange}name="title"/>
           <input type="text" placeholder="description" onChange = {handlechange}name="description"/>
           <input type="number" placeholder="price" onChange = {handlechange}name="price"/>
           <DragDrop onupload={handleimgload} />
           <input type="text" placeholder="cover" value={item.cover} readOnly/>
           <button onClick={handleclick} className="formbtn">Add</button>
        </div>
    )
}

export default Add