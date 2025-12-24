document.getElementById('loadUser').addEventListener('click', async () => {
  const res = await fetch('/api/user')
  const data = await res.json()

  const content = document.getElementById('content')

  content.innerHTML = `
    <div class="card">
        <img src="${data.user.picture}">
        <h2>${data.user.firstName} ${data.user.lastName}</h2>
        <p><strong>Gender:</strong> ${data.user.gender}</p>
        <p><strong>Age:</strong> ${data.user.age}</p>
        <p><strong>DOB:</strong> ${data.user.dob}</p>
        <p><strong>City:</strong> ${data.user.city}</p>
        <p><strong>Country:</strong> ${data.user.country}</p>
        <p><strong>Address:</strong> ${data.user.address}</p>
    </div>

    <div class="card">
        <img class="flag" src="${data.country.flag}">
        <h3>${data.country.name}</h3>
        <p><strong>Capital:</strong> ${data.country.capital}</p>
        <p><strong>Languages:</strong> ${data.country.languages}</p>
        <p><strong>Currency:</strong> ${data.country.currency}</p>
        <p>1 ${data.country.currency} = ${data.exchange.USD} USD</p>
        <p>1 ${data.country.currency} = ${data.exchange.KZT} KZT</p>
    </div>

    <div class="news">
        ${data.news.map(n => `
        <div class="card">
            ${n.image ? `<img src="${n.image}">` : ''}
            <h4>${n.title}</h4>
            <p>${n.description || ''}</p>
            <a href="${n.url}" target="_blank">Read full article</a>
        </div>
        `).join('')}
    </div>
  `
})
