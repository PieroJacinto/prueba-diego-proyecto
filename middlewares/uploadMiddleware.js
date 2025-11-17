const multer = require("multer");
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const cloudinary = require('../config/cloudinary');

const getFolder = (req) => {
    if (req.baseUrl.includes('productos')) {
        return 'programacion2/productos';
    } else if (req.baseUrl.includes('usuarios')) {
        return 'programacion2/usuarios';
    }
    return 'programacion2/otros';
};

const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: (req, file) => {
        return {
            folder: getFolder(req),
            allowed_formats: ['jpg', 'png', 'jpeg', 'gif', 'webp'],
            public_id: `${file.fieldname}-${Date.now()}`,
        };
    }
});

const upload = multer({ 
    storage,
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB máximo
    }
});

module.exports = upload;