const tentangku=[
    {
        image:"img/fotoku.jpg",
        title:"About Me",
        deskripsi:"HALLO!! Nama saya MUHAMMAD JIBRIL, Saya dari DI Yogyakarta. Saya adalah seorang pelajar di SMA IT HSI IDN yang memiliki minat besar di bidang teknologi, desain, dan pengembangan web. Selain belajar akademik, saya juga aktif mengasah keterampilan dalam desain grafis dan pemograman, Saya senang belajar hal-hal baru seperti desain grafis, pengembangan web, dan editing video. Cita-cita saya adalah menjadi seorang desainer profesional dan programmer yang mampu menciptakan karya bermanfaat."
                
    }         
];

const aboutt=document.getElementById("AboutMe");

for(let i = 0; i<tentangku.length; i++){
    let tentang=tentangku[i]

    let card=document.createElement("div");

    let image=document.createElement("img");
    image.src=tentang.image;
    image.className="my-image";

    let title=document.createElement("h2");
    title.textContent=tentang.title;
    title.className="judul-2";

    let deskripsi=document.createElement("p");
    deskripsi.textContent=tentang.deskripsi;
    deskripsi.className="text";

    aboutt.appendChild(image)
    card.appendChild(title)
    card.appendChild(deskripsi)
    aboutt.appendChild(card)
}

const skillku=[
    {
       title1:"My Skills",
       title2:"what I Have Learned ?",
       title3:"HTML",
       Image:"img/HTML-logo.png",
       deskripsi:"I have been studying HTML for quite some time and I would probably consider my skills solid.",
    },
    {
        title3:"CSS",
        image:"img/CSS-logo.png",
        deskripsi:"I have been learning CSS for quite a long time and enjoy building responsive layouts.",
    },
    {
        title3:"JavaScript",
        image:"img/JS-logo.png",
        deskripsi:"I can already code using JavaScript—creating interactive web pages even though I may still be less familiar with it.",
    }
];

const skill=document.getElementById("Skills");

for(let i = 0; i<skillku.length; i++){
    let skill=skillku[i]

    let judul1=document.createElement("h2");
    judul1.textContent=skill.title1;
    judul1.className="judul-2";

    let judul2=document.createElement("h3");
    judul2.textContent=skill.title2;
    judul2.className="judul-second";

    let card=document.createElement("div");

    let image=document.createElement("img");
    image.src=skill.image;
    image.className="img/HTML-logo.png";

    let deskripsi=document.createElement("p");
    deskripsi.textContent=skill.deskripsi;

    skill.appendChild(judul-2)
    skill.appendChild(judul-second)
    skill.appendChild()
}