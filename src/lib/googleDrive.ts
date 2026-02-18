import { google } from "googleapis";
import path from "path";
import fs from "fs";

const auth = new google.auth.GoogleAuth({
  keyFile: path.join(__dirname, "../../" + process.env.GOOGLE_SERVICE_ACCOUNT),
  scopes: ["https://www.googleapis.com/auth/drive"],
});

const drive = google.drive({
  version: "v3",
  auth,
});

export const uploadToDrive = async (filePath: string, fileName: string) => {
  const response = await drive.files.create({
    requestBody: {
      name: fileName,
      parents: [process.env.GOOGLE_DRIVE_FOLDER_ID!],
    },
    media: {
      mimeType: "application/octet-stream",
      body: fs.createReadStream(filePath),
    },
    fields: "id, webViewLink, webContentLink",
  });

  // 🔥 Make file public
  await drive.permissions.create({
    fileId: response.data.id!,
    requestBody: {
      role: "reader",
      type: "anyone",
    },
  });

  fs.unlinkSync(filePath);

  return response.data;
};

export const deleteFromDrive = async (fileId: string) => {
  await drive.files.delete({
    fileId,
  });
};
