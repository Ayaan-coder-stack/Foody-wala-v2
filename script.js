const mainEl = document.getElementById("main");

// Main code starts here
const apiKey = "https://dummyjson.com/recipes";
const apiHandler = async () => {
  try {
    const apiFetch = await fetch(apiKey);
    const jsonData = await apiFetch.json();
    console.log(jsonData.recipes);

    const structureData = (rawData) => {
      return rawData?.map((i) => {
        return `<div class="card" style="width: 18rem">
        <img src=${i.image} class="card-img-top" />
        <div class="card-body">
          <h5 class="card-title">${i.name}</h5>
          <p class="card-text">
            ${i.difficulty}
          </p>
        </div>
      </div>`;
      });
    };
    const filterData = (type) => {
      return jsonData.recipes.filter((i) => {
        return i.mealType.includes(type);
      });
    };

    const condition = window.location.href.split("").splice(50).join("");

    if (condition == "index.html") {
      mainEl.innerHTML = structureData(jsonData.recipes);
    } else if (condition == "bkft.html") {
      mainEl.innerHTML = structureData(filterData("Breakfast"));
    } else if (condition == "lunch.html") {
      mainEl.innerHTML = structureData(filterData("Lunch"));
    } else if (condition == "dinner.html") {
      mainEl.innerHTML = structureData(filterData("Dinner"));
    }
  } catch (err) {
    console.log(err);
  }
};

// Main code ends there

apiHandler();
