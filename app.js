const data = [
    // Cahul
    {
        name: "Liceul Teoretic Ion Creanga",
        city: "Cahul",
        address: "bd. Victoriei 4, Cahul, Moldova",
        rating: 3.6,
        image: "images/school.jpg"
    },
    {
        name: "Liceul Teoretic Mihai Eminescu",
        city: "Cahul",
        address: "str. Mihai Eminescu 19, Cahul, Moldova",
        rating: 4.6,
        image: "images/school-1.jpg"
    },
    {
        name: "Liceul Teoretic Ioan Voda",
        city: "Cahul",
        address: "str. Ioan Voda cel Cumplit 34, Cahul, Moldova",
        rating: 4.6,
        image: "images/school-2.jpg"
    },
    {
        name: "Liceul Teoretic Dimitrie Cantemir",
        city: "Cahul",
        address: "str. Dimitrie Cantemir 3, Cahul, Moldova",
        rating: 4.6,
        image: "images/school.jpg"
    },
    {
        name: "Liceul Teoretic Petr Rumeantev",
        city: "Cahul",
        address: "str. Alexei Mateevici 8, Cahul, Moldova",
        rating: 4.6,
        image: "images/school-1.jpg"
    },
    {
        name: "Scoala Primara-Gradinita Alexandru Donici",
        city: "Cahul",
        address: "str. Alexandru Donici 5, Cahul, Moldova",
        rating: 4.6,
        image: "images/school-2.jpg"
    },
    {
        name: "Scoala Primara Alexei Mateevici",
        city: "Cahul",
        address: "str. Alexei Mateevici 14, Cahul, Moldova",
        rating: 4.6,
        image: "images/school.jpg"
    },
    {
        name: "Colegiul Iulia Hasdeu",
        city: "Cahul",
        address: "str. Frunze 72, Cahul, Moldova",
        rating: 4.6,
        image: "images/school-1.jpg"
    },
    {
        name: "Scoala Profesionala nr. 1",
        city: "Cahul",
        address: "str. Stefan cel Mare 69, Cahul, Moldova",
        rating: 4.6,
        image: "images/school-2.jpg"
    },
    {
        name: "Scoala Profesionala nr. 2",
        city: "Cahul",
        address: "str. Dunarii 36, Cahul, Moldova",
        rating: 4.6,
        image: "images/school.jpg"
    },
    {
        name: "Universitatea de Stat Bogdan Petriceicu Hasdeu",
        city: "Cahul",
        address: "str. Independentei 1, Cahul, Moldova",
        rating: 4.6,
        image: "images/school-1.jpg"
    },
    // Comrat
    {
        name: "Liceul Teoretic Mihai Eminescu",
        city: "Comrat",
        address: "str. Tretiacov 36, Comrat, Moldova",
        image: "images/school-2.jpg",
        rating: 4.6
    },
    {
        name: "Liceul Teoretic Dmitrii Mavrodi",
        city: "Comrat",
        address: "str. Lenin 204, Comrat, Moldova",
        image: "images/school.jpg",
        rating: 4.5
    },
    {
        name: "Liceul Teoretic Nicolai Tretiacov",
        city: "Comrat",
        address: "str. Tretiacov 38, Comrat, Moldova",
        image: "images/school-1.jpg",
        rating: 4.4
    },
    {
        name: "Liceul Teoretic Gavriil Gaidarji",
        city: "Comrat",
        address: "str. Pobeda 46, Comrat, Moldova",
        image: "images/school-2.jpg",
        rating: 4.4
    },
    {
        name: "Liceul Teoretic Mihail Guboglo",
        city: "Comrat",
        address: "str. Lenin 172, Comrat, Moldova",
        image: "images/school.jpg",
        rating: 4.3
    },
    {
        name: "Scoala Medie Nr. 1 Comrat",
        city: "Comrat",
        address: "str. Lenin 150, Comrat, Moldova",
        image: "images/school-1.jpg",
        rating: 4.2
    },
    {
        name: "Scoala Medie Nr. 2 Comrat",
        city: "Comrat",
        address: "str. Pobeda 60, Comrat, Moldova",
        image: "images/school-2.jpg",
        rating: 4.2
    },
    {
        name: "Scoala Medie Nr. 3 Comrat",
        city: "Comrat",
        address: "str. Puskin 14, Comrat, Moldova",
        image: "images/school.jpg",
        rating: 4.1
    },
    {
        name: "Scoala Profesionala din Comrat",
        city: "Comrat",
        address: "str. Lenin 172A, Comrat, Moldova",
        image: "images/school-1.jpg",
        rating: 4.0
    },
    // Orhei
    {
        name: "Liceul Teoretic Onisifor Ghibu",
        city: "Orhei",
        address: "str. Scrisului Latin 2",
        image: "images/school-2.jpg",
        rating: 4.9
    },
    {
        name: "Liceul Teoretic „Ion Luca Caragiale”",
        city: "Orhei",
        address: "str. Vasile Lupu 87",
        image: "images/school.jpg",
        rating: 4.8
    },
    {
        name: "Liceul Teoretic Alecu Russo",
        city: "Orhei",
        address: "str. Eliberării 172",
        image: "images/school-1.jpg",
        rating: 4.7
    },
    {
        name: "Liceul Teoretic Alexandr Pușkin",
        city: "Orhei",
        address: "str. Mihai Eminescu 10",
        image: "images/school-2.jpg",
        rating: 4.4
    },
    {
        name: "Gimnaziul Mihai Eminescu",
        city: "Orhei",
        address: "str. Scrisului Latin 1",
        image: "images/school.jpg",
        rating: 4.6
    },
    {
        name: "Gimnaziul Grigore Vieru",
        city: "Orhei",
        address: "str. Iachir 27",
        image: "images/school-1.jpg",
        rating: 4.3
    },
    {
        name: "Colegiul de Pedagogie Vasile Lupu",
        city: "Orhei",
        address: "str. Vasile Lupu 42",
        image: "images/school-2.jpg",
        rating: 4.8
    },
    {
        name: "Colegiul de Medicina din Orhei",
        city: "Orhei",
        address: "str. Scrisului Latin 15",
        image: "images/school.jpg",
        rating: 4.7
    },
    {
        name: "Scoala Profesionala din Orhei",
        city: "Orhei",
        address: "str. Unirii 57",
        image: "images/school-1.jpg",
        rating: 4.2
    },
    {
        name: "Scoala de Muzica Gheorghe Muzicescu",
        city: "Orhei",
        address: "str. Vasile Lupu 48",
        image: "images/school-2.jpg",
        rating: 4.6
    },
    {
        name: "Scoala de Arte Plastice pentru Copii",
        city: "Orhei",
        address: "str. Vasile Lupu 36",
        image: "images/school.jpg",
        rating: 4.5
    },
    //Soroca
    {
        name: "Liceul Teoretic Constantin Stere",
        city: "Soroca",
        address: "str. Mihai Eminescu 1",
        image: "images/school-1.jpg",
        rating: 4.9
    },
    {
        name: "Liceul Teoretic Ion Creanga",
        city: "Soroca",
        address: "str. Vasile Lupu 41",
        image: "images/school-2.jpg",
        rating: 4.8
    },
    {
        name: "Liceul Teoretic Petru Rares",
        city: "Soroca",
        address: "str. Stefan cel Mare 51",
        image: "images/school.jpg",
        rating: 4.7
    },
    {
        name: "Liceul Teoretic Alexandr Puskin",
        city: "Soroca",
        address: "str. Alexandru cel Bun 19",
        image: "images/school-1.jpg",
        rating: 4.4
    },
    {
        name: "Gimnaziul Dumitru Matcovschi",
        city: "Soroca",
        address: "str. Ion Creanga 19",
        image: "images/school-2.jpg",
        rating: 4.6
    },
    {
        name: "Colegiul de Arte Nicolae Botgros",
        city: "Soroca",
        address: "str. Stefan cel Mare 37",
        image: "images/school.jpg",
        rating: 4.9
    },
    {
        name: "Colegiul Mihai Eminescu",
        city: "Soroca",
        address: "str. Ion Creanga 17",
        image: "images/school-1.jpg",
        rating: 4.7
    },
    {
        name: "Colegiul Agricol din Soroca",
        city: "Soroca",
        address: "str. Vasile Lupu 43",
        image: "images/school-2.jpg",
        rating: 4.5
    },
    {
        name: "Scoala Profesionala din Soroca",
        city: "Soroca",
        address: "str. Calea Baltului 1",
        image: "images/school.jpg",
        rating: 4.2
    },
    {
        name: "Scoala de Muzica Eugen Coca",
        city: "Soroca",
        address: "str. Independentei 75",
        image: "images/school-1.jpg",
        rating: 4.6
    },
    {
        name: "Liceul Teoretic Visoca",
        city: "Soroca", 
        address: "sat. Visoca",
        image: "images/school-2.jpg",
        rating: 4.3
    },
    //Ungheni
    {
        name: "Liceul Teoretic Mihai Eminescu",
        city: "Ungheni",
        address: "str. Nationala 3",
        image: "images/school.jpg",
        rating: 4.9
    },
    {
        name: "Liceul Teoretic Vasile Alecsandri",
        city: "Ungheni",
        address: "str. Nationala 13",
        image: "images/school-1.jpg",
        rating: 4.8
    },
    {
        name: "Liceul Teoretic Gheorghe Asachi",
        city: "Ungheni",
        address: "str. Ghenadie Crestiuc 48",
        image: "images/school-2.jpg",
        rating: 4.7
    },
    {
        name: "Liceul Teoretic Ion Creanga",
        city: "Ungheni",
        address: "str. Stefan cel Mare 151",
        image: "images/school.jpg",
        rating: 4.7
    },
    {
        name: "Liceul Teoretic Alexandr Puskin",
        city: "Ungheni",
        address: "str. Decebal 36",
        image: "images/school-1.jpg",
        rating: 4.5
    },
    {
        name: "Scoala Primara Spiridon Vangheli",
        city: "Ungheni",
        address: "str. Decebal 23",
        image: "images/school-2.jpg",
        rating: 4.9
    },
    {
        name: "Colegiul de Medicina",
        city: "Ungheni",
        address: "str. Mihai Eminescu 73",
        image: "images/school.jpg",
        rating: 4.8
    },
    {
        name: "Colegiul Agricol",
        city: "Ungheni",
        address: "str. Decebal 38",
        image: "images/school-1.jpg",
        rating: 4.5
    },
    { 
        name: "Centrul de Excelenta in Securitatea Frontierei",
        city: "Ungheni",
        address: "str. Suceava 1",
        image: "images/school-2.jpg",
        rating: 4.9
    },
    {
        name: "Scoala Profesionala",
        city: "Ungheni",
        address: "str. Stefan cel Mare 149",
        image: "images/school.jpg",
        rating: 4.2
    },
    {
        name: "Scoala de Muzica",
        city: "Ungheni",
        address: "str. Mihai Eminescu 39",
        image: "images/school-1.jpg",
        rating: 4.6
    },
    {
        name: "Scoala de Arte Plastice pentru Copii",
        city: "Ungheni",
        address: "str. Natională 9",
        image: "images/school-2.jpg",
        rating: 4.6
    },
    //Rabnita
    {
        name: "Liceul Teoretic Evrica",
        city: "Rabnita",
        address: "str. Ion Creanga 18",
        image: "images/school.jpg",
        rating: 4.8
    },
    {
        name: "Gimnaziul nr. 1",
        city: "Rabnita",
        address: "str. Kirov 86",
        image: "images/school-1.jpg",
        rating: 4.6
    },
    {
        name: "Liceul Teoretic nr. 2",
        city: "Rabnita",
        address: "str. Gvardeiskaia 23",
        image: "images/school-2.jpg",
        rating: 4.7
    },
    {
        name: "Gimnaziul nr. 4",
        city: "Rabnita",
        address: "str. Mihail Frunze 34",
        image: "images/school.jpg",
        rating: 4.3
    },
    {
        name: "Liceul Teoretic nr. 6 (cu profil matematic)",
        city: "Rabnita",
        address: "str. Sevastopolskaia 25",
        image: "images/school-1.jpg",
        rating: 4.5
    },
    {
        name: "Gimnaziul nr. 7",
        city: "Rabnita",
        address: "str. Valchenko 17",
        image: "images/school-2.jpg",
        rating: 4.2
    },
    {
        name: "Scoala medie nr. 8",
        city: "Rabnita",
        address: "str. Stepnaia 14",
        image: "images/school.jpg",
        rating: 4.1
    },
    {
        name: "Scoala medie nr. 9 (Rusă-Ucraineană)",
        city: "Rabnita",
        address: "str. Michurin 41",
        image: "images/school-1.jpg",
        rating: 4.4
    },
    {
        name: "Colegiul Politehnic",
        city: "Rabnita",
        address: "str. Industrialnaia 2",
        image: "images/school-2.jpg",
        rating: 4.6
    },
    {
        name: "Filiala Universitatii de Stat din Transnistria (PSU)",
        city: "Rabnita",
        address: "str. Gagarina 12",
        image: "images/school.jpg",
        rating: 4.5
    },
    {
        name: "Scoala de Muzica Iuri Gagarun",
        city: "Rabnita",
        address: "str. Komsomolskaia 22",
        image: "images/school-1.jpg",
        rating: 4.6
    },
    {
        name: "Scoala de Arte Plastice",
        city: "Rabnita",
        address: "str. Lenina 1b",
        image: "images/school-2.jpg",
        rating: 4.5
    },
    //Bender
    {
        name: "Liceul Teoretic Alexandru cel Bun",
        city: "Bender",
        address: "str. Comunisticeskaia 56",
        image: "images/school.jpg",
        rating: 4.9
    },
    {
        name: "Gimnaziul nr. 1 (Liceul Teoretic Republican)",
        city: "Bender",
        address: "str. Komsomolskaia 30",
        image: "images/school-1.jpg",
        rating: 4.8
    },
    {
        name: "Liceul Teoretic nr. 1",
        city: "Bender",
        address: "str. Sestakov 35",
        image: "images/school-2.jpg",
        rating: 4.6
    },
    {
        name: "Liceul Teoretic nr. 2",
        city: "Bender",
        address: "str. Puskin 63",
        image: "images/school.jpg",
        rating: 4.7
    },
    {
        name: "Gimnaziul nr. 3",
        city: "Bender",
        address: "str. 40 Let Octeabrea 25",
        image: "images/school-1.jpg",
        rating: 4.4
    },
    {
        name: "Scoala medie nr. 11",
        city: "Bender",
        address: "str. Leningradskaia 32",
        image: "images/school-2.jpg",
        rating: 4.3
    },
    {
        name: "Scoala medie nr. 15",
        city: "Bender",
        address: "str. 40 Let Pobedi 28",
        image: "images/school.jpg",
        rating: 4.2
    },
    {
        name: "Colegiul de Medicina",
        city: "Bender",
        address: "str. Gagarina 25",
        image: "images/school-1.jpg",
        rating: 4.7
    },
    {
        name: "Colegiul Pedagogic",
        city: "Bender",
        address: "str. Kalinin 32",
        image: "images/school-2.jpg",
        rating: 4.6
    },
    {
        name: "Școala de Arte S. Rahmaninov",
        city: "Bender",
        address: "str. Lenin 11",
        image: "images/school.jpg",
        rating: 4.5
    },
    {
        name: "Liceul Sportiv",
        city: "Bender",
        address: "str. Ermakov 5",
        image: "images/school-1.jpg",
        rating: 4.4
    },
    // Balti
    {
        name: "Liceul Teoretic Ion Creanga",
        city: "Balti",
        address: "str. Puskin 38",
        image: "images/school-2.jpg",
        rating: 4.9
    },
    {
        name: "Liceul Teoretic Mihai Eminescu",
        city: "Balti",
        address: "str. Stefan cel Mare 81",
        image: "images/school.jpg",
        rating: 4.9
    },
    {
        name: "Liceul Teoretic Lucian Blaga",
        city: "Balti",
        address: "str. Puskin 41",
        image: "images/school-1.jpg",
        rating: 4.8
    },
    {
        name: "Liceul Teoretic George Cosbuc",
        city: "Balti",
        address: "str. Konev 7",
        image: "images/school-2.jpg",
        rating: 4.7
    },
    {
        name: "Liceul Teoretic Dimitrie Cantemir",
        city: "Balti",
        address: "str. Sfantul Nicolae 98",
        image: "images/school.jpg",
        rating: 4.6
    },
    {
        name: "Liceul Teoretic Alexandr Puskin",
        city: "Balti",
        address: "str. Bulgara 122",
        image: "images/school-1.jpg",
        rating: 4.5
    },
    {
        name: "Liceul Teoretic Bogdan Petriceicu Hasdeu",
        city: "Balti",
        address: "str. Ceapaev 19",
        image: "images/school-2.jpg",
        rating: 4.6
    },
    {
        name: "Liceul Teoretic Mihail Lomonosov",
        city: "Balti",
        address: "str. Konev 16",
        image: "images/school.jpg",
        rating: 4.4
    },
    {
        name: "Gimnaziul nr. 14",
        city: "Balti",
        address: "str. Konev 18",
        image: "images/school-1.jpg",
        rating: 4.3
    },
    {
        name: "Universitatea de Stat Alecu Russo (USARB)",
        city: "Balti",
        address: "str. Puskin 38",
        image: "images/school-2.jpg",
        rating: 4.9
    },
    {
        name: "Colegiul de Medicina",
        city: "Balti",
        address: "str. Decebal 101",
        image: "images/school.jpg",
        rating: 4.8
    },
    {
        name: "Colegiul Politehnic",
        city: "Balti",
        address: "str. Ivan Franco 11",
        image: "images/school-1.jpg",
        rating: 4.7
    },
    {
        name: "Colegiul de Industrie Usoara",
        city: "Balti",
        address: "str. Ivan Franco 17",
        image: "images/school-2.jpg",
        rating: 4.6
    },
    {
        name: "Colegiul de Muzica si Pedagogie",
        city: "Balti",
        address: "str. Ciprian Porumbescu 18",
        image: "images/school.jpg",
        rating: 4.7
    },
    {
        name: "Scoala Profesionala nr. 1",
        city: "Balti",
        address: "str. Ivan Franco 15",
        image: "images/school-1.jpg",
        rating: 4.2
    },
  //Tiraspol
    {
        name: "Liceul Teoretic Lucian Blaga",
        city: "Tiraspol",
        address: "str. 1 Mai 2",
        image: "images/school-2.jpg",
        rating: 4.9
    },
    {
        name: "Liceul Teoretic Republican (Gimnaziul nr. 1)",
        city: "Tiraspol",
        address: "str. Pokrovskaia 68",
        image: "images/school.jpg",
        rating: 4.8
    },
    {
        name: "Liceul Teoretic nr. 1",
        city: "Tiraspol",
        address: "str. Kahovskaia 19",
        image: "images/school-1.jpg",
        rating: 4.7
    },
    {
        name: "Liceul Teoretic nr. 2",
        city: "Tiraspol",
        address: "str. Odesskaia 76",
        image: "images/school-2.jpg",
        rating: 4.6
    },
    {
        name: "Gimnaziul nr. 6",
        city: "Tiraspol",
        address: "str. Karl Liebknecht 172",
        image: "images/school.jpg",
        rating: 4.5
    },
    {
        name: "Scoala medie nr. 9",
        city: "Tiraspol",
        address: "str. Karl Marx 158",
        image: "images/school-1.jpg",
        rating: 4.3
    },
    {
        name: "Scoala medie nr. 12",
        city: "Tiraspol",
        address: "str. Yunosti 11",
        image: "images/school-2.jpg",
        rating: 4.4
    },
    {
        name: "Universitatea de Stat din Transnistria Taras Șevcenko",
        city: "Tiraspol",
        address: "str. Pokrovskaia 107",
        image: "images/school.jpg",
        rating: 4.8
    },
    {
        name: "Colegiul de Medicina",
        city: "Tiraspol",
        address: "str. Karl Marx 1",
        image: "images/school-1.jpg",
        rating: 4.7
    },
    {
        name: "Colegiul Tehnic Iu. Gagarin",
        city: "Tiraspol",
        address: "str. Sverdlov 39",
        image: "images/school-2.jpg",
        rating: 4.5
    },
    {
        name: "Colegiul de Arte A. Rubinstein",
        city: "Tiraspol",
        address: "str. Komsomolskaia 4",
        image: "images/school.jpg",
        rating: 4.8
    },
    {
        name: "Scoala de Muzica P. Ceaikovski",
        city: "Tiraspol",
        address: "str. Pokrovskaia 114",
        image: "images/school-1.jpg",
        rating: 4.6
    },
  //Chisinau
  // LICEE TEORETICE (SECTORUL CENTRU)
    {
        name: "Liceul Teoretic Gheorghe Asachi",
        city: "Chisinau",
        address: "str. Bucuresti 64",
        image: "images/school-2.jpg",
        rating: 4.9
    },
    {
        name: "Liceul Teoretic Mihai Viteazul",
        city: "Chisinau",
        address: "str. Mitropolit Gurie Grosu 4",
        image: "images/school.jpg",
        rating: 4.9
    },
    {
        name: "Liceul Teoretic Spiru Haret",
        city: "Chisinau",
        address: "str. Maria Cebotari 53",
        image: "images/school-1.jpg",
        rating: 5.0
    },
  // LICEE TEORETICE (SECTORUL RÂȘCANI / POȘTA VECHE)
    {
        name: "Liceul Teoretic Ion Creanga",
        city: "Chisinau",
        address: "str. Studentilor 10/3",
        image: "images/school-2.jpg",
        rating: 4.8
    },
    {
        name: "Liceul Teoretic Alecu Russo",
        city: "Chisinau",
        address: "str. Alecu Russo 10/2",
        image: "images/school.jpg",
        rating: 4.7
    },
    {
        name: "Liceul Teoretic Mihail Sadoveanu",
        city: "Chisinau",
        address: "str. Albisoara 76/3",
        image: "images/school-1.jpg",
        rating: 4.6
    },
  // LICEE TEORETICE (SECTORUL BOTANICA)
    {
        name: "Liceul Teoretic Mircea Eliade",
        city: "Chisinau",
        address: "str. Mitropolit Banulescu-Bodoni 33", 
        image: "images/school-2.jpg",
        rating: 5.0
    },
    {
        name: "Liceul Teoretic Iulia Hasdeu",
        city: "Chisinau",
        address: "bd. Cuza-Voda 17/2",
        image: "images/school.jpg",
        rating: 4.8
    },
    {
        name: "Liceul Teoretic Nicolae Iorga",
        city: "Chisinau",
        address: "str. Valea Crucii 4",
        image: "images/school-1.jpg",
        rating: 4.7
    },
  // LICEE TEORETICE (SECTORUL BUIUCANI)
    {
        name: "Liceul Teoretic Onisifor Ghibu",
        city: "Chisinau",
        address: "str. Nicolae Costin 63/2",
        image: "images/school-2.jpg",
        rating: 4.7
    },
    {
        name: "Liceul Teoretic Dante Alighieri",
        city: "Chisinau",
        address: "str. Doina si Ion Aldea-Teodorovici 15/3",
        image: "images/school.jpg",
        rating: 4.8
    },
  // LICEE TEORETICE (SECTORUL CIOCANA)
    {
        name: "Liceul Teoretic Constantin Negruzzi",
        city: "Chisinau",
        address: "str. Igor Vieru 6",
        image: "images/school-1.jpg",
        rating: 4.6
    },
    {
        name: "Liceul Teoretic Petru Zadnipru",
        city: "Chisinau",
        address: "str. Nicolae Milescu Spataru 21",
        image: "images/school-2.jpg",
        rating: 4.5
    },
  // INSTITUȚII DE ELITĂ / PROFIL SPECIFIC
    {
        name: "Liceul Teoretic Orizont",
        city: "Chisinau",
        address: "str. Pelivan 13/a",
        image: "images/school.jpg",
        rating: 4.9
    },
    {
        name: "Liceul Academic de Arte Plastice Igor Vieru",
        city: "Chisinau",
        address: "str. Miron Costin 24",
        image: "images/school-1.jpg",
        rating: 4.8
    },
    {
        name: "Liceul de Creativitate și Inventica Prometeu-Protalent",
        city: "Chisinau",
        address: "str. Nicolae Iorga 2",
        image: "images/school-2.jpg",
        rating: 5.0
    },
  // CENTRE DE EXCELENȚĂ ȘI COLEGIII
    {
        name: "Centrul de Excelenta in Informatica si Tehnologii Informationale (CEITI)",
        city: "Chisinau",
        address: "str. Sarmizegetusa 48",
        image: "images/school.jpg",
        rating: 4.9
    },
    {
        name: "Centrul de Excelenta in Medicina si Farmacie Raisa Pacalo",
        city: "Chisinau",
        address: "str. Testemitanu 28",
        image: "images/school-1.jpg",
        rating: 4.9
    },
    {
        name: "Colegiul National de Comert al ASEM",
        city: "Chisinau",
        address: "str. Petru Rares 18",
        image: "images/school-2.jpg",
        rating: 4.7
    }
];

