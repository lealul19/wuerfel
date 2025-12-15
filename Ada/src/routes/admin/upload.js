import fs from 'fs';
import path from 'path';
import multiparty from 'multiparty';

export const POST = async ({ request }) => {
  const form = new multiparty.Form();

  return new Promise((resolve, reject) => {
    form.parse(request, (err, fields, files) => {
      if (err) reject(err);
      const file = files.file[0];
      const dest = path.join('static/uploads', file.originalFilename);
      fs.copyFileSync(file.path, dest);
      resolve(new Response(JSON.stringify({ success: true, file: `/uploads/${file.originalFilename}` })));
    });
  });
};
