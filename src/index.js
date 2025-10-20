import React, { useState } from "react"; 
import ReactDOM from "react-dom/client";
import "./index.css"

const articleData = [
  { 
    name: "Rehema Shirima",
    title: "Why the Most Powerful Thing YouCan Do Right Now Is Change How You..",
    subtext: "Shake off the indoctrination and seize the viewpoint that leads to prosperity and flourishing",
    photoName: "articles/photo 10.png",
    profilePhoto: "profiles/rehema Shirima.png",
    like: "icons/Like.png",
    liked: "icons/Liked.png",
    comment: "icons/comment.png",
  },

  { 
    name: "Arlene McCoy",
    title: "Why the Most Powerful Thing YouCan Do Right Now Is Change How You..",
    subtext: "Shake off the indoctrination and seize the viewpoint that leads to prosperity and flourishing",
    photoName: "articles/photo 12.png",
    profilePhoto: "profiles/arlene McCoy.png",
    like: "icons/Like.png",
    liked: "icons/Liked.png",
    comment: "icons/comment.png",
  },
  
  { 
    name: "Laura Smile",
    title: "Why the Most Powerful Thing YouCan Do Right Now Is Change How You..",
    subtext: "Shake off the indoctrination and seize the viewpoint that leads to prosperity and flourishing",
    photoName: "articles/photo 11.png",
    profilePhoto: "profiles/laura Smile.png",
    like: "icons/Like.png",
    liked: "icons/Liked.png",
    comment: "icons/comment.png",
  },

  { 
    name: "Diane Russel",
    title: "Why the Most Powerful Thing YouCan Do Right Now Is Change How You..",
    subtext: "Shake off the indoctrination and seize the viewpoint that leads to prosperity and flourishing",
    photoName: "articles/photo 10.png",
    profilePhoto: "profiles/diane Rusel.png",
    like: "icons/Like.png",
    liked: "icons/Liked.png",
    comment: "icons/comment.png",
  },

  { 
    name: "Ronald Richard",
    title: "Why the Most Powerful Thing YouCan Do Right Now Is Change How You..",
    subtext: "Shake off the indoctrination and seize the viewpoint that leads to prosperity and flourishing",
    photoName: "articles/photo 9.png",
    profilePhoto: "profiles/ronald Richard.png",
    like: "icons/Like.png",
    liked: "icons/Liked.png",
    comment: "icons/comment.png",
  },

  { 
    name: "Robert Fox",
    title: "Why the Most Powerful Thing YouCan Do Right Now Is Change How You..",
    subtext: "Shake off the indoctrination and seize the viewpoint that leads to prosperity and flourishing",
    photoName: "articles/photo 8.png",
    profilePhoto: "profiles/robert Fox.png",
    like: "icons/Like.png",
    liked: "icons/Liked.png",
    comment: "icons/comment.png",
  },

  { 
    name: "Jeny Wilson",
    title: "Why the Most Powerful Thing YouCan Do Right Now Is Change How You..",
    subtext: "Shake off the indoctrination and seize the viewpoint that leads to prosperity and flourishing",
    photoName: "articles/photo 7.png",
    profilePhoto: "profiles/jeny Wilson.png",
    like: "icons/Like.png",
    liked: "icons/Liked.png",
    comment: "icons/comment.png",
  },

  { 
    name: "Courtney Henry",
    title: "Why the Most Powerful Thing YouCan Do Right Now Is Change How You..",
    subtext: "Shake off the indoctrination and seize the viewpoint that leads to prosperity and flourishing",
    photoName: "articles/photo 6.png",
    profilePhoto: "profiles/courtney Henry.png",
    like: "icons/Like.png",
    liked: "icons/Liked.png",
    comment: "icons/comment.png",
  },

  { 
    name: "Theresa Webb",
    title: "Why the Most Powerful Thing YouCan Do Right Now Is Change How You..",
    subtext: "Shake off the indoctrination and seize the viewpoint that leads to prosperity and flourishing",
    photoName: "articles/photo 5.png",
    profilePhoto: "profiles/theresa Webb.png",
    like: "icons/Like.png",
    liked: "icons/Liked.png",
    comment: "icons/comment.png",
  },

  { 
    name: "Jacob Jones",
    title: "Why the Most Powerful Thing YouCan Do Right Now Is Change How You..",
    subtext: "Shake off the indoctrination and seize the viewpoint that leads to prosperity and flourishing",
    photoName: "articles/photo 1.png",
    profilePhoto: "profiles/jacob Jones.png",
    like: "icons/Like.png",
    liked: "icons/Liked.png",
    comment: "icons/comment.png",
  },

   { 
    name: "Annete Black",
    title: "Why the Most Powerful Thing YouCan Do Right Now Is Change How You..",
    subtext: "Shake off the indoctrination and seize the viewpoint that leads to prosperity and flourishing",
    photoName: "articles/photo 2.png",
    profilePhoto: "profiles/annete Black.png",
    like: "icons/Like.png",
    liked: "icons/Liked.png",
    comment: "icons/comment.png",
  },

   { 
    name: "Guy Hawkins",
    title: "Why the Most Powerful Thing YouCan Do Right Now Is Change How You..",
    subtext: "Shake off the indoctrination and seize the viewpoint that leads to prosperity and flourishing",
    photoName: "articles/photo 3.png",
    profilePhoto: "profiles/guy Hawkins.png",
    like: "icons/Like.png",
    liked: "icons/Liked.png",
    comment: "icons/comment.png",
  },

   { 
    name: "Joy Cole",
    title: "Why the Most Powerful Thing YouCan Do Right Now Is Change How You..",
    subtext: "Shake off the indoctrination and seize the viewpoint that leads to prosperity and flourishing",
    photoName: "articles/photo 4.png",
    profilePhoto: "profiles/joy Cole.png",
    like: "icons/Like.png",
    liked: "icons/Liked.png",
    comment: "icons/comment.png",
  },
];


