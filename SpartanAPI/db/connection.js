import sql from 'mssql'

const config = {   // پسورد
    user: 'Nvrest',
    server: 'DESKTOP-HU9MBCT',             // یا DESKTOP-ABC123\SQLEXPRESS
    database: 'NodeAPI',
    options: {
        encrypt: false,               // برای local معمولاً false
        trustServerCertificate: true
    }
}

let pool;

const connectDB = async () => {
    try {
        const pool = await sql.connect(config)
        console.log("DB Connected successfully");
        return pool
    }
    catch (err){
        console.error("DB Conntection failed!",err)
    }
}
export default connectDB