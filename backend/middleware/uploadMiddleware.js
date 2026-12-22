import multer from "multer";//Incoming files receive karta hai.

const storage = multer.memoryStorage();//Image ko temporarily RAM mein buffer ke form mein rakhta hai.

const upload = multer({
    storage: storage,
    limits: {
        fileSize: 5 * 1024 * 1024 //Maximum image size 5 MB rakhi hai.
    }
});

export default upload;