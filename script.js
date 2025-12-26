let searchInput = document.getElementById("searchInput");
let loading = document.getElementById("loading");
let searchResults = document.getElementById("searchResults");

const fetchData = async (bikeName) => {
    
    loading.style.display = "block";
    searchResults.innerHTML= "";
    
    try{
        const response = await fetch(`https://apis.ccbp.in/city-bikes?bike_name=${bikeName}`);
        
        if (!response.ok) {
            throw new Error ("Failed to fetch data");
        }
        const data = await response.json();
        
        loading.style.display = "none";
        
        if(data.length > 0) {
            data.forEach(bike => {
                const bikeElement = document.createElement("div");
                bikeElement.classList.add('card', 'mb-3');
                bikeElement.innerHTML = `
                <div class= "card-body">
                    <h5 class= "card-title">${bike.bike_name}</h5>
                    <p class= "card-text">City: $(bike.city</p>
                </div>
            `;
            searchResults.appendChild(bikeElement);
            
            });
        } else {
            searchResults.innerHTML = '<p> No bikes found.</p>';
        }
    } catch (error) {
        loading.style.display= "none";
        searchResults.innerHTML = "<p>Error fetching data. Please try again.</p>";
    }
};

    searchInput.addEventListener("keydown", (e) => {
        if(e.key === "Enter"){
            const bikeName = searchInput.value.trim();
            if(bikeName) {
                fetchData(bikeName);
            }
        }
        
        window.addEventListener("load", () => {
            const bikeName = searchInput.value.trim();
            if(bikeName) {
                fetchData(bikeName);
                
            }
        });
        
        
        
        
        
        
    });