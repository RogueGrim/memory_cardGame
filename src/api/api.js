export default async function handler(req, res) {
  const key = 'qeCIdWKBFMNzM9G09AFOLhzi95DIdDbElu8WOt1Gg7DU2UzlVI849R9w'
  const url = 'https://api.pexels.com/v1/search?query=Nature&per_page=20'

  try {
    const response = await fetch(url, {headers: { Authorization: key }})
    const data = await response.text()
    console.log(data)

    res.status(200).json(data)
  } catch (err) {
    res.status(500).json({error:'Failed to fetch from Pexels'} )
  }
}