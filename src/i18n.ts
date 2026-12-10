export type Lang = "en" | "tr";
export const t: Record<Lang, any> = {
  en: {
    nav: ["About", "Projects", "Contact"], role: "Game Programmer",
    intro: "I build gameplay systems, multiplayer games in Unreal Engine 5 with C++ and Unity with C#. From Istanbul, based in Warsaw, and looking for an internship.",
    seeProjects: "See my projects", getInTouch: "Get in touch",
    skills: ["C++", "C#", "Unreal Engine 5", "Unity", "Blueprints", "Multiplayer", "Gameplay and AI", "FMOD", "Git", "Blender", "3D printing", "Arduino"],
    featured: "Featured projects", viewAll: "View all projects",
    storyH: "How I got here",
    story: [["Age 8", "My cousin introduced me to WarRock, an online FPS. I have been playing games ever since."], ["University", "I chose computer science engineering because I wanted to make games."], ["Now", "I study game programming at FutureGames in Warsaw and build gameplay, AI and multiplayer systems in Unreal Engine 5."], ["Next", "I am looking for an internship where I can keep learning and ship real games."]],
    games: "Favorites: Metro, Call of Duty, GTA and RDR2.",
    offH: "Off the clock",
    off: "I scuba dive (2-star licence), freedive with a harpoon, windsurf, wave surf and sail, and I have skied since I was three. I also like making things: 3D printing, Arduino and soldering projects, Blender and FreeCAD. I built my own sim racing rig with force-feedback steering, a gearshift and pedals.",
    contactH: "Get in touch", contactP: "I am looking for an internship. Send me a message or take a look at my CV.", cv: "Download CV",
    projectsH: "Projects", builtH: "What I built", techH: "Tech", play: "View on itch.io", back: "All projects",
    soon: "Screenshots and more details are coming soon.", footer: "Built with Astro and hosted on Cloudflare."
  },
  tr: {
    nav: ["Hakkımda", "Projeler", "İletişim"], role: "Oyun Programcısı",
    intro: "Unreal Engine 5 (C++) ve Unity (C#) ile oynanış sistemleri ve çok oyunculu oyunlar geliştiriyorum. İstanbul'danım, Varşova'da yaşıyorum ve staj arıyorum.",
    seeProjects: "Projelerimi gör", getInTouch: "İletişime geç",
    skills: ["C++", "C#", "Unreal Engine 5", "Unity", "Blueprints", "Multiplayer", "Oynanış ve yapay zekâ", "FMOD", "Git", "Blender", "3D baskı", "Arduino"],
    featured: "Öne çıkan projeler", viewAll: "Tüm projeleri gör",
    storyH: "Buraya nasıl geldim",
    story: [["8 yaşında", "Kuzenim sayesinde online FPS oyunu WarRock ile tanıştım. O günden beri oyun oynuyorum."], ["Üniversite", "Oyun yapmak istediğim için bilgisayar mühendisliğini seçtim."], ["Şimdi", "Varşova'da FutureGames'te oyun programlama okuyorum; Unreal Engine 5 ile oynanış, yapay zekâ ve çok oyunculu sistemler geliştiriyorum."], ["Sırada", "Öğrenmeye devam edebileceğim ve gerçek oyunlar çıkarabileceğim bir staj arıyorum."]],
    games: "Favorilerim: Metro, Call of Duty, GTA ve RDR2.",
    offH: "Mesai dışı",
    off: "Tüplü dalış yapıyorum (2 yıldız belgem var), zıpkınla serbest dalış yapıyorum, windsurf, dalga sörfü ve yelken yapıyorum; üç yaşımdan beri de kayak yapıyorum. Bir şeyler üretmeyi de seviyorum: 3D baskı, Arduino ve lehim projeleri, Blender ve FreeCAD. Force feedback direksiyonlu, vitesli ve pedallı kendi sim racing setimi yaptım.",
    contactH: "İletişim", contactP: "Staj arıyorum. Bana yazabilir veya CV'me göz atabilirsin.", cv: "CV'yi indir",
    projectsH: "Projeler", builtH: "Ne yaptım", techH: "Teknolojiler", play: "itch.io'da gör", back: "Tüm projeler",
    soon: "Ekran görüntüleri ve daha fazla ayrıntı yakında.", footer: "Astro ile yapıldı, Cloudflare üzerinde yayınlanıyor."
  }
};
Object.assign(t.en, { builtH: "My role and contributions", eduH: "Education", certH: "Certifications", viewCert: "View certificate", resultH: "Result", enNote: "" });
Object.assign(t.tr, { builtH: "Rolüm ve katkılarım", eduH: "Eğitim", certH: "Sertifikalar", viewCert: "Sertifikayı gör", resultH: "Sonuç", enNote: "Proje ayrıntıları İngilizce olarak verilmiştir." });
export const edu = [
  { name: "Game Development Program", school: "Futuregames", years: { en: "2025 – 2027 (2.5-year program)", tr: "2025 – 2027 (2,5 yıllık program)" } },
  { name: "B.S. in Computer Science and Engineering", school: "Işık Üniversitesi", years: { en: "2016 – 2019 (incomplete)", tr: "2016 – 2019 (tamamlanmadı)" } }
];
export const certs = [
  { name: "Complete C# Unity Game Developer 3D", by: "Udemy", when: { en: "March 2024 · 30.5 hours", tr: "Mart 2024 · 30,5 saat" }, url: "https://ude.my/UC-dc02e32d-f7a0-4dab-83f0-b0d96a36b5c0" },
  { name: "Complete C# Unity Game Developer 2D", by: "Udemy", when: { en: "October 2022 · 18.5 hours", tr: "Ekim 2022 · 18,5 saat" }, url: "https://ude.my/UC-1fe5d44b-1de0-459f-866a-916488505b52" }
];
Object.assign(t.en, { contactP: "For internships, collaborations, or just to say hi, here's where you can reach me.", copy: "Copy", copied: "Copied" });
Object.assign(t.tr, { contactP: "Staj, iş birliği ya da sadece merhaba demek için bana buradan ulaşabilirsin.", copy: "Kopyala", copied: "Kopyalandı" });
Object.assign(t.en, { gh: "View on GitHub" });
Object.assign(t.tr, { gh: "GitHub'da gör" });
