import imagekit from '@imagekit/nodejs';
import config from '../config/config.js';

const imagekitInstance = new imagekit({
    privateKey: config.IMAGEKIT_PRIVATE_KEY,
})

export const uploadImage = async ({buffer,fileName}) => {
    const response = await imagekitInstance.files.upload({
        file: await toFile(buffer),
        fileName: fileName,
        folder: 'snitch',
    })
    return response;
}

