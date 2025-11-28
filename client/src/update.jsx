import React, { useState, useEffect } from "react";
import { useNavigate , useParams } from "react-router-dom";
import axios from "axios"

function Update() {

    const [item, setitem] = useState({
        title:"",
        description:"",
        price:"",
        cover:"",
    })      

    const navigate = useNavigate()
    const {id} = useParams()

    useEffect(() => {
        const fetchItem = async () => {
            try {
                const res = await axios.get(`http://localhost:8800/item/${id}`)
                setitem(res.data)
            } catch (error) {
                console.log(error)
            }
        }
        fetchItem()
    }, [id])

    const handlechange = (e) =>{
        setitem(prev=>({
            ...prev,
             [e.target.name] : e.target.value}))
    }

    const handleclick = async e => {
        e.preventDefault()
        try {
            await axios.put(`http://localhost:8800/update/${id}`, item)
            console.log("submit")
            navigate("/")
        } catch (err) {
            console.log(err)
        }
    }

    console.log(item)

    return(
        <div className="form">
           <h1>Update item</h1>
           <input type="text" placeholder="title" onChange = {handlechange}name="title" value={item.title}/>
           <input type="text" placeholder="description" onChange = {handlechange}name="description" value={item.description}/>
           <input type="number" placeholder="price" onChange = {handlechange}name="price" value={item.price}/>
           <input type="text" placeholder="cover" onChange = {handlechange}name="cover" value={item.cover}/>
           <button onClick={handleclick} className="formbtn">Update</button>
        </div>
    )
}

export default Update