const menuData = [

 {
    navigation: "Home",
    icon: "icons/home-01.png",
  },


  {
    navigation: "Opportunities",
    icon: "icons/opportunity.png",
  },

   {
    navigation: "Wallet",
    icon: "icons/wallet-02.png",
  },

  {
    navigation: "Library",
    icon: "icons/bookmark-02.png",
  },

   {
    navigation: "Account",
    icon: "icons/user.png",
  },

];

function App () {
  return(
    <div className="app">
        <Header/>
        <Mainpart/>
    </div>
  )
}

function Header () {
  return(
     <header className="header">
       <div className="logo">
          <img src="logo/rifaly logo.png" alt="rifaly logo"></img>
       </div>
       <div className="navibar">
           <ul className="navibars">
              <li className="Publisher">Publisher</li>
              <li className="Busines">Business</li>
              <li className="Podcaster">Podcaster</li>
              <li className="Author">Author</li>
           </ul>
       </div>

         <div className="userprofile">
            <img className="profilephoto" src="profiles/rehema Shirima.png" alt="articlefoto"></img>
            <p className="username">Rehema Shirima</p>
         </div>

     </header>
  )
}


function Mainpart (){
  return(
    <div className="mainpart">
     <Sidebar/>
     <Articles/> 
    </div>
  )
}

function Article({ articleObj}){
console.log(articleObj)
return (
      <div className="article"> 
            <Profile articleObj={articleObj}/>
            <div className="textimage">
            <div className="texts">
               <h3 className="title">{articleObj.title}</h3>
               <p className="subtext">{articleObj.subtext}</p>
            </div>
            <div className="articleimage">
                <img className="picha" src={articleObj.photoName} alt="pizzabana"></img>
            </div>
      </div>
            <div className="reaction">
              <Reactions articleObj={articleObj}/>
            </div>
    </div>
 );
}

function Profile ({articleObj}){
return (
    <div className="profail">
          <img className="profile" src={articleObj.profilePhoto} alt="articlefoto"></img>
          <p className="name">{articleObj.name}</p>
    </div>
  )
}

function Articles() {
  return (
  <main>
         <ul className="articles">
            {articleData.map((article) => ( 
            <Article articleObj={article} key={article.name}/>
            ))}
         </ul>
  </main>
  );
}

function Reactions ({articleObj}) {
  return(
   <div className="reactions">
      <p>23 Jul,</p>
      <Like articleObj={articleObj}/>
      <Comment articleObj={articleObj}/>
   </div>
  );
}

function Like ({articleObj}){
  const [liked, setLiked] = useState(false);

  return(
    <div className="liked" onClick={() =>setLiked(!liked)}>
       <div className="like">
          <div className="Likeicon">
          <img className="laikon" src={liked? "/icons.Liked" : articleObj.like} alt="like"></img>
          </div>
         <div className="likes">{liked ? "235" : 234}</div>
   </div>
   </div>
  );
}

function Comment ({articleObj}){
  return(
    <div className="comment">
       <div className="commenticon">
          <img className="comenticon" src={articleObj.comment} alt="comment"></img>
       </div>

       <div className="comments">
        <p className="koments">209</p>
       </div>
    </div>
  );
}


function Navi ({menuObj}) {
  return(
     <div className="menu">
        <img className="icon" src={(menuObj.icon)} alt="icon"></img>
        <p className="menyu">{(menuObj.navigation)}</p>
  </div>
  )
}


function Sidebar () {
  return(
     <ul className="menyuz">
      {menuData.map((menu) => (
        <Navi menuObj={menu} key={menu.navigation}/>
      ))}
     </ul>
  );
}




const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);