import db from "../config/db.js";
import bcrypt from "bcrypt";

export async function getUsers(req, res) {
    try {

        const [users] = await db.promise().query(`
            select id, username, name, email, role, created_at
            from users
            order by id desc
            `);

            res.status(200).json(users);

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

export async function getDetailUser(req, res) {
    try {
        const { id } = req.params;

        // TAMBAHKAN username DI SINI ⬇️
        const [users] = await db.promise().query(`
            select id, username, name, email, role, avatar, created_at
            from users
            where id = ?
            `, [id]);

        if (users.length === 0) {
            return res.status(404).json({
                message: "User tidak ditemukan"
            })
        }

        res.status(200).json(users[0]);

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

export async function createUser(req, res) {
    try {

        const { name, username, email, password, role  } = req.body;

    const [userExist] = await db.promise().query(`
        select * from users where email = ? or username = ?
        `, [email, username]
    );

    if (userExist.length > 0) {
        return res.status(400).json({
            message: "Email atau username sudah digunakan"
        })
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await db.promise().query(`
        insert into users
        (name, username, email, password, role)
        values (?, ?, ?, ?, ?)
        `, [name, username, email, hashedPassword, role]
    );

    res.status(201).json({
        message: "User berhasil ditambahkan"
    });

   } catch (error) {
       res.status(500).json({
            message: error.message
       })
    } 
}

export async function updateUser(req, res) {
    try {
        
        const { id } = req.params;
        const { name, username, email, role } = req.body;

    await db.promise().query(`
        update users 
        set 
            name = ?,
            username = ?,
            email = ?,
            role = ?
        where id = ?
        `, [name, username, email, role, id]
    );

    res.status(200).json({
        message: "User berhasil diupdate"
    })
    
  } catch (error) {
    res.status(500).json({
        message: error.message
    })
  }
}

export async function deleteUser(req, res) {
    try {

        const { id } = req.params   
    
        await db.promise().query(`
            delete from users where id = ?
            `, [id]
            )

    res.status(200).json({
        message: "User berhasil dihapus"
    })

 } catch (error) {
    res.status(500).json({
        message: error.message
    })
   }
 } 

 // Tambahkan ini di paling bawah file userController.js kamu

export async function updateAvatar(req, res) {
    try {
        const { id } = req.params;
        
        // 1. Pastikan file gambar aman dikirim oleh Multer
        if (!req.file) {
            return res.status(400).json({ 
                message: "Tidak ada file yang diupload atau format salah" 
            });
        }

        // 2. Ambil nama file acak unik yang digenerate oleh Multer
        const fileName = req.file.filename; 

        // 3. Jalankan query UPDATE ke table users (mengganti kolom image)
        await db.promise().query(`
            update users 
            set avatar = ?
            where id = ?
        `, [fileName, id]);

        // 4. Return nama file baru ke frontend Next.js agar UI terupdate otomatis
        res.status(200).json({
            message: "Foto profil berhasil diperbarui",
            image: fileName 
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}

export const updatePassword = async (req, res) => {
  const { id } = req.params;
  const { oldPassword, newPassword } = req.body;

  try {
    // 💡 1. Tambahkan .promise() sebelum .query()
    const [users] = await db.promise().query("SELECT password FROM users WHERE id = ?", [id]);
    if (users.length === 0) {
      return res.status(404).json({ message: "Akun pengguna tidak ditemukan." });
    }

    const user = users[0];

    // 2. Validasi: Bandingkan password lama
    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Password lama yang Anda masukkan salah! ❌" });
    }

    // 3. Pengamanan: Hash password baru
    const salt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(newPassword, salt);

    // 💡 4. Tambahkan .promise() juga di perintah UPDATE ini
    await db.promise().query("UPDATE users SET password = ? WHERE id = ?", [hashPassword, id]);

    return res.status(200).json({ message: "Password berhasil diperbarui!" });
  } catch (error) {
    console.error("Error bcrypt backend:", error);
    return res.status(500).json({ message: "Gagal memproses perubahan sandi server." });
  }
};