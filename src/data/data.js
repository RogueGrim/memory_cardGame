class Image{
    constructor(id,url){
        this.id = id
        this.url = url
    }
}
//function to fetch gifs Asynchronously 
async function getImages() {
    try{
        const key ='qeCIdWKBFMNzM9G09AFOLhzi95DIdDbElu8WOt1Gg7DU2UzlVI849R9w'
        const url = `https://api.pexels.com/v1/search?query=Nature&per_page=20`;
        const res = await fetch(url,{headers:{Authorization:`Bearer ${key}`}})
        const data = await res.json()
        const images = data.photos.map((img,i)=>new Image(i,img.src.portrait))
        return images
    }catch(err){
        console.log('Failed to fetch Images', err)
        return []
    }
}

export { getImages }