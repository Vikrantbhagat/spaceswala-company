import sellProperty from "../models/sellProperties.js"
import cloudinary from "../config/cloudinary.js"

// Convert buffer to base64 string
const bufferToDataUri = (fileBuffer) => {
    return `data:${fileBuffer.mimetype};base64,${fileBuffer.buffer.toString("base64")}`;
};

export const createProperty = async (req, res) => {
    const { title, location, price, owner, email, phone, amenities, image, description, type, propertystatus, area } = req.body
    if (!title || !location || !price || !owner ||  !email || !phone || !amenities || !image || !description || !type || !propertystatus || !area) {
        return res.json({success: false, message: `Please enter the details, title: ${title}, location: ${location} price: ${price}, owner: ${owner}, email: ${email}, phone: ${phone}, amenities: ${amenities}, image: ${image}, description: ${description}, type: ${type}, propertystatus: ${propertystatus}`})
    }
    try {
        const uploadedImages = []

        if (req.files && req.files.length > 0) {            
            for (const file of req.files) {
                const base64 = `data:${file.mimetype};base64,${file.buffer.toString("base64")}`
                const uploadedResult = await cloudinary.uploader.upload(base64, {
                    folder: "properties"
                })
                uploadedImages.push(uploadedResult.secure_url)
            }
        }

        const property = new sellProperty({title, amenities, price, location, owner, email, phone, images: uploadedImages, description, type, propertystatus, area})
        await property.save()

        return res.json({success: true, message: "Property added successfully"})
    }
    catch (error) {
        return res.json({success: false, message: error.message})
    }
}