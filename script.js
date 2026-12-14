const user = {
    name:"Behruz",
    age:13 ,
    from:{
        country:"Uzbekistan" ,
        city:"Toshkent" ,
        district:"Toshkent tumani" ,
        neighborhood:"Sarke MFY" ,
        street:"Sarke kochasi" ,
        geo:{
            lat:[41.4599127] ,
            lon:[69.3941038] 
        }
    }
}
console.log("Salom sening isming " + user.name , " Sening yoshing " + user.age , " sening yashash davlating " + user.from.country , " sening shaharing " + user.from.city , " sening tumaning " + user.from.district , " Sening mahalang " + user.from.neighborhood , " sening kochang " + user.from.street , "sening yashash manziling " + user.from.geo.lat + user.from.geo.lon);
