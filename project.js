let movies=[

{
    name:"Mirai",
    poster:"https://i.pinimg.com/736x/9f/bf/10/9fbf1079abd46477ea1517b8cf0ac9eb.jpg",
    rating:9.0,
    desc:"Teja Sajja,Rithika Nayak,Manchu Manoj",
    trailer:"https://www.youtu.be/ggJg6CcKtZE?si=2B7z-aCoFhZXWeMB"
},
{
    name:"OG",
    poster:"https://m.media-amazon.com/images/M/MV5BZTYzYjc2NzEtZmRhMS00MmQ1LTk2NmEtMWNiODY4NGY1M2M2XkEyXkFqcGc@._V1_.jpg",
    rating:9.3,
    desc:"Pawan Kalyan,Priyanka Mohan,Imran Hashmi",
    trailer:"https://youtu.be/_8J8LwoVH_0?si=ZcdK4KctkWozXphg"
},
{
    name:"Coolie",
    poster:"https://m.media-amazon.com/images/M/MV5BOTYwYzYxMWYtZmI4MS00ZGRhLWEyMGEtZTdiODc3YjAyNDE0XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    rating:8.7,
    desc:"Rajnikanth,Shruthi Hasan,Nagarjuna",
    trailer:"https://www.youtube.com/embed/l8qlUDRSaTU?si=kMFT5uwsTJW80iSK"
},
{
    name:"Rajasaab",
    poster:"https://aniportalimages.s3.amazonaws.com/media/details/ANI-20241021114625.jpeg",
    rating:8.9,
    desc:"Prabhas,Nidhi Agarwal,Sanjay Dutt",
    trailer:"https://youtu.be/hJdlhSy5bi0?si=0cqTYcUSZRE9MbKO"
},
{
    name:"Superman",
    poster:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6k-MmtpIpwLo7yhta91hL425YHNzo2fQgaQ&s",
    rating:9.5,
    desc:"David Corenswet,Rachel Brosnahan,Nicholas Hoult",
    trailer:"https://youtu.be/O6Qjf4efvvc?si=jysLUNwvBBRiD0Lk"
},
{
    name:"Game Changer",
    poster:"https://assets-in.bmscdn.com/iedb/movies/images/mobile/thumbnail/xlarge/game-changer-et00311772-1731311322.jpg",
    rating:8.8,
    desc:"Ram Charan,Kiara Advani,Surya",
    trailer:"https://youtu.be/zHiKFSBO_JE?si=t10RuHvxgP0Xb9jL"
},
{
    name:"F1",
    poster:"https://lh5.googleusercontent.com/proxy/ypeLtGWcXoGM9D-ZtQo8mO4Wa-eJf1nbgr6fLKviCiQi49oJirSEIBBpmJ20U4cQp1eV2f9dogZP9hyD77IS5zaar-JAWSw",
    rating:8.7,
    desc:"Brad Pitt, Kerry Condon,Damson Idris",
    trailer:"https://youtu.be/8yh9BPUBbbQ?si=W8sFyFJTxVVDUM7a"
},
{
    name:"Kantara",
    poster:"https://i.pinimg.com/736x/94/6b/3c/946b3c17f5b06a6418d03c92288318da.jpg",
    rating:8.3,
    desc:"Rishab Shetty,Rukmini,Gulshan Devaiah",
    trailer:"https://youtu.be/axBF-4nNZ3s?si=ez-l6-9QH18tQYKW"
},



];


function searchMovie()
{
  let movieName= document.getElementById('search').value;
//   console.log(movieName);

  if(movieName!==""){
    
    let result= movies.filter(function(movie){
    return movie.name.toUpperCase().includes(movieName.toUpperCase())
  })

        displayMovie(result);


  }

  else{
    displayMovie(movies);
  }

}

function displayMovie(data){

let htmltext=``;

for(let i=0;i<data.length;i++){
    htmltext=htmltext+`
    
    <div class="movie">
        <div class="overlay">
            <div class=""video">

               

            </div>
            
            <div class="Details">

                <h1>${data[i].name}</h1>
                <h2>${data[i].rating}</h2>
                <p class="descr" >${data[i].desc}</p>
                
                

            </div>
        </div>
        
        <img class="poster" src="${data[i].poster}" alt="Poster">
    </div>
    `
}
console.log(htmltext);
document.getElementById("movies").innerHTML=htmltext;

    
}
 displayMovie(movies);

// function display(){
//     let htmltext=`
//     <div class="movie">
//             <div class="overlay">
//                 <div class="video">

//                 </div>
//                 <div class="Details">

//                     <h1>OG</h1>
//                     <h2>IMDB:7.8</h2>
//                     <p>Pawan Kalyan,Priyanka Mohan,Imran Hashmi</p>

//                 </div>
//             </div>
//             <img class="poster" src="https://m.media-amazon.com/images/M/MV5BZTYzYjc2NzEtZmRhMS00MmQ1LTk2NmEtMWNiODY4NGY1M2M2XkEyXkFqcGc@._V1_.jpg" alt="Poster">
//         </div>
//     `;
//     document.getElementById("movies").innerHTML=htmltext;
// }

//     let movie= document.createElement("div");
//     movie.classList.add("movie");

//     let overlay= document.createElement("div");
//     overlay.classList.add("overlay");

//     movie.appendChild(overlay);

//     console.log(movie,overlay) ;
    

