

export const fielFilter = (req: Express.Request, file: Express.Multer.File, callback: Function ) => {

  // validates that file exist the false in cb is to not accept the file
  if (!file) return callback(new Error('File is empty'), false);

  const fileExtension = file.mimetype.split('/')[1];
  const validExtensions = ['jpg','jpeg','png','gif'];

  if (validExtensions.includes(fileExtension)) {
    // her the true in cb is to accept the file
    return callback(null, true)
  }

  callback(null, false);

}