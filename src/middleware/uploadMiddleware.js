import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "src/uploads"); // Memastikan file masuk ke src/uploads
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + path.extname(file.originalname);
    cb(null, uniqueName);
  }
});

// 💡 FILTER BARU: Jauh lebih cerdas dan fleksibel
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image/")) {
    cb(null, true); // Semua yang berbau gambar (png, jpg, jpeg, webp, gif) DISETUJUI
  } else {
    cb(new Error("File harus berupa gambar"), false); // File selain gambar (pdf, docx, exe) DITOLAK
  }
};

const upload = multer({
  storage,
  fileFilter
});

export default upload;