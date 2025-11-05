import { createClient } from "pexels"

class Image{
    constructor(id,url){
        this.id = id
        this.url = url
    }
}
//function to fetch gifs Asynchronously 
async function getImages() {
    try{
        const client = createClient('qeCIdWKBFMNzM9G09AFOLhzi95DIdDbElu8WOt1Gg7DU2UzlVI849R9w')
        const query = 'Nature'
        const data = await client.photos.search({query,per_page:20})
        const images = data.photos.map((img,i)=>new Image(i,img.src.portrait))
        return images
    }catch(err){
        console.log('Failed to fetch Images', err)
        return []
    }
}

export { getImages }