const db = require("./db.js")

async function allItems() {
    const [Items] = await db.query("select * from store.items")
    return Items
}

async function insert(title, description, price, cover) {
    const sql = "INSERT INTO items (`title`, `description`,`price`, `cover`) VALUES (?, ?, ?, ?)"
    const [post] = await db.query(sql, [title, description, price, cover])
    return post
}

async function deleteItem(IdItems) {
    const sql = "delete from items where IdItems = ?"

    return new Promise((resolve, reject) => {
        db.query(sql, [IdItems], (err,result) => {
            if(err) return reject(err)
                resolve(result)
        })
    })
    
}

async function update(IdItems, title, description, price, cover) {
    const sql = "update items set `title` = ?, `description`=?, `price`=?, `cover`=? where IdItems =?"

    return new Promise((resolve, reject) => {
        db.query(sql, [ title, description, price, cover, IdItems], (err,result) => {
            if(err) return reject(err)
                resolve(result)
        })
    })
    
}

async function getOneItem(id) {
    const sql = "SELECT * FROM items WHERE IdItems = ?";
    const [result] = await db.query(sql, [id]);
    return result;
}


module.exports = {
    allItems,
    insert,
    deleteItem,
    update,
    getOneItem
}