const cityFilter = document.getElementById("cityFilter");
const ratingFilter = document.getElementById("ratingFilter");
const searchInput = document.getElementById("search");
const addressFilter = document.getElementById("addressFilter");
const schoolList = document.getElementById("schoolList");

// Afisare scoli
function displaySchools(schools) {

    schoolList.innerHTML = "";

    schools.forEach(school => {
        const li = document.createElement("li");
        li.innerHTML = `
<div class="school-card">
    <img src="${school.image}" alt="${school.name}" class="school-img">
    <div class="school-info">
        <h3>${school.name}</h3>
        <p><i class="fa-solid fa-location-dot"></i> ${school.city}</p>
        <p><i class="fa-solid fa-map-location-dot"></i>${school.address}</p>
        <p><i class="fa-solid fa-star"></i> ${school.rating}</p>
    </div>

</div>
`;
        schoolList.appendChild(li);
    });

}

// Filtrare
function filterSchools() {
    const searchText = searchInput.value.toLowerCase();
    const addressText = addressFilter.value.toLowerCase();
    const selectedCity = cityFilter.value;
    const selectedRating = parseFloat(ratingFilter.value);

    const filtered = data.filter(school => {
    const nameMatch = school.name.toLowerCase().includes(searchText);
    const addressMatch = school.address.toLowerCase().includes(addressText);
    const cityMatch = selectedCity === "all" || school.city === selectedCity;
    const ratingMatch = school.rating !== undefined && parseFloat(school.rating) >= selectedRating;
    return nameMatch && addressMatch && cityMatch && ratingMatch;
});

displaySchools(filtered);
}

// Event listeners
searchInput.addEventListener("input", filterSchools);
addressFilter.addEventListener("input", filterSchools);
cityFilter.addEventListener("change", filterSchools);
ratingFilter.addEventListener("change", filterSchools);

// Afisare initiala
displaySchools(data);