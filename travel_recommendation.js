
// Fetch data and store globally
let travelData = {};

// Fetch JSON data
fetch('./travel_recommendation_api.json')
  .then(response => {
    if (!response.ok) {
      throw new Error('Failed to load travel data');
    }
    return response.json();
  })
  .then(data => {
    travelData = data;
    console.log('Data loaded successfully:', data);
  })
  .catch(error => {
    console.error('Error fetching data:', error);
  });

// Function to handle search
function searchRecommendations() {
  const search = document.getElementById('search')
    .value.trim().toLowerCase();

  const resultsDiv = document.getElementById('results');
  resultsDiv.innerHTML = '';

  if (!travelData.countries) {
    resultsDiv.innerHTML = '<p>Travel data is still loading. Please try again.</p>';
    return;
  }

  if (!search) {
    resultsDiv.innerHTML = '<p>Please enter a keyword.</p>';
    return;
  }

  let results = [];

  // Search beaches
  if (['beach', 'beaches'].includes(search)) {
    results = travelData.beaches || [];
  }

  // Search temples
  else if (['temple', 'temples'].includes(search)) {
    results = travelData.temples || [];
  }

  // Search all countries
  else if (['country', 'countries'].includes(search)) {
    results = travelData.countries.flatMap(country =>
      country.cities.map(city => ({
        ...city,
        countryName: country.name
      }))
    );
  }

  // Search a specific country
  else {
    const country = travelData.countries.find(
      c => c.name.toLowerCase() === search
    );

    if (country) {
      results = country.cities.map(city => ({
        ...city,
        countryName: country.name
      }));
    }
  }

  // Display no results message
  if (results.length === 0) {
    resultsDiv.innerHTML =
      `<p>No recommendations found for "${search}". Try beach, temple, country, or a country name.</p>`;
    return;
  }

  // Display recommendations
  results.forEach(place => {
    const card = document.createElement('div');
    card.classList.add('card');

    const image = document.createElement('img');
    image.src = place.imageUrl;
    image.alt = place.name;

    const title = document.createElement('h3');
    title.textContent = place.name;

    const description = document.createElement('p');
    description.textContent = place.description;

    if (place.countryName) {
      const country = document.createElement('p');
      country.textContent = 'Country: ' + place.countryName;
      card.appendChild(country);
    }

    card.appendChild(image);
    card.appendChild(title);
    card.appendChild(description);

    resultsDiv.appendChild(card);
  });
}

// Function to clear results
function clearResults() {
  document.getElementById('search').value = '';
  document.getElementById('results').innerHTML = '';
}
