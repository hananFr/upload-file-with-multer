import multer from 'multer';

function createMulter(extentions, storage, limits = 1024 ** 2 * 5) {
    return multer({
        storage,
        fileFilter: (req, file, cb) => {
            const validExt = extentions.some(ext => file.mimetype.endsWith(ext))
            cb(null, validExt)
        },
        limits
    })
}

export const uploadImage = createMulter(["png", "jpg", "jpeg"], multer.diskStorage({
    destination: 'images',  
    filename: (req, file, cb) => cb(null, Date.now() + `.${file.mimetype.split('/').slice(-1)}`)
}));

export const csvUpload = createMulter(['csv'], multer.memoryStorage());

