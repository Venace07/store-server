import React, { useEffect, useState} from "react";
import axios from "axios"
import {Link} from "react-router-dom"


function Ports() {
const [ports, setports] = useState([])

useEffect (() => {
    const fetchAllPorts = async () => {
        try{
            const res = await axios.get("http://localhost:8800/")
            console.log("fetch data", res.data)
            setports(res.data)
        }catch(err){
            console.log(err)
        }
    }
    fetchAllPorts()
}, [])

const handleDelete = async (id) =>{
    try {
        await axios.delete("http://localhost:8800/delete/" + id)
        window.location.reload()
    } catch (error) {
        console.log(error)
    }
}

    return(
        <div>
            <h1  className="heading">All the Items</h1>
            <div  className="items">
                {ports.map(port => (
                    <div className="item" key={port.idItems}>
                        {port.cover &&<img src={port.cover} alt="" />}
                        <h2>{port.title}</h2>
                        <p>{port.description}</p>
                        <span>{port.price}</span>
                        <button className="delete" onClick={()=>handleDelete(port.idItems)}>Delete</button>
                        <Link to={`/update/${port.idItems}`} className="update">Update</Link>
                    </div>
                ))}
            </div>
            <Link to="/Add" className="add-btn">Add new item</Link>
        </div>
    )
}

export default Ports