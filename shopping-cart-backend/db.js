import mysql from "mysql2/promise"

export const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "kimtieng517",
  database: "shopping_cart_db"
})