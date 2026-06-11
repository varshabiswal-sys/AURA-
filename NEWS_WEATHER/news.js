const NEWS_URL =
"https://gnews.io/api/v4/search";


const API_KEY =
"7e92721d5afdcafbea65c6f77204ad98";




// selecting HTML elements


let category =
document.querySelector("#category");


let newsButton =
document.querySelector("#btn");


let newsResult =
document.querySelector("#result");






// button click


newsButton.addEventListener(
"click",
function(){


    getNews();


}

);








async function getNews(){



    let selectedCategory =
    category.value;




    newsResult.innerHTML =
    "Loading news...";






    let response =
    await fetch(

`${NEWS_URL}?q=${selectedCategory}&lang=en&max=5&apikey=${API_KEY}`

    );







    let newsData =
    await response.json();





    console.log(newsData);








    // error handling


    if(!newsData.articles){



        newsResult.innerHTML =
        "Unable to load news";



        return;


    }









    let allNews =
    "";








    newsData.articles.forEach(


        function(article){





            allNews += `



            <div>




            <img
            src="${article.image}"
            width="200"
            >





            <h2>

            ${article.title}

            </h2>







            <p>

            ${article.description}

            </p>








            <p>

            Source :

            ${article.source.name}

            </p>








            <p>

            Published :

            ${article.publishedAt}

            </p>









            <a

            href="${article.url}"

            target="_blank"

            >


            Read Full News


            </a>






            <hr>






            </div>



            `;






        }


    );







    newsResult.innerHTML =
    allNews;





}