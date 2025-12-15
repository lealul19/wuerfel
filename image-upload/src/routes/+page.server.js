import { error } from "@sveltejs/kit";
import { put } from "@vercel/blob";
import { BLOB_READ_WRITE_TOKEN } from "$env/static/private";
 
export const actions = {
 
    upload: async ({request}) => {
        const formData = await request.formData();
        const uploadedImage = formData.get("image");
        console.log(uploadedImage);
 
        if (!uploadedImage) {
            throw error(400, { message: "No file to upload." });
          }
 
          const { url } = await put('Image-Upload/' + uploadedImage.name, uploadedImage, { access: "public", token:BLOB_READ_WRITE_TOKEN });
          return { uploaded: url };
     
 
    }
}