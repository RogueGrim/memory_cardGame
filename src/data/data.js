class Image{
    constructor(id,url){
        this.id = id
        this.url = url
    }
}
//function to fetch gifs Asynchronously 
async function getImages() {
    const res = await fetch('./api/api.js')
    const data = await res.json()
    const images = data.photos.map((img,i)=>new Image(i,img.src.portrait))
    return images
}

export { getImages }