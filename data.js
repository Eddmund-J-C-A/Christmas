/* All editable content lives here (works from a plain file or GitHub Pages). */
window.YH={
/* Where the Bible and readings are read from. Set enabled:true once the files are in the Scriptorium and the API details are known.
   NOTE: anything here is public in the browser, so use a READ-ONLY key limited to the Scriptorium folder. */
source:{enabled:false,api:"https://scribae-api.scribae-cloud.workers.dev",folder:"Scriptorium",pathTemplate:"/{folder}/{path}",key:"",keyHeader:"Authorization",keyPrefix:"Bearer "},
default:"miserere",
tracks:{
 "song1":{title:"Song 1",artist:"YouTube",yt:"5p8VWIyRMzI"},
 "song2":{title:"Song 2",artist:"YouTube",yt:"WJwMsVjgYhk"},
 "song3":{title:"Song 3",artist:"YouTube",yt:"vx-ffIBm_CU"},
 "song4":{title:"Song 4",artist:"YouTube",yt:"rqtt3A4HWzI"},
 "song5":{title:"Song 5",artist:"YouTube",yt:"WXjVDGGq9pE"},
 "song6":{title:"Song 6",artist:"YouTube",yt:"rUn7qR33KLY"},
 "song7":{title:"Song 7",artist:"YouTube",yt:"HoTjEx5zxx8"},
 "song8":{title:"Song 8",artist:"YouTube",yt:"HDqTL49OwDA"},
 "song9":{title:"Song 9",artist:"YouTube",yt:"mqWT9oE6EUk"},
 "miserere":{title:"Miserere",artist:"Gregorio Allegri",src:"assets/audio/miserere.mp3"},
 "parce-domine":{title:"Parce Domine",artist:"Choir of the monks of Pluscarden Abbey",src:"assets/audio/parce-domine.m4a",chapel:true}
},
advent:{
"1":{icon:"📜",title:"The prophecy of Isaiah",verse:"Isaiah 9:6–9",passages:["isaiah-9-6-9"]},
"2":{icon:"🕯️",title:"The history of Advent",verse:"Revelation 21:1–6",text:`<p>“Advent” comes from the Latin <i>adventus</i>, “coming.” The Church keeps it as a season of preparation, looking back to the first coming of Christ at Bethlehem and forward to his return. It spans the four Sundays before Christmas, and its candles are lit one more each week as the light grows.</p><p>The reading for today looks to that final coming:</p>`,passages:["revelation-21-1-6"]},
"3":{icon:"🎶",title:"A traditional carol",text:`<p><b>The First Nowell</b></p><p>The first Nowell the angel did say<br>Was to certain poor shepherds in fields as they lay;<br>In fields where they lay keeping their sheep,<br>On a cold winter’s night that was so deep.<br><i>Nowell, Nowell, Nowell, Nowell,<br>Born is the King of Israel.</i></p><small>Traditional English carol, public domain</small>`},
"4":{icon:"✒️",title:"A Christmas poem",text:`<p><b>In the Bleak Midwinter</b> (Christina Rossetti, 1872)</p><p>In the bleak mid-winter<br>Frosty wind made moan,<br>Earth stood hard as iron,<br>Water like a stone;<br>Snow had fallen, snow on snow,<br>Snow on snow,<br>In the bleak mid-winter<br>Long ago.</p>`},
"5":{icon:"🎄",title:"The history of the Christmas tree",text:`<p>Evergreens have long stood for life in the dead of winter. In medieval Germany the feast of Adam and Eve (December 24) was marked with a “paradise tree,” a fir hung with apples. Decorated trees in homes and guildhalls are recorded in the Rhineland by the early 1600s. The custom reached Britain with German royalty, and became widespread after Queen Victoria and Prince Albert were pictured around a tree in 1848.</p>`},
"6":{icon:"🎁",title:"The story of St. Nicholas",text:`<p>Nicholas was a bishop of Myra, in what is now Turkey, in the fourth century, and his feast is kept on December 6. Tradition tells that he secretly left bags of gold at the window of a poor man whose three daughters had no dowries. He became the patron of children and sailors, and the stories of his hidden generosity grew into the figure of Santa Claus.</p>`},
"7":{icon:"🧩",title:"A short Christmas puzzle",text:`<p>Unscramble these three words:</p><p><b>TNEVDA &nbsp; RGEANM &nbsp; EHTBEHELM</b></p><details><summary>Show the answers</summary>ADVENT, MANGER, BETHLEHEM</details>`},
"8":{icon:"🕊️",title:"The Annunciation",verse:"Luke 1:26–38",passages:["luke-1-26-38"]},
"9":{icon:"⛪",title:"A Gregorian chant",text:`<p><b>Rorate caeli</b>, the great chant of Advent.</p><p><i>Rorate caeli desuper, et nubes pluant iustum.</i><br>Drop down dew, ye heavens, from above, and let the clouds rain the just one. (Isaiah 45:8)</p><p class="soon">Your own recording can be linked here.</p>`},
"10":{icon:"🪵",title:"A medieval Christmas custom",text:`<p>The Yule log. A great log was dragged in on Christmas Eve and lit in the hall’s hearth, often with a piece kept from the previous year’s log, and it was meant to burn through the feast days. Households shared its warmth, and its ashes were kept as a blessing.</p>`},
"11":{icon:"🍎",title:"A traditional recipe",text:`<p><b>Wassail</b></p><p>Simmer 2 litres of apple cider with 2 cinnamon sticks, 6 whole cloves, a sliced orange, a grating of nutmeg and 3 tablespoons of honey for 30 minutes, without boiling. Serve warm in mugs with a slice of apple. Traditionally it was carried from door to door with a song.</p>`},
"12":{icon:"📖",title:"A Christmas literary excerpt",text:`<p>“I will honour Christmas in my heart, and try to keep it all the year.”</p><p>“God bless Us, Every One!” said Tiny Tim, the last of all.</p><small>Charles Dickens, <i>A Christmas Carol</i> (1843), public domain</small>`},
"13":{icon:"🛤️",title:"The journey to Bethlehem",verse:"Luke 2:1–7",passages:["luke-2-1-7"]},
"14":{icon:"❓",title:"A Christmas riddle",text:`<p>Four of us stand in a ring, though only one is lit at first. Each Sunday another wakes, and our light grows. What are we?</p><details><summary>Show the answer</summary>The candles of the Advent wreath.</details>`},
"15":{icon:"🎵",title:"The Magnificat",verse:"Luke 1:46–55",passages:["luke-1-46-55"]},
"16":{icon:"📕",title:"A Christmas story",text:`<p><b>The Gift of the Magi</b> (O. Henry, 1905)</p><p>On Christmas Eve, a poor young couple, Della and Jim, each secretly sell their most prized possession to buy a gift for the other. Della sells her long hair to buy a chain for Jim’s watch, and Jim sells the watch to buy combs for her hair. The gifts are now useless, and the story ends by saying that such givers are the wisest of all who give gifts.</p>`},
"17":{icon:"🎼",title:"A Lutheran hymn",text:`<p><b>Vom Himmel hoch, da komm ich her</b>, written by Martin Luther in 1534 for his children’s Christmas.</p><p><i>Vom Himmel hoch, da komm ich her,<br>ich bring euch gute neue Mär,<br>der guten Mär bring ich so viel,<br>davon ich singen und sagen will.</i></p><p class="soon">An English translation can be added here.</p>`},
"18":{icon:"🐑",title:"The shepherds",verse:"Luke 2:8–16",passages:["luke-2-8-16"]},
"19":{icon:"🖼️",title:"A Christmas painting",text:`<p><b>The Nativity at Night</b>, Geertgen tot Sint Jans (c. 1490, National Gallery, London).</p><p>The only bright light in the dark scene comes from the newborn Child himself, and the angels’ own glow looks dim beside it.</p><p class="soon">The image can be placed here.</p>`},
"20":{icon:"⭐",title:"The wise men",verse:"Matthew 2:1–11",passages:["matthew-2-1-11"]},
"21":{icon:"🏆",title:"A Christmas trivia challenge",text:`<ol><li>What does the Latin <i>adventus</i> mean?</li><li>Which fourth-century bishop inspired Santa Claus?</li><li>In what year was “Silent Night” first sung?</li><li>How many days are there from Christmas to Epiphany?</li></ol><details><summary>Show the answers</summary>1. Coming. 2. Nicholas of Myra. 3. 1818, in Oberndorf, Austria. 4. Twelve.</details>`},
"22":{icon:"📜",title:"A passage from Luke",verse:"Luke 2:17–20",passages:["luke-2-17-20"]},
"23":{icon:"🕊️",title:"A Christmas meditation",verse:"Matthew 28:18–20",passages:["matthew-28-18-20"],after:`<p>The child in the manger is the same Lord who promises, “I am with you alway.” Emmanuel, God with us, is the first and last word of the Gospel.</p>`},
"24":{icon:"🌙",title:"Christmas Eve readings",verse:"Isaiah 9:2; Titus 2:11–14",passages:["isaiah-9-2","titus-2-11-14"]},
"25":{icon:"👑",title:"The Nativity",verse:"John 1:1–5, 14",text:`<p class="black" style="font-size:2rem;margin:.2rem 0">Christ is born! Glorify him!</p>`,passages:["john-1-1-5-14"],after:`<p>A blessed and joyful Christmas to you and all your house.</p>`}
},
works:[
 {title:"The Holy Bible",sub:"King James Version",color:"#2a1c12",cover:"assets/img/kjv-cover.jpg",bible:true},
 {title:"Fathers of the Church",sub:"Christmas readings, public domain",color:"#12372a",fathers:true},
 {title:"Christmas Carols",sub:"Public-domain texts",color:"#1d3a8a"},
 {title:"The Nativity Gospels",sub:"Luke 1–2, Matthew 1–2",color:"#3b2a1e",open:"luke/1"},
 {title:"Writings of the Scribae",sub:"From the tabula folder",color:"#6b1425"},
 {title:"Advent Meditations",sub:"To be added",color:"#12372a"}
],
readings:[
 {passages:["luke-2-8-14"],ref:"Luke 2:8–14, KJV",text:"And there were in the same country shepherds abiding in the field, keeping watch over their flock by night. And, lo, the angel of the Lord came upon them, and the glory of the Lord shone round about them: and they were sore afraid. And the angel said unto them, Fear not: for, behold, I bring you good tidings of great joy, which shall be to all people. For unto you is born this day in the city of David a Saviour, which is Christ the Lord. And this shall be a sign unto you; Ye shall find the babe wrapped in swaddling clothes, lying in a manger. And suddenly there was with the angel a multitude of the heavenly host praising God, and saying, Glory to God in the highest, and on earth peace, good will toward men."},
 {passages:["isaiah-9-2-6"],ref:"Isaiah 9:2, 6, KJV",text:"The people that walked in darkness have seen a great light: they that dwell in the land of the shadow of death, upon them hath the light shined. For unto us a child is born, unto us a son is given: and the government shall be upon his shoulder: and his name shall be called Wonderful, Counsellor, The mighty God, The everlasting Father, The Prince of Peace."},
 {passages:["john-1-1-5-14"],ref:"John 1:1–5, 14, KJV",text:"In the beginning was the Word, and the Word was with God, and the Word was God. The same was in the beginning with God. All things were made by him; and without him was not any thing made that was made. In him was life; and the life was the light of men. And the light shineth in darkness; and the darkness comprehended it not. And the Word was made flesh, and dwelt among us."}
]};
