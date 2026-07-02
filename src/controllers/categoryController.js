import db from "../config/db.js";

export async function getCategories(req, res) {
    try {
        const categories =await db.promise().query(
            "select * from categories order by id desc");

            res.status(200).json(categories);

        } catch (error) {
            res.status(500).json({
                message: error.message
            });
        }
}

export async function createCategory(req, res) {
    try {
        
        const { name } = req.body;

        if (!name) {
            return res.status(400).json({
                message: "Nama kategori harus diisi"
            });
        }

        await db.promise().query(
            "insert into categories (name) values (?)",
            [name]
        )

        res.status(201).json({
            message: "Kategori berhasil ditambahkan"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}

export async function updateCategory(req, res) {
    try {
        
        const { id } = req.params;
        const { name } = req.body;

        await db.promise().query(
            "update categories set name = ? where id = ?",
            [name, id]
        );

        res.status(200).json({
            message: "Kategori berhasil diupdate"
        });
    } catch (error) {
        res.status(500).json({
            message: error.massege
        });
    }
}

export async function deleteCategory(req, res) {
    try {

        const { id } = req.params;

        await db.promise().query(
            "delete from categories where id = ?",
            [id]

        );

        res.status(200).json({
            message: "Katergori berhasil dihapus"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}