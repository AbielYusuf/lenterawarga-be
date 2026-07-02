export function dashboard(req, res) {
    res.json({
        message :  "Berhasil mengakses dashboard",
        user: req.user
    })
}

export function adminOnly(req, res) {
    res.json({
        message : "Berhasil mengakses halaman admin"
    })
}
        