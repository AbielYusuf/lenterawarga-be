import db from "../config/db.js";

export async function getComments(req, res) {
    try {
        const { laporan_id } = req.params;

        const [comments] = await db.promise().query(`
            select
                comments.*,
                users.name as user_name,
                users.role as user_role -- 💡 Tambahkan ini agar UI tahu dia Warga atau Admin
            from comments
            join users
                on comments.user_id = users.id
            where comments.laporan_id = ?
            order by comments.id asc -- 💡 Ubah ke ASC jika ingin komentar lama di atas, baru merayap ke bawah
        `, [laporan_id]);

        res.status(200).json(comments);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}

export async function createComment(req, res) {
    try {

        const { laporan_id, comment } = req.body;

        if (!comment) {
            return res.status(400).json({
                message: "Komentar wajib diisi"
            });
        }

        await db.promise().query(`
            insert into comments
            (laporan_id, user_id, comment)
            VALUES (?, ?, ?)
        `, [
            laporan_id,
            req.user.id,
            comment
        ]);

        res.status(201).json({
            message: "Komentar berhasil ditambahkan"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}

export async function deleteComment(req, res) {
    try {

        const { id } = req.params;

        const [comments] = await db.promise().query(
            "select * from comments where id = ?",
            [id]
        );

        if (comments.length === 0) {
            return res.status(404).json({
                message: "Komentar tidak ditemukan"
            });
        }

        const comment = comments[0];

        // user hanya boleh hapus komentar sendiri
        // admin & superadmin boleh hapus semua

        if (
            req.user.role === "user" &&
            req.user.id !== comment.user_id
        ) {
            return res.status(403).json({
                message: "Akses ditolak"
            });
        }

        await db.promise().query(
            "delete from comments where id = ?",
            [id]
        );

        res.status(200).json({
            message: "Komentar berhasil dihapus"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}