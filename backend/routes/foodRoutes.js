import express from 'express';
import path from 'path';
import multer from 'multer';
import {
  getFoods,
  getFoodById,
  createFood,
  updateFood,
  deleteFood,
} from '../controllers/foodController.js';
import { protect } from '../middleware/authMiddleware.js';
import { admin } from '../middleware/adminMiddleware.js';

const router = express.Router();

// Configure Multer Storage for Food Images
const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, 'uploads/food-images/');
  },
  filename(req, file, cb) {
    cb(
      null,
      `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`
    );
  },
});

const fileFilter = (req, file, cb) => {
  const filetypes = /jpe?g|png|webp/;
  const mimetypes = /image\/jpe?g|image\/png|image\/webp/;
  
  const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = mimetypes.test(file.mimetype);

  if (extname && mimetype) {
    cb(null, true);
  } else {
    cb(new Error('Images only (jpg, jpeg, png, webp)!'), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
});

// Routes
router.route('/')
  .get(getFoods)
  .post(protect, admin, upload.single('image'), createFood);

router.route('/:id')
  .get(getFoodById)
  .put(protect, admin, upload.single('image'), updateFood)
  .delete(protect, admin, deleteFood);

export default router;
