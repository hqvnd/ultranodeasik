require('dotenv').config()
const express = require('express')
const axios = require('axios')
const path = require('path')

const app = express()
app.use(express.static('public'))

app.get('/api/user', async (req, res) => {
  try {
    // 1️⃣ Random User
    const userRes = await axios.get('https://randomuser.me/api/')
    const user = userRes.data.results[0]

    const userData = {
      firstName: user.name.first,
      lastName: user.name.last,
      gender: user.gender,
      age: user.dob.age,
      dob: user.dob.date.split('T')[0],
      picture: user.picture.large,
      city: user.location.city,
      country: user.location.country,
      address: `${user.location.street.name}, ${user.location.street.number}`
    }

    // 2️⃣ REST Countries
    const countryRes = await axios.get(
      `https://restcountries.com/v3.1/name/${userData.country}?fullText=true`
    )

    const country = countryRes.data[0]
    const currencyCode = Object.keys(country.currencies || {})[0]

    const countryData = {
      name: country.name.common,
      capital: country.capital?.[0] || 'N/A',
      languages: country.languages
        ? Object.values(country.languages).join(', ')
        : 'N/A',
      currency: currencyCode,
      flag: country.flags.png
    }

    // 3️⃣ Exchange Rate
    let rates = {}
    if (currencyCode) {
      const rateRes = await axios.get(
        `https://v6.exchangerate-api.com/v6/${process.env.EXCHANGE_API_KEY}/latest/${currencyCode}`
      )

      rates = {
        USD: rateRes.data.conversion_rates.USD,
        KZT: rateRes.data.conversion_rates.KZT
      }
    }

    // 4️⃣ News API
    const newsRes = await axios.get(
      `https://newsapi.org/v2/everything?q=${userData.country}&language=en&pageSize=5&apiKey=${process.env.NEWS_API_KEY}`
    )

    const news = newsRes.data.articles.map(article => ({
      title: article.title,
      description: article.description,
      image: article.urlToImage,
      url: article.url
    }))

    // ✅ Clean response to frontend
    res.json({
      user: userData,
      country: countryData,
      exchange: rates,
      news
    })
  } catch (error) {
    console.error(error.message)
    res.status(500).json({ error: 'Server error' })
  }
})

app.listen(3000, () =>
  console.log('Server running on http://localhost:3000')
)
