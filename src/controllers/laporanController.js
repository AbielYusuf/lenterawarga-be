import db from "../config/db.js"; 

export async function getLaporan(req, res) {
    try {
        const [laporan] = await db.promise().query(`
            select 
                laporan.*,
                users.name as user_name,
                categories.name as category_name,
                -- 💡 HITUNG KOMENTAR DINAMIS: Menghitung total komentar per ID laporan
                (select count(*) from comments where comments.laporan_id = laporan.id) as comment_count
            from laporan
            join users on laporan.user_id = users.id
            left join categories on laporan.category_id = categories.id
            order by laporan.id desc
        `);

        res.status(200).json(laporan);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export async function getDetailLaporan(req, res) {
    try {
        // 💡 1. SUDAH DIPERBAIKI: Menggunakan kurung kurawal karena req.params adalah Object
        const { id } = req.params; 

        // 💡 2. SUDAH DIPERBAIKI: Menggunakan LEFT JOIN agar laporan tetap muncul meskipun kategorinya kosong
        const [laporan] = await db.promise().query(`
            select
                laporan.*,
                users.name as user_name,
                categories.name as category_name
            from laporan
            join users on laporan.user_id = users.id
            left join categories on laporan.category_id = categories.id
            where laporan.id = ?
            `, [id]);

            if (laporan.length === 0) {
                return res.status(404).json({
                    message: "Laporan tidak ditemukan"
                });
            }

            // Sukses, kirim data index ke-0 ke frontend
            res.status(200).json(laporan[0]);

    } catch (error) {
            res.status(500).json({
                message: error.message
            });
    }
}

export async function createLaporan(req, res) {
    try {
        // 💡 Tambahkan location di req.body
        const { title, description, category_id, location } = req.body;

        const image = req.file ? req.file.filename : null;

        await db.promise().query(`
            insert into laporan
            (user_id, category_id, title, description, location, image) -- 💡 Tambahkan kolom location
            values (?, ?, ?, ?, ?, ?)
            `, [
                req.user.id,
                category_id,
                title,
                description,
                location, // 💡 Masukkan data lokasi
                image
            ]);

            res.status(201).json({ message: "Laporan berhasil dibuat" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}



export async function updateStatus(req, res) {
    try {

        const { id } = req.params;
        const { status } = req.body;

        await db.promise().query(`
            update laporan
            set status = ?
            where id = ? 
            `, [status, id]);

        res.status(200).json({
            message: "Status laporan berhasil diupdate"
        })

    }   catch (error) {
            res.status(500).json({
                message: error.message
            })
    }
}

export async function deleteStatus(req, res) {
    try {

        const { id } = req.params;

        await db.promise().query(
            "delete from laporan where id = ?",
            [id]
        );

        res.status(200).json({
            message: "Laporan berhasil dihapus"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}

export async function getMyLaporan(req, res) {
    try {
        const [laporan] = await db.promise().query(`
            select
                laporan.*,
                users.name as user_name,
                categories.name as category_name,
                -- 💡 HITUNG KOMENTAR DINAMIS: Menghitung total komentar per ID laporan
                (select count(*) from comments where comments.laporan_id = laporan.id) as comment_count
            from laporan
            join users on laporan.user_id = users.id
            left join categories on laporan.category_id = categories.id
            where laporan.user_id = ?
            order by laporan.id desc
        `, [req.user.id]);

        res.status(200).json(laporan);
    } catch(error) {
        res.status(500).json({ message: error.message });
    } 
}