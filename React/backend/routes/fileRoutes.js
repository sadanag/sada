// // routes/fileRoutes.js
// import { Router } from "express";
// import mongoose from "mongoose";

// const router = Router();
// const conn = mongoose.connection;

// router.get("/file/:id", async (req, res) => {
//   try {
//     const bucket = new mongoose.mongo.GridFSBucket(conn.db, {
//       bucketName: "attendancePhotos",
//     });

//     const _id = new mongoose.Types.ObjectId(req.params.id);
//     bucket.openDownloadStream(_id).pipe(res);
//   } catch (err) {
//     res.status(404).json({ message: "File not found" });
//   }
// });

// export default router;




import { Router } from "express";
import mongoose from "mongoose";

const router = Router();

router.get("/file/:id", async (req, res) => {
  try {
    const bucket = new mongoose.mongo.GridFSBucket(mongoose.connection.db, {
      bucketName: "attendancePhotos",
    });

    const _id = new mongoose.Types.ObjectId(req.params.id);
    bucket.openDownloadStream(_id).pipe(res);
  } catch {
    res.status(404).json({ message: "File not found" });
  }
});

export default router;
