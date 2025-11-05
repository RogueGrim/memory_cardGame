class Image{
    constructor(id,url){
        this.id = id
        this.url = url
    }
}
//function to fetch gifs Asynchronously 
async function getImages() {
    const key = 'IFL6SLWI6ka2mtyR1V6Wvx0sF2g3Gcbv'
    const url =`https://api.giphy.com/v1/gifs/search?api_key=${key}&q=Nature&limit=20&offset=0&rating=g&lang=en&bundle=messaging_non_clips`
    const res = await fetch(url)
    const data = await res.json()
    const images = data.data.map((img,i)=>new Image(i,img.images.fixed_height.url))
    return images
}

export { getImages }