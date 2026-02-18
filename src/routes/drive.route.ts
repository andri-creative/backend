import { Router } from "express";
import multer from "multer";
import prisma from "../lib/prisma";
import { uploadToDrive, deleteFromDrive } from "../lib/googleDrive";

const router = Router();

const upload = multer({ dest: "uploads/" });

/**
 * Upload File
 */
router.post("/", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const driveFile = await uploadToDrive(
      req.file.path,
      req.file.originalname
    );

    const saved = await prisma.driveFile.create({
      data: {
        fileName: req.file.originalname,
        fileId: driveFile.id!,
        webViewLink: driveFile.webViewLink!,
        downloadUrl: driveFile.webContentLink,
        mimeType: req.file.mimetype,
        size: req.file.size,
      },
    });

    res.json({
      message: "Upload success 🚀",
      data: saved,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Upload failed" });
  }
});

/**
 * Get All Files
 */
router.get("/", async (req, res) => {
  const files = await prisma.driveFile.findMany({
    orderBy: { createdAt: "desc" },
  });

  res.json(files);
});

/**
 * Delete File
 */
router.delete("/:id", async (req, res) => {
  try {
    const file = await prisma.driveFile.findUnique({
      where: { id: req.params.id },
    });

    if (!file) {
      return res.status(404).json({ message: "File not found" });
    }

    await deleteFromDrive(file.fileId);

    await prisma.driveFile.delete({
      where: { id: req.params.id },
    });

    res.json({ message: "File deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Delete failed" });
  }
});

export default router;
