const form = document.getElementById("search-form");

form.addEventListener("submit", async function (e) {
  e.preventDefault(); // Prevent form submission
  const searchTermInput = form.elements.query;
  const config = {
    params: {
      q: searchTermInput.value,
    },
  };

  const res = await axios.get("https://api.tvmaze.com/search/shows", config);
  makeImages(res.data); // Pass the entire data array to makeImages
  searchTermInput.value = ""; // Clear the input field
});

const makeImages = (results) => {
  // Accept the entire results array
  for (let result of results) {
    const img = document.createElement("img");
    img.src = result.show.image.medium; // res.data is now results
    document.body.appendChild(img);
  }
};
