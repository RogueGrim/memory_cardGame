class Image{
    constructor(id,url){
        this.id = id
        this.url = url
    }
}
//function to fetch gifs Asynchronously 
async function getImages() {
    try{
        const url = 'https://api.giphy.com/v1/gifs/search?api_key=IFL6SLWI6ka2mtyR1V6Wvx0sF2g3Gcbv&q=Actors&limit=20&offset=0&rating=g&lang=en&bundle=messaging_non_clips'
        const res = await fetch(url)
        if(!res.ok) throw new Error(`HTTP Error! Status: ${res.status}`)
        
        const data = await res.json() // convert response to json
        const images =  data.data.map((gif,i)=>new Image(i,gif.images.original.url)) // returns a array with image objects
        console.log(data)
        return images
    }catch(err){
        console.log('Failed to fetch Images', err)
        return []
    }
}

export { getImages }