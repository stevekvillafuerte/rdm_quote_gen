let person = document.querySelector('#author')
let quotee = document.querySelector("#quote")

fetch(
  "https://raw.githubusercontent.com/devchallenges-io/curriculum/refs/heads/main/3-javascript/challenges/group_1/data/random-quotes.json"
)
  .then((response) => response.json())
  .then((data) => {
    const quotes = data;

    function displayRandomQuote() {
      document.querySelector(".category").innerHTML = "";
      
      const random = quotes[Math.floor(Math.random() * quotes.length)]
      person.textContent =`${random.author}`
      quotee.textContent =`${random.quote}`
      

      for(let i =0;i<random.tags.length;i++){
        let category = document.createElement("p")
        category.textContent = `${random.tags[i]}`
        document.querySelector(".category").appendChild(category)
      }
      
      
    }

    displayRandomQuote();

    document.getElementById("random").addEventListener("click", displayRandomQuote);

    document.getElementById("share").addEventListener("click", () => {
      // Function to copy quote to clipboard
      const text = quotee.textContent;

      navigator.clipboard.writeText(text)
        .then(() => {
        console.log("Copied to clipboard:", text);
        })
        .catch(err => {
          console.error("Failed to copy:", err);
        });
    });
  })
  .catch((error) => {
    console.error("Error fetching quotes:", error);
  });

