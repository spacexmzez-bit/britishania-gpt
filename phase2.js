/* Volume II: medieval dynasties and Tudors. Extends the original catalogue without changing its stable IDs. */
(function(){const P={
  "sources": {
    "monarchs2": [
      "Kings and Queens from 1066 (index of biographies)",
      "Royal Household",
      "https://www.royal.uk/kings-and-queens-1066"
    ],
    "williamconq": [
      "William I",
      "Royal Household",
      "https://www.royal.uk/william-the-conqueror"
    ],
    "domesday2": [
      "Domesday",
      "The National Archives",
      "https://www.nationalarchives.gov.uk/explore-the-collection/explore-by-time-period/medieval/domesday/"
    ],
    "domguide": [
      "Domesday Book research guide",
      "The National Archives",
      "https://www.nationalarchives.gov.uk/help-with-your-research/research-guides/domesday-book/"
    ],
    "anarchy2": [
      "Stephen and Matilda",
      "Royal Household",
      "https://www.royal.uk/stephen-and-matilda"
    ],
    "henry2src": [
      "Henry II",
      "Royal Household",
      "https://www.royal.uk/henry-ii"
    ],
    "magna2": [
      "Magna Carta",
      "UK Parliament",
      "https://www.parliament.uk/about/living-heritage/evolutionofparliament/originsofparliament/birthofparliament/overview/magnacarta/"
    ],
    "magnacause": [
      "How did Magna Carta come about?",
      "UK Parliament",
      "https://www.parliament.uk/about/living-heritage/evolutionofparliament/originsofparliament/birthofparliament/overview/magnacarta/magnacartahow/"
    ],
    "magnalegacy": [
      "The legacy of Magna Carta",
      "UK Parliament",
      "https://www.parliament.uk/about/living-heritage/evolutionofparliament/originsofparliament/birthofparliament/overview/magnacarta/magnacartalegacy/"
    ],
    "reform1258": [
      "The Reforms of 1258",
      "UK Parliament",
      "https://www.parliament.uk/about/living-heritage/evolutionofparliament/originsofparliament/birthofparliament/overview/simondemontfort/1258reforms/"
    ],
    "edwardparl": [
      "Changes under Edward I",
      "UK Parliament",
      "https://www.parliament.uk/about/living-heritage/evolutionofparliament/originsofparliament/birthofparliament/overview/edward/"
    ],
    "parlmed": [
      "Magna Carta (1215) to Henry IV (1399)",
      "UK Parliament",
      "https://www.parliament.uk/about/living-heritage/evolutionofparliament/originsofparliament/birthofparliament/keydates/1215to1399/"
    ],
    "medeng": [
      "Introduction to Medieval England",
      "English Heritage",
      "https://production.english-heritage.org.uk/learn/story-of-england/medieval/introduction/"
    ],
    "medteach": [
      "Teaching Medieval History",
      "English Heritage",
      "https://production.english-heritage.org.uk/learn/teaching-resources/teaching-history/teaching-medieval/"
    ],
    "medwar": [
      "Medieval Warfare",
      "English Heritage",
      "https://www.english-heritage.org.uk/learn/story-of-england/medieval/war/"
    ],
    "welshmed": [
      "Medieval Wales",
      "Cadw",
      "https://cadw.gov.wales/learn/sites-through-centuries/medieval-wales"
    ],
    "scotmed": [
      "Scottish Monarchs AD 400–1603",
      "Royal Household",
      "https://www.royal.uk/scottish-monarchs-ad400-1603"
    ],
    "competitors": [
      "The Competitors",
      "Royal Household",
      "https://www.royal.uk/competitors"
    ],
    "bannockburnsrc": [
      "Battle of Bannockburn BTL4",
      "Historic Environment Scotland",
      "https://portal.historicenvironment.scot/apex/f?p=1505%3A300%3A%3A%3A%3A%3AVIEWTYPE%2CVIEWREF%3Adesignation%2CBTL4"
    ],
    "bannockblog": [
      "Three things about the Battle of Bannockburn",
      "Historic Environment Scotland",
      "https://blog.historicenvironment.scot/2025/06/three-things-about-the-battle-of-bannockburn/"
    ],
    "ed3src": [
      "Edward III",
      "Royal Household",
      "https://www.royal.uk/edward-iii"
    ],
    "rich2src": [
      "Richard II",
      "Royal Household",
      "https://www.royal.uk/richard-ii"
    ],
    "rich2docs": [
      "Richard II: original records",
      "The National Archives",
      "https://www.nationalarchives.gov.uk/education/resources/richard-ii/"
    ],
    "hen6src": [
      "Henry VI",
      "Royal Household",
      "https://www.royal.uk/henry-vi"
    ],
    "rich3src": [
      "Richard III",
      "Royal Household",
      "https://www.royal.uk/richard-iii"
    ],
    "princes2": [
      "The Princes in the Tower",
      "Historic Royal Palaces",
      "https://www.hrp.org.uk/tower-of-london/history-and-stories/the-princes-in-the-tower/"
    ],
    "hen7src": [
      "Henry VII",
      "Royal Household",
      "https://www.royal.uk/henry-vii?page=1"
    ],
    "tudor2": [
      "The Tudors",
      "Royal Household",
      "https://www.royal.uk/tudors"
    ],
    "hen8src": [
      "Henry VIII, Terrible Tudor?",
      "Historic Royal Palaces",
      "https://www.hrp.org.uk/hampton-court-palace/history-and-stories/henry-viii/"
    ],
    "wives2": [
      "Henry VIII's wives: six queens, six women",
      "Historic Royal Palaces",
      "https://www.hrp.org.uk/hampton-court-palace/history-and-stories/henry-viii-s-wives-six-queens-six-women/"
    ],
    "reform2": [
      "The Reformation",
      "UK Parliament",
      "https://www.parliament.uk/about/living-heritage/transformingsociety/private-lives/religion/overview/reformation/"
    ],
    "reformparl2": [
      "Reformation Parliament",
      "UK Parliament",
      "https://www.parliament.uk/about/living-heritage/evolutionofparliament/originsofparliament/birthofparliament/overview/reformation/"
    ],
    "supremacy2": [
      "Act of Supremacy, 1534",
      "Parliamentary Archives",
      "https://www.parliament.uk/about/living-heritage/transformingsociety/private-lives/religion/collections/common-prayer/act-of-supremacy/"
    ],
    "tudorparl": [
      "Henry IV (1399) to James I (1603)",
      "UK Parliament",
      "https://www.parliament.uk/about/living-heritage/evolutionofparliament/originsofparliament/birthofparliament/keydates/1399to1603/"
    ],
    "tudorreligion": [
      "Tudors: Religion",
      "English Heritage",
      "https://www.english-heritage.org.uk/learn/story-of-england/tudors/religion/"
    ],
    "tudorintro": [
      "Introduction to Tudor England",
      "English Heritage",
      "https://production.english-heritage.org.uk/learn/story-of-england/tudors/introduction/"
    ],
    "tudorteach": [
      "Teaching Tudors & Stuarts",
      "English Heritage",
      "https://www.english-heritage.org.uk/learn/teaching-resources/teaching-history/teaching-tudors-stuarts/"
    ],
    "ed6src": [
      "Edward VI",
      "Royal Household",
      "https://www.royal.uk/edward-vi"
    ],
    "janesrc": [
      "Lady Jane Grey",
      "Royal Household",
      "https://www.royal.uk/lady-jane-grey"
    ],
    "mary1src": [
      "Mary I",
      "Royal Household",
      "https://www.royal.uk/mary-i"
    ],
    "eliz1src": [
      "Elizabeth I",
      "Royal Household",
      "https://www.royal.uk/elizabeth-i"
    ],
    "james6src": [
      "James VI and I",
      "Royal Household",
      "https://www.royal.uk/james-vi-and-i-r-1567-1625"
    ],
    "james1src": [
      "James I",
      "Royal Household",
      "https://www.royal.uk/james-i"
    ],
    "ireland2": [
      "Poynings' Law",
      "UK Parliament",
      "https://www.parliament.uk/about/living-heritage/evolutionofparliament/legislativescrutiny/parliamentandireland/overview/poynings-law/"
    ],
    "crown2": [
      "The Crown and the constitution",
      "House of Commons Library",
      "https://researchbriefings.files.parliament.uk/documents/CBP-8885/CBP-8885.pdf"
    ],
    "walesacts": [
      "Devolution in Wales: A process, not an event",
      "House of Commons Library",
      "https://researchbriefings.files.parliament.uk/documents/CBP-8318/CBP-8318.pdf"
    ],
    "religdates": [
      "Religion and belief: key dates",
      "UK Parliament",
      "https://www.parliament.uk/about/living-heritage/transformingsociety/private-lives/religion/key-dates1/key-dates/"
    ],
    "towerprison": [
      "The Tower of London as a prison",
      "Historic Royal Palaces",
      "https://www.hrp.org.uk/tower-of-london/history-and-stories/tower-of-london-prison/"
    ],
    "tudorfamily": [
      "Tudor dynasty family tree",
      "Historic Royal Palaces",
      "https://www.hrp.org.uk/media/2935/tudor-dynasty-family-tree-school-resource.pdf"
    ],
    "claimants1562": [
      "Claimants to the English throne in 1562: family tree",
      "Historic Royal Palaces",
      "https://www.hrp.org.uk/media/1231/teach045-claimantstoenglishthrone1562_familytree.pdf"
    ],
    "yorktitles": [
      "Announcement of titles: Cambridge",
      "Royal Household",
      "https://www.everydayexceptional.royal.uk/announcement-titles"
    ],
    "yorkists2": [
      "The Yorkists",
      "Royal Household",
      "https://www.royal.uk/yorkists"
    ],
    "lancastrians2": [
      "The Lancastrians",
      "Royal Household",
      "https://www.royal.uk/lancastrians"
    ],
    "welshancestry": [
      "How Henry VII used his Welsh ancestry to secure the English Crown",
      "Historic Royal Palaces",
      "https://www.hrp.org.uk/blog/how-henry-vii-used-his-welsh-ancestry-to-secure-the-english-crown/"
    ],
    "elizyorksrc": [
      "Elizabeth of York",
      "Historic Royal Palaces",
      "https://www.hrp.org.uk/tower-of-london/history-and-stories/elizabeth-of-york/"
    ],
    "beasts": [
      "Hampton Court Beasts",
      "Historic Royal Palaces",
      "https://www.hrp.org.uk/hampton-court-palace/hampton-court-beasts/"
    ]
  },
  "records": [
    {
      "id": "blois",
      "type": "house",
      "title": "House of Blois",
      "date": "1135–1154",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "[[stephen]] was William I's grandson through his mother. His reign was challenged by his cousin [[matilda-empress]].",
          "sources": [
            "anarchy2",
            "monarchs2"
          ]
        }
      ]
    },
    {
      "id": "angevin",
      "type": "house",
      "title": "Angevin kings",
      "date": "1154–1216",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "[[henry2]], [[richard1]] and [[john1]] ruled England alongside varying possessions in France. They were the first rulers of the wider Plantagenet dynasty.",
          "sources": [
            "henry2src",
            "medteach"
          ]
        }
      ]
    },
    {
      "id": "plantagenet",
      "type": "house",
      "title": "House of Plantagenet",
      "date": "1216–1399 (main royal line after the Angevins)",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "The main line ruled from [[henry3]] to [[richard2]]. Lancaster and York were later branches of this same family. The broader family begins with Henry II.",
          "sources": [
            "monarchs2",
            "medeng"
          ]
        }
      ]
    },
    {
      "id": "lancaster",
      "type": "house",
      "title": "House of Lancaster",
      "date": "1399–1461; 1470–1471",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "A branch descended from Edward III through [[john-gaunt]]. Henry IV took the throne from Richard II; his grandson Henry VI lost it to York.",
          "sources": [
            "ed3src",
            "hen6src",
            "medeng"
          ]
        }
      ]
    },
    {
      "id": "york-house",
      "type": "house",
      "title": "House of York",
      "date": "1461–1470; 1471–1485",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Descended from Edward III through two branches. Its kings were Edward IV, his son Edward V and his brother Richard III.",
          "sources": [
            "medeng",
            "princes2"
          ]
        },
        {
          "text": "The male line can be traced through [[edmund-langley]] and [[cambridge]]. The descendants of [[lionel]] provided a separate claim through the maternal line. Both were branches of Edward III's family.",
          "sources": [
            "yorktitles",
            "hen6src",
            "lancastrians2"
          ]
        }
      ]
    },
    {
      "id": "tudor",
      "type": "house",
      "title": "House of Tudor",
      "date": "1485–1603",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Henry Tudor defeated Richard III and married Elizabeth of York. His son Henry VIII and three grandchildren ruled afterwards. Jane Grey's short disputed reign interrupts the conventional list.",
          "sources": [
            "hen7src",
            "tudor2",
            "janesrc"
          ]
        }
      ]
    },
    {
      "id": "balliol",
      "type": "house",
      "title": "House of Balliol",
      "date": "1292–1296; rival kingship in the 14th century",
      "region": "Scotland",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "[[john-balliol]] won the succession arbitration in 1292. His son Edward subsequently disputed Bruce rule.",
          "sources": [
            "competitors",
            "scotgene"
          ]
        }
      ]
    },
    {
      "id": "bruce",
      "type": "house",
      "title": "House of Bruce",
      "date": "1306–1371",
      "region": "Scotland",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Robert I established his claim during the independence struggle. His son David II succeeded him.",
          "sources": [
            "scotgene",
            "bannockburnsrc"
          ]
        }
      ]
    },
    {
      "id": "stewart",
      "type": "house",
      "title": "House of Stewart / Stuart",
      "date": "1371 onward",
      "region": "Scotland",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "The line succeeded David II through Robert the Bruce's daughter Marjorie. Its later descendant James VI also inherited England in 1603.",
          "sources": [
            "scotgene",
            "scotmed",
            "james6src"
          ]
        }
      ]
    },
    {
      "id": "aberffraw",
      "type": "house",
      "title": "Princes of Gwynedd • Aberffraw line",
      "date": "12th–13th centuries",
      "region": "Wales",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "[[llywelyn-great]] and his grandson [[llywelyn-last]] built powerful Welsh realms; Edward I's conquest ended their independent principality.",
          "sources": [
            "welshmed"
          ]
        }
      ]
    },
    {
      "id": "william2",
      "type": "person",
      "title": "William II (Rufus)",
      "date": "1087–1100",
      "region": "England",
      "house": "normandy",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Son of William I. His elder brother Robert inherited Normandy, whereas William took England. He died in a hunting incident; Henry I succeeded him.",
          "sources": [
            "williamconq",
            "monarchs2"
          ]
        }
      ]
    },
    {
      "id": "henry1",
      "type": "person",
      "title": "Henry I",
      "date": "1100–1135",
      "region": "England",
      "house": "normandy",
      "volume": 2,
      "paragraphs": [
        {
          "text": "William I's youngest surviving son became king after William II. His daughter Matilda was his designated heir, but Stephen secured the throne after Henry's death.",
          "sources": [
            "williamconq",
            "anarchy2",
            "monarchs2"
          ]
        }
      ]
    },
    {
      "id": "stephen",
      "type": "person",
      "title": "Stephen of Blois",
      "date": "1135–1154",
      "region": "England",
      "house": "blois",
      "volume": 2,
      "paragraphs": [
        {
          "text": "A grandson of William I, he fought his cousin Matilda for the crown. A settlement named Matilda's son Henry as his successor.",
          "sources": [
            "anarchy2"
          ]
        }
      ]
    },
    {
      "id": "matilda-empress",
      "type": "person",
      "title": "Empress Matilda",
      "date": "Claimed 1135–1154; Lady of the English in 1141",
      "region": "England",
      "house": "normandy",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Henry I's daughter challenged Stephen, but was never crowned queen of England. Her son Henry II eventually inherited the crown.",
          "sources": [
            "anarchy2"
          ]
        }
      ]
    },
    {
      "id": "geoffrey-anjou",
      "type": "person",
      "title": "Geoffrey of Anjou",
      "date": "1113–1151",
      "region": "France",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Matilda's husband and Henry II's father. He secured Normandy during the conflict with Stephen.",
          "sources": [
            "anarchy2",
            "henry2src"
          ]
        }
      ]
    },
    {
      "id": "eleanor",
      "type": "person",
      "title": "Eleanor of Aquitaine",
      "date": "Queen consort 1154–1189",
      "region": "France",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Duchess of Aquitaine in her own right and wife of Henry II. Their marriage greatly enlarged the lands controlled by the Angevin family; Richard and John were their sons.",
          "sources": [
            "anarchy2",
            "henry2src",
            "monarchs2"
          ]
        }
      ]
    },
    {
      "id": "henry2",
      "type": "person",
      "title": "Henry II",
      "date": "1154–1189",
      "region": "England",
      "house": "angevin",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Son of Matilda and Geoffrey. He strengthened royal justice and struggled with Archbishop Thomas Becket. His son Richard rebelled against him late in his reign.",
          "sources": [
            "henry2src",
            "anarchy2"
          ]
        }
      ]
    },
    {
      "id": "richard1",
      "type": "person",
      "title": "Richard I (the Lionheart)",
      "date": "1189–1199",
      "region": "England",
      "house": "angevin",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Henry II's son and John's elder brother. A crusading king, he spent much of his reign outside England.",
          "sources": [
            "henry2src",
            "monarchs2",
            "medteach"
          ]
        }
      ]
    },
    {
      "id": "john1",
      "type": "person",
      "title": "John (Lackland)",
      "date": "1199–1216",
      "region": "England",
      "house": "angevin",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Richard's brother lost Normandy in 1204. Military costs and disputes with his barons led to Magna Carta in 1215; civil war followed.",
          "sources": [
            "magnacause",
            "magnalegacy"
          ]
        }
      ]
    },
    {
      "id": "henry3",
      "type": "person",
      "title": "Henry III",
      "date": "1216–1272",
      "region": "England",
      "house": "plantagenet",
      "volume": 2,
      "paragraphs": [
        {
          "text": "John's son was crowned as a child. Later opposition to his government brought the Provisions of Oxford and a rebellion led by Simon de Montfort.",
          "sources": [
            "magnalegacy",
            "reform1258"
          ]
        }
      ]
    },
    {
      "id": "edward-long",
      "type": "person",
      "title": "Edward I (Longshanks)",
      "date": "1272–1307",
      "region": "England",
      "house": "plantagenet",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Henry III's son conquered Wales, intervened in the Scottish succession and summoned the Parliament of 1295.",
          "sources": [
            "welshmed",
            "competitors",
            "edwardparl"
          ]
        }
      ]
    },
    {
      "id": "edward2",
      "type": "person",
      "title": "Edward II",
      "date": "1307–1327",
      "region": "England",
      "house": "plantagenet",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Edward I's son lost at Bannockburn and was removed from the throne in 1327. His son Edward III succeeded him.",
          "sources": [
            "bannockburnsrc",
            "edwardparl",
            "monarchs2"
          ]
        }
      ]
    },
    {
      "id": "edward3",
      "type": "person",
      "title": "Edward III",
      "date": "1327–1377",
      "region": "England",
      "house": "plantagenet",
      "volume": 2,
      "paragraphs": [
        {
          "text": "His claim to the French crown helped spark the Hundred Years' War. His sons' descendants later contended for England during the Wars of the Roses.",
          "sources": [
            "ed3src",
            "medeng"
          ]
        }
      ]
    },
    {
      "id": "richard2",
      "type": "person",
      "title": "Richard II",
      "date": "1377–1399",
      "region": "England",
      "house": "plantagenet",
      "volume": 2,
      "paragraphs": [
        {
          "text": "A grandson of Edward III, he became king as a child, faced the 1381 revolt and was deposed in favour of Henry IV in 1399. He died in captivity; precise circumstances remain debated.",
          "sources": [
            "rich2docs",
            "rich2src",
            "parlmed"
          ]
        }
      ]
    },
    {
      "id": "henry4",
      "type": "person",
      "title": "Henry IV (Bolingbroke)",
      "date": "1399–1413",
      "region": "England",
      "house": "lancaster",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Son of John of Gaunt and grandson of Edward III. He replaced Richard II and faced repeated challenges to his rule.",
          "sources": [
            "medeng",
            "ed3src",
            "monarchs2"
          ]
        }
      ]
    },
    {
      "id": "henry5",
      "type": "person",
      "title": "Henry V",
      "date": "1413–1422",
      "region": "England",
      "house": "lancaster",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Henry IV's son won at Agincourt and pursued the French crown. His infant son inherited England when he died.",
          "sources": [
            "medeng",
            "medteach",
            "hen6src"
          ]
        }
      ]
    },
    {
      "id": "henry6",
      "type": "person",
      "title": "Henry VI",
      "date": "1422–1461; 1470–1471",
      "region": "England",
      "house": "lancaster",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Became king as an infant. War losses and competing noble factions weakened his reign. Edward IV displaced him; his brief restoration ended in 1471.",
          "sources": [
            "hen6src",
            "medeng"
          ]
        }
      ]
    },
    {
      "id": "edward4",
      "type": "person",
      "title": "Edward IV",
      "date": "1461–1470; 1471–1483",
      "region": "England",
      "house": "york-house",
      "volume": 2,
      "paragraphs": [
        {
          "text": "The victorious son of Richard, Duke of York. Married Elizabeth Woodville; after a brief exile he regained the crown in 1471.",
          "sources": [
            "princes2",
            "medeng"
          ]
        }
      ]
    },
    {
      "id": "edward5",
      "type": "person",
      "title": "Edward V",
      "date": "April–June 1483 (uncrowned)",
      "region": "England",
      "house": "york-house",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Edward IV's son was displaced by his uncle Richard III before coronation. He and his brother disappeared from public view in the Tower.",
          "sources": [
            "princes2",
            "rich3src"
          ]
        }
      ]
    },
    {
      "id": "richard3",
      "type": "person",
      "title": "Richard III",
      "date": "1483–1485",
      "region": "England",
      "house": "york-house",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Brother of Edward IV, he took the crown after Edward V's accession. Defeat at Bosworth ended his reign and his life.",
          "sources": [
            "rich3src",
            "medeng"
          ]
        }
      ]
    },
    {
      "id": "henry7",
      "type": "person",
      "title": "Henry VII (Henry Tudor)",
      "date": "1485–1509",
      "region": "England",
      "house": "tudor",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Defeated Richard III, married Elizabeth of York and strengthened crown finances. Their daughter Margaret married James IV of Scotland.",
          "sources": [
            "hen7src"
          ]
        },
        {
          "text": "His descent through [[margaret-beaufort]] linked him to John of Gaunt, while [[edmund-tudor]] connected him to Welsh ancestry. The pedigree his government commissioned also included legendary figures; those are not included as factual ancestry.",
          "sources": [
            "rich3src",
            "welshancestry"
          ]
        }
      ]
    },
    {
      "id": "henry8",
      "type": "person",
      "title": "Henry VIII",
      "date": "1509–1547",
      "region": "England",
      "house": "tudor",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Henry VII's son married six times. The struggle for his preferred succession reshaped religion, law and government in England.",
          "sources": [
            "hen8src",
            "reformparl2",
            "wives2"
          ]
        }
      ]
    },
    {
      "id": "edward6",
      "type": "person",
      "title": "Edward VI",
      "date": "1547–1553",
      "region": "England",
      "house": "tudor",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Henry VIII's son by Jane Seymour became king at nine. His regents oversaw further Protestant reform; his attempted succession settlement favoured Jane Grey.",
          "sources": [
            "ed6src",
            "hen8src"
          ]
        }
      ]
    },
    {
      "id": "jane-grey",
      "type": "person",
      "title": "Lady Jane Grey",
      "date": "July 1553 (disputed, uncrowned)",
      "region": "England",
      "house": "tudor",
      "volume": 2,
      "paragraphs": [
        {
          "text": "A great-niece of Henry VIII, proclaimed after Edward VI's death. Mary displaced her after nine days. Jane was executed in 1554.",
          "sources": [
            "janesrc"
          ]
        },
        {
          "text": "Her mother was [[frances-brandon]], the daughter of [[mary-tudor]], Henry VIII's sister. This explains why Jane was a Tudor descendant without being Henry VIII's daughter.",
          "sources": [
            "tudorfamily",
            "claimants1562"
          ]
        }
      ]
    },
    {
      "id": "mary1",
      "type": "person",
      "title": "Mary I",
      "date": "1553–1558",
      "region": "England",
      "house": "tudor",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Daughter of Henry VIII and Catherine of Aragon. England returned to allegiance to Rome during her reign; persecution of Protestants accompanied that policy. She died without a surviving child.",
          "sources": [
            "mary1src",
            "tudorreligion"
          ]
        }
      ]
    },
    {
      "id": "elizabeth1",
      "type": "person",
      "title": "Elizabeth I",
      "date": "1558–1603",
      "region": "England",
      "house": "tudor",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Daughter of Henry VIII and Anne Boleyn. Re-established royal supremacy over the English church. She never married and was succeeded by the Scottish king James VI.",
          "sources": [
            "eliz1src",
            "religdates",
            "james1src"
          ]
        }
      ]
    },
    {
      "id": "becket",
      "type": "person",
      "title": "Thomas Becket",
      "date": "Archbishop 1162–1170",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Henry II's former adviser became Archbishop of Canterbury. Conflict over the authority of church and crown culminated in his murder in 1170.",
          "sources": [
            "henry2src"
          ]
        }
      ]
    },
    {
      "id": "langton",
      "type": "person",
      "title": "Stephen Langton",
      "date": "Archbishop from 1207",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Archbishop of Canterbury in the crisis that produced Magna Carta.",
          "sources": [
            "magna2",
            "magnacause"
          ]
        }
      ]
    },
    {
      "id": "montfort",
      "type": "person",
      "title": "Simon de Montfort",
      "date": "Died 1265",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "A leading baron in the reform movement against Henry III; summoned a Parliament including county and town representatives.",
          "sources": [
            "reform1258",
            "parlmed"
          ]
        }
      ]
    },
    {
      "id": "black-prince",
      "type": "person",
      "title": "Edward, the Black Prince",
      "date": "1330–1376",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Edward III's eldest son; father of Richard II. Died before his father and never became king.",
          "sources": [
            "ed3src",
            "rich2src"
          ]
        }
      ]
    },
    {
      "id": "john-gaunt",
      "type": "person",
      "title": "John of Gaunt",
      "date": "1340–1399",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "A son of Edward III and father of Henry IV. His descendants were central to the Lancastrian claim.",
          "sources": [
            "ed3src",
            "hen7src"
          ]
        }
      ]
    },
    {
      "id": "wat-tyler",
      "type": "person",
      "title": "Wat Tyler",
      "date": "Died 1381",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "A leader of the Peasants' Revolt. The uprising brought ordinary workers' grievances into direct conflict with royal government.",
          "sources": [
            "rich2src",
            "rich2docs"
          ]
        }
      ]
    },
    {
      "id": "york-duke",
      "type": "person",
      "title": "Richard, Duke of York",
      "date": "Died 1460",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "A rival to Henry VI and father of Edward IV and Richard III. The dynastic contest continued under his sons.",
          "sources": [
            "hen6src",
            "medeng",
            "princes2"
          ]
        }
      ]
    },
    {
      "id": "warwick",
      "type": "person",
      "title": "Richard Neville, Earl of Warwick",
      "date": "Died 1471",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "The powerful noble known as the Kingmaker. His alliance with Edward IV deteriorated; he later supported Henry VI's restoration.",
          "sources": [
            "princes2",
            "hen6src"
          ]
        }
      ]
    },
    {
      "id": "woodville",
      "type": "person",
      "title": "Elizabeth Woodville",
      "date": "Queen consort 1464–1483",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Wife of Edward IV, mother of Edward V, Richard of Shrewsbury and Elizabeth of York. Her marriage widened the political influence of her family.",
          "sources": [
            "princes2"
          ]
        }
      ]
    },
    {
      "id": "shrewsbury",
      "type": "person",
      "title": "Richard of Shrewsbury, Duke of York",
      "date": "Born 1473",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Edward V's younger brother. His fate, like his brother's, is uncertain after their disappearance.",
          "sources": [
            "princes2"
          ]
        }
      ]
    },
    {
      "id": "elizabeth-york",
      "type": "person",
      "title": "Elizabeth of York",
      "date": "Queen consort 1486–1503",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Edward IV's daughter married Henry VII, helping link the rival royal lines. Their descendants included Henry VIII and Margaret Tudor.",
          "sources": [
            "hen7src",
            "princes2"
          ]
        }
      ]
    },
    {
      "id": "margaret-tudor",
      "type": "person",
      "title": "Margaret Tudor",
      "date": "1489–1541",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Henry VII's daughter married James IV of Scotland. Her descendants connected the two royal families.",
          "sources": [
            "hen7src",
            "scotgene"
          ]
        }
      ]
    },
    {
      "id": "catherine-aragon",
      "type": "person",
      "title": "Catherine of Aragon",
      "date": "Queen consort 1509–1533",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Henry VIII's first wife and Mary I's mother. The annulment of her marriage was tied to England's break with Rome.",
          "sources": [
            "wives2",
            "reform2",
            "janesrc"
          ]
        }
      ]
    },
    {
      "id": "anne-boleyn",
      "type": "person",
      "title": "Anne Boleyn",
      "date": "Queen consort 1533–1536",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Henry VIII's second wife and Elizabeth I's mother. Executed after a treason trial that historians have strongly questioned.",
          "sources": [
            "wives2",
            "hen8src"
          ]
        }
      ]
    },
    {
      "id": "jane-seymour",
      "type": "person",
      "title": "Jane Seymour",
      "date": "Queen consort 1536–1537",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Henry VIII's third wife and mother of Edward VI. She died shortly after his birth.",
          "sources": [
            "wives2",
            "hen8src"
          ]
        }
      ]
    },
    {
      "id": "anne-cleves",
      "type": "person",
      "title": "Anne of Cleves",
      "date": "Queen consort 1540",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Henry VIII's fourth wife. Their marriage was annulled, and she survived him.",
          "sources": [
            "wives2"
          ]
        }
      ]
    },
    {
      "id": "catherine-howard",
      "type": "person",
      "title": "Catherine Howard",
      "date": "Queen consort 1540–1542",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Henry VIII's fifth wife. Executed during his reign.",
          "sources": [
            "wives2",
            "towerprison"
          ]
        }
      ]
    },
    {
      "id": "catherine-parr",
      "type": "person",
      "title": "Catherine Parr",
      "date": "Queen consort 1543–1547",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Henry VIII's sixth wife, who survived him. She was a published author and active in religious life.",
          "sources": [
            "wives2"
          ]
        }
      ]
    },
    {
      "id": "wolsey",
      "type": "person",
      "title": "Thomas Wolsey",
      "date": "Died 1530",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Cardinal and leading minister in Henry VIII's early reign. The failure to obtain the desired annulment precipitated his downfall.",
          "sources": [
            "hen8src",
            "tudor2"
          ]
        }
      ]
    },
    {
      "id": "thomas-more",
      "type": "person",
      "title": "Thomas More",
      "date": "Died 1535",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Former lord chancellor, executed after refusing to recognise the king's religious supremacy.",
          "sources": [
            "hen8src",
            "tudorparl",
            "towerprison"
          ]
        }
      ]
    },
    {
      "id": "thomas-cromwell",
      "type": "person",
      "title": "Thomas Cromwell",
      "date": "Died 1540",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Minister who helped guide legislation breaking with Rome and the dissolution of monasteries. Not Oliver Cromwell, the later republican leader.",
          "sources": [
            "reform2",
            "tudorintro"
          ]
        }
      ]
    },
    {
      "id": "robert-aske",
      "type": "person",
      "title": "Robert Aske",
      "date": "Died 1537",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Leading figure in the Pilgrimage of Grace, executed after the rebellion.",
          "sources": [
            "tudorteach"
          ]
        }
      ]
    },
    {
      "id": "somerset",
      "type": "person",
      "title": "Edward Seymour, Duke of Somerset",
      "date": "Died 1552",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Edward VI's maternal uncle and Lord Protector. Lost political power and was executed.",
          "sources": [
            "ed6src"
          ]
        }
      ]
    },
    {
      "id": "northumberland",
      "type": "person",
      "title": "John Dudley, Duke of Northumberland",
      "date": "Died 1553",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "A dominant figure in Edward VI's later government and supporter of Jane Grey's accession.",
          "sources": [
            "ed6src",
            "janesrc"
          ]
        }
      ]
    },
    {
      "id": "cecil",
      "type": "person",
      "title": "William Cecil, Lord Burghley",
      "date": "Died 1598",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "A major adviser to Elizabeth I and a central figure in the administration of her reign.",
          "sources": [
            "eliz1src"
          ]
        }
      ]
    },
    {
      "id": "raleigh",
      "type": "person",
      "title": "Walter Raleigh",
      "date": "Elizabethan courtier",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Courtier and promoter of English overseas expansion, which involved dispossession of Indigenous peoples.",
          "sources": [
            "tudor2"
          ]
        }
      ]
    },
    {
      "id": "shakespeare",
      "type": "person",
      "title": "William Shakespeare",
      "date": "1564–1616",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Playwright whose history plays shaped popular impressions of medieval kings. Plays are not a reliable substitute for the historical record.",
          "sources": [
            "tudor2",
            "macbeth"
          ]
        }
      ]
    },
    {
      "id": "donald3",
      "type": "person",
      "title": "Donald III",
      "date": "1093–1094; 1094–1097",
      "region": "Scotland",
      "house": "dunkeld",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Brother of Malcolm III; challenged by Duncan II before losing the throne to Edgar.",
          "sources": [
            "scotgene"
          ]
        }
      ]
    },
    {
      "id": "duncan2",
      "type": "person",
      "title": "Duncan II",
      "date": "1094",
      "region": "Scotland",
      "house": "dunkeld",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Son of Malcolm III; briefly displaced Donald III.",
          "sources": [
            "scotgene"
          ]
        }
      ]
    },
    {
      "id": "edgar-sc",
      "type": "person",
      "title": "Edgar of Scotland",
      "date": "1097–1107",
      "region": "Scotland",
      "house": "dunkeld",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Son of Malcolm III; succeeded after the conflict with Donald III.",
          "sources": [
            "scotgene"
          ]
        }
      ]
    },
    {
      "id": "alexander1",
      "type": "person",
      "title": "Alexander I",
      "date": "1107–1124",
      "region": "Scotland",
      "house": "dunkeld",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Son of Malcolm III; brother and successor of Edgar.",
          "sources": [
            "scotgene"
          ]
        }
      ]
    },
    {
      "id": "david1",
      "type": "person",
      "title": "David I",
      "date": "1124–1153",
      "region": "Scotland",
      "house": "dunkeld",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Son of Malcolm III and Margaret. His descendants formed the later Dunkeld line.",
          "sources": [
            "scotgene"
          ]
        }
      ]
    },
    {
      "id": "malcolm4",
      "type": "person",
      "title": "Malcolm IV",
      "date": "1153–1165",
      "region": "Scotland",
      "house": "dunkeld",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Grandson of David I; succeeded by his brother William.",
          "sources": [
            "scotgene"
          ]
        }
      ]
    },
    {
      "id": "william-lion",
      "type": "person",
      "title": "William I the Lion",
      "date": "1165–1214",
      "region": "Scotland",
      "house": "dunkeld",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Brother of Malcolm IV; father of Alexander II.",
          "sources": [
            "scotgene"
          ]
        }
      ]
    },
    {
      "id": "alexander2",
      "type": "person",
      "title": "Alexander II",
      "date": "1214–1249",
      "region": "Scotland",
      "house": "dunkeld",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Son of William the Lion; married Joan, daughter of King John, and later Mary de Coucy.",
          "sources": [
            "scotgene"
          ]
        }
      ]
    },
    {
      "id": "alexander3",
      "type": "person",
      "title": "Alexander III",
      "date": "1249–1286",
      "region": "Scotland",
      "house": "dunkeld",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Son of Alexander II; his death left a succession crisis that deepened when his granddaughter died.",
          "sources": [
            "scotgene"
          ]
        }
      ]
    },
    {
      "id": "maid-norway",
      "type": "person",
      "title": "Margaret, Maid of Norway",
      "date": "1286–1290 (uncrowned)",
      "region": "Scotland",
      "house": "dunkeld",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Granddaughter of Alexander III; died before being crowned, leaving rival claimants.",
          "sources": [
            "scotgene",
            "competitors"
          ]
        }
      ]
    },
    {
      "id": "john-balliol",
      "type": "person",
      "title": "John Balliol",
      "date": "1292–1296",
      "region": "Scotland",
      "house": "balliol",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Selected in Edward I's arbitration in 1292; the dynasty lost the throne during English intervention.",
          "sources": [
            "scotgene",
            "competitors"
          ]
        }
      ]
    },
    {
      "id": "robert-bruce",
      "type": "person",
      "title": "Robert I (the Bruce)",
      "date": "1306–1329",
      "region": "Scotland",
      "house": "bruce",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Took the crown in 1306 and won at Bannockburn in 1314.",
          "sources": [
            "scotgene",
            "bannockburnsrc"
          ]
        }
      ]
    },
    {
      "id": "david2",
      "type": "person",
      "title": "David II",
      "date": "1329–1371",
      "region": "Scotland",
      "house": "bruce",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Son of Robert I; his successor was Robert II, a nephew through Marjorie Bruce.",
          "sources": [
            "scotgene"
          ]
        }
      ]
    },
    {
      "id": "edward-balliol",
      "type": "person",
      "title": "Edward Balliol",
      "date": "Rival claimant, intermittently 1332–1356",
      "region": "Scotland",
      "house": "balliol",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Son of John Balliol; challenged David II's title.",
          "sources": [
            "scotgene"
          ]
        }
      ]
    },
    {
      "id": "robert2",
      "type": "person",
      "title": "Robert II",
      "date": "1371–1390",
      "region": "Scotland",
      "house": "stewart",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Son of Marjorie Bruce and Walter Stewart; first Stewart king.",
          "sources": [
            "scotgene"
          ]
        }
      ]
    },
    {
      "id": "robert3",
      "type": "person",
      "title": "Robert III",
      "date": "1390–1406",
      "region": "Scotland",
      "house": "stewart",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Son of Robert II and father of James I.",
          "sources": [
            "scotgene"
          ]
        }
      ]
    },
    {
      "id": "james-sc1",
      "type": "person",
      "title": "James I of Scotland",
      "date": "1406–1437",
      "region": "Scotland",
      "house": "stewart",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Son of Robert III; married Joan Beaufort, a descendant of Edward III.",
          "sources": [
            "scotgene"
          ]
        }
      ]
    },
    {
      "id": "james-sc2",
      "type": "person",
      "title": "James II of Scotland",
      "date": "1437–1460",
      "region": "Scotland",
      "house": "stewart",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Son of James I and Joan Beaufort; succeeded by his son James III.",
          "sources": [
            "scotgene"
          ]
        }
      ]
    },
    {
      "id": "james-sc3",
      "type": "person",
      "title": "James III of Scotland",
      "date": "1460–1488",
      "region": "Scotland",
      "house": "stewart",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Father of James IV.",
          "sources": [
            "scotgene"
          ]
        }
      ]
    },
    {
      "id": "james-sc4",
      "type": "person",
      "title": "James IV of Scotland",
      "date": "1488–1513",
      "region": "Scotland",
      "house": "stewart",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Married Margaret Tudor, joining the ancestry of later Scottish and English monarchs. Died in 1513.",
          "sources": [
            "scotgene"
          ]
        }
      ]
    },
    {
      "id": "james-sc5",
      "type": "person",
      "title": "James V of Scotland",
      "date": "1513–1542",
      "region": "Scotland",
      "house": "stewart",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Son of James IV and Margaret Tudor; succeeded by his infant daughter Mary.",
          "sources": [
            "scotgene"
          ]
        }
      ]
    },
    {
      "id": "mary-scots",
      "type": "person",
      "title": "Mary, Queen of Scots",
      "date": "1542–1567",
      "region": "Scotland",
      "house": "stewart",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Daughter of James V and Mary of Guise. Forced to abdicate in favour of her son in 1567; executed in England in 1587.",
          "sources": [
            "scotgene",
            "james6src",
            "james1src"
          ]
        }
      ]
    },
    {
      "id": "james6",
      "type": "person",
      "title": "James VI of Scotland / James I of England",
      "date": "Scotland 1567–1625; England from 1603",
      "region": "Scotland",
      "house": "stewart",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Son of Mary and Lord Darnley. Inherited England in 1603 through Tudor ancestry; the two kingdoms kept separate institutions.",
          "sources": [
            "scotgene",
            "james6src",
            "james1src"
          ]
        }
      ]
    },
    {
      "id": "margaret-sc",
      "type": "person",
      "title": "Margaret of Scotland",
      "date": "Died 1093",
      "region": "Scotland",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Wife of Malcolm III and mother of David I, Edgar and Alexander I.",
          "sources": [
            "scotgene"
          ]
        }
      ]
    },
    {
      "id": "henry-huntingdon",
      "type": "person",
      "title": "Henry, Earl of Huntingdon",
      "date": "Died 1152",
      "region": "Scotland",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Son of David I and father of Malcolm IV and William the Lion.",
          "sources": [
            "scotgene"
          ]
        }
      ]
    },
    {
      "id": "david-huntingdon",
      "type": "person",
      "title": "David, Earl of Huntingdon",
      "date": "Died 1219",
      "region": "Scotland",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Grandson of David I; his descendants included rival claimants to Scotland.",
          "sources": [
            "competitors",
            "scotgene"
          ]
        }
      ]
    },
    {
      "id": "marjorie-bruce",
      "type": "person",
      "title": "Marjorie Bruce",
      "date": "Died 1316",
      "region": "Scotland",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Daughter of Robert the Bruce and mother of Robert II.",
          "sources": [
            "scotgene"
          ]
        }
      ]
    },
    {
      "id": "walter-stewart",
      "type": "person",
      "title": "Walter Stewart",
      "date": "Died 1327",
      "region": "Scotland",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Husband of Marjorie Bruce and father of Robert II.",
          "sources": [
            "scotgene"
          ]
        }
      ]
    },
    {
      "id": "joan-beaufort",
      "type": "person",
      "title": "Joan Beaufort",
      "date": "Queen consort from 1424",
      "region": "Scotland",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Wife of James I of Scotland; granddaughter of John of Gaunt.",
          "sources": [
            "scotgene"
          ]
        }
      ]
    },
    {
      "id": "mary-guise",
      "type": "person",
      "title": "Mary of Guise",
      "date": "Died 1560",
      "region": "Scotland",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Wife of James V and mother of Mary, Queen of Scots.",
          "sources": [
            "scotgene"
          ]
        }
      ]
    },
    {
      "id": "darnley",
      "type": "person",
      "title": "Henry Stuart, Lord Darnley",
      "date": "Died 1567",
      "region": "Scotland",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Mary's second husband and father of James VI.",
          "sources": [
            "james6src",
            "scotgene"
          ]
        }
      ]
    },
    {
      "id": "wallace",
      "type": "person",
      "title": "William Wallace",
      "date": "Died 1305",
      "region": "Scotland",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Scottish resistance leader whose death preceded the victory at Bannockburn by nine years.",
          "sources": [
            "bannockblog"
          ]
        }
      ]
    },
    {
      "id": "llywelyn-great",
      "type": "person",
      "title": "Llywelyn ap Iorwerth (the Great)",
      "date": "Died 1240",
      "region": "Wales",
      "house": "aberffraw",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Extended the power of Gwynedd over much of Wales. His grandson later gained recognition as Prince of Wales.",
          "sources": [
            "welshmed"
          ]
        }
      ]
    },
    {
      "id": "llywelyn-last",
      "type": "person",
      "title": "Llywelyn ap Gruffudd (the Last)",
      "date": "Died 1282",
      "region": "Wales",
      "house": "aberffraw",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Recognised as Prince of Wales in 1267. War with Edward I ended with his death in 1282.",
          "sources": [
            "welshmed"
          ]
        }
      ]
    },
    {
      "id": "glyndwr",
      "type": "person",
      "title": "Owain Glyndŵr",
      "date": "Rebellion from 1400",
      "region": "Wales",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Led a revolt against English authority, claimed the title Prince of Wales and summoned an assembly at Machynlleth.",
          "sources": [
            "welshmed"
          ]
        }
      ]
    },
    {
      "id": "poynings",
      "type": "person",
      "title": "Edward Poynings",
      "date": "Chief governor in Ireland, 1490s",
      "region": "Ireland",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Associated with the legislation that restricted Irish parliamentary independence in 1494.",
          "sources": [
            "ireland2"
          ]
        }
      ]
    },
    {
      "id": "harrying",
      "type": "event",
      "title": "The Harrying of the North",
      "date": "1069–1070",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "After northern resistance, William's government devastated extensive areas, with severe consequences for civilians. Conquest was a process, not simply a single battle.",
          "sources": [
            "williamconq"
          ]
        }
      ]
    },
    {
      "id": "domesday",
      "type": "system",
      "title": "Domesday Book",
      "date": "1086",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Royal commissioners documented landholdings and their changes since 1066, helping the crown assess the resources available to it.",
          "sources": [
            "domesday2",
            "domguide"
          ]
        }
      ]
    },
    {
      "id": "common-law",
      "type": "system",
      "title": "Royal judges and common law",
      "date": "12th century",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Henry II expanded the work of travelling royal judges and juries. More consistent royal justice helped lay foundations for English common law.",
          "sources": [
            "henry2src"
          ]
        }
      ]
    },
    {
      "id": "anarchy",
      "type": "event",
      "title": "The Anarchy",
      "date": "1135–1154",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "The rival claims of Stephen and Matilda brought prolonged civil conflict. The 1153 settlement accepted Matilda's son Henry as Stephen's successor.",
          "sources": [
            "anarchy2"
          ]
        }
      ]
    },
    {
      "id": "lincoln",
      "type": "battle",
      "title": "Battle of Lincoln",
      "date": "1141",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Matilda's supporters captured Stephen, but the struggle for the crown continued.",
          "sources": [
            "anarchy2"
          ]
        }
      ]
    },
    {
      "id": "magna",
      "type": "system",
      "title": "Magna Carta",
      "date": "1215",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "John accepted a charter limiting arbitrary royal government under pressure from rebel barons. It was annulled soon afterwards and later reissued. Its original beneficiaries were not everyone equally.",
          "sources": [
            "magna2",
            "magnalegacy"
          ]
        }
      ]
    },
    {
      "id": "bouvines",
      "type": "battle",
      "title": "Battle of Bouvines",
      "date": "1214",
      "region": "France",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "A French victory ended hopes of John's immediate recovery of his lost continental territories and helped intensify his political crisis.",
          "sources": [
            "magnacause"
          ]
        }
      ]
    },
    {
      "id": "provisions",
      "type": "system",
      "title": "Provisions of Oxford",
      "date": "1258",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "A reform programme intended to subject Henry III's decisions to increased oversight by leading nobles and regular assemblies.",
          "sources": [
            "reform1258",
            "parlmed"
          ]
        }
      ]
    },
    {
      "id": "parliament1265",
      "type": "system",
      "title": "De Montfort's Parliament",
      "date": "1265",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "The rebel government summoned representatives of towns as well as counties, a significant step in the history of representation.",
          "sources": [
            "parlmed"
          ]
        }
      ]
    },
    {
      "id": "model-parliament",
      "type": "system",
      "title": "Model Parliament",
      "date": "1295",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Edward I's summons included churchmen, nobles and representatives of counties and towns. Taxation and war helped drive the evolution of Parliament.",
          "sources": [
            "edwardparl",
            "parlmed"
          ]
        }
      ]
    },
    {
      "id": "two-houses",
      "type": "system",
      "title": "Emergence of Lords and Commons",
      "date": "14th century",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "County and town representatives formed the Commons, distinct from the Lords. Their growing role in granting taxation gave them bargaining power.",
          "sources": [
            "parlmed",
            "edwardparl"
          ]
        }
      ]
    },
    {
      "id": "welsh-conquest",
      "type": "event",
      "title": "Edward I's conquest of Wales",
      "date": "1277–1284",
      "region": "Wales",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Successive wars ended the independent principality of Llywelyn. The 1284 settlement reorganised government in conquered Wales.",
          "sources": [
            "welshmed",
            "crown2"
          ]
        }
      ]
    },
    {
      "id": "scots-crisis",
      "type": "event",
      "title": "The Great Cause",
      "date": "1290–1292",
      "region": "Scotland",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "A dynastic crisis followed the Maid of Norway's death. Edward I acted as arbitrator after requiring recognition of his superiority; John Balliol won the decision.",
          "sources": [
            "competitors"
          ]
        }
      ]
    },
    {
      "id": "bannockburn",
      "type": "battle",
      "title": "Battle of Bannockburn",
      "date": "1314",
      "region": "Scotland",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Robert the Bruce defeated Edward II's army. The result strengthened Bruce's control but formal recognition of Scottish independence came later.",
          "sources": [
            "bannockburnsrc"
          ]
        }
      ]
    },
    {
      "id": "depose-edward",
      "type": "event",
      "title": "Deposition of Edward II",
      "date": "1327",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Edward II was removed from the throne; his son succeeded. Parliament's involvement illustrates the increasing significance of the political community beyond the monarch.",
          "sources": [
            "edwardparl"
          ]
        }
      ]
    },
    {
      "id": "hundred-years",
      "type": "battle",
      "title": "Hundred Years' War",
      "date": "1337–1453",
      "region": "France",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "A series of conflicts rather than one uninterrupted war, arising from claims to French lands and the crown. It ended with England losing almost all its French territory.",
          "sources": [
            "medwar",
            "ed3src",
            "hen6src"
          ]
        }
      ]
    },
    {
      "id": "agincourt",
      "type": "battle",
      "title": "Battle of Agincourt",
      "date": "1415",
      "region": "France",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Henry V won a major victory during the Hundred Years' War, but it did not end the wider conflict.",
          "sources": [
            "medteach",
            "medwar"
          ]
        }
      ]
    },
    {
      "id": "peasants-revolt",
      "type": "event",
      "title": "Peasants' Revolt",
      "date": "1381",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "War taxation helped provoke a widespread uprising involving peasants and artisans. Royal authority survived the crisis.",
          "sources": [
            "rich2docs",
            "rich2src"
          ]
        }
      ]
    },
    {
      "id": "depose-richard",
      "type": "event",
      "title": "Deposition of Richard II",
      "date": "1399",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "The replacement of Richard II by Henry IV shifted the crown to Lancaster and raised awkward questions about rightful inheritance.",
          "sources": [
            "parlmed",
            "medeng"
          ]
        }
      ]
    },
    {
      "id": "glyndwr-revolt",
      "type": "event",
      "title": "Owain Glyndŵr's revolt",
      "date": "1400 onward",
      "region": "Wales",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "The challenge to English rule involved a claim to the Welsh principality and attempts at independent government.",
          "sources": [
            "welshmed"
          ]
        }
      ]
    },
    {
      "id": "roses",
      "type": "battle",
      "title": "Wars of the Roses",
      "date": "1455–1487 (conventional wider span)",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "A series of conflicts between rival branches of Edward III's descendants. Bosworth in 1485 was the decisive dynastic change; further resistance followed.",
          "sources": [
            "medeng",
            "hen7src",
            "medwar",
            "yorkists2",
            "lancastrians2"
          ]
        }
      ]
    },
    {
      "id": "towton",
      "type": "battle",
      "title": "Battle of Towton",
      "date": "1461",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "A Yorkist victory during the Wars of the Roses helped secure Edward IV's claim to the throne.",
          "sources": [
            "medwar",
            "hen6src"
          ]
        }
      ]
    },
    {
      "id": "princes",
      "type": "oddity",
      "title": "What happened to the Princes in the Tower?",
      "date": "1483 onward",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Edward V and his brother Richard vanished from public view. Murder is widely suspected, but responsibility and their final fate are not established beyond doubt. Surviving evidence has limits.",
          "sources": [
            "princes2"
          ]
        }
      ]
    },
    {
      "id": "bosworth",
      "type": "battle",
      "title": "Battle of Bosworth",
      "date": "22 August 1485",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Richard III was defeated and killed; Henry Tudor established a new dynasty.",
          "sources": [
            "medteach",
            "rich3src"
          ]
        }
      ]
    },
    {
      "id": "poynings-law",
      "type": "system",
      "title": "Poynings' Law",
      "date": "1494",
      "region": "Ireland",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Legislation restricted the Irish Parliament's ability to introduce bills independently of the English crown and council.",
          "sources": [
            "ireland2"
          ]
        }
      ]
    },
    {
      "id": "ireland-lordship",
      "type": "system",
      "title": "Lordship and kingdom of Ireland",
      "date": "1171–1542",
      "region": "Ireland",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "English crown involvement followed Norman settlement. The lordship did not amount to uniform control over Ireland. Henry VIII later adopted the title King of Ireland under an act of the Irish Parliament.",
          "sources": [
            "ireland2",
            "crown2"
          ]
        }
      ]
    },
    {
      "id": "reformation",
      "type": "system",
      "title": "The break with Rome",
      "date": "1529–1536",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Acts of Parliament transferred ecclesiastical authority to the crown, with the 1534 Act of Supremacy a major landmark. Doctrinal and institutional changes continued under later monarchs.",
          "sources": [
            "reform2",
            "supremacy2"
          ]
        }
      ]
    },
    {
      "id": "dissolution",
      "type": "event",
      "title": "Dissolution of the monasteries",
      "date": "1536–1540",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "The crown closed religious houses and acquired or redistributed much of their property. Communities and religious life were transformed.",
          "sources": [
            "reform2",
            "tudorintro"
          ]
        }
      ]
    },
    {
      "id": "pilgrimage",
      "type": "event",
      "title": "Pilgrimage of Grace",
      "date": "1536–1537",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "A substantial northern uprising against religious changes and other grievances. Execution of leaders followed renewed resistance.",
          "sources": [
            "tudorintro",
            "tudorteach"
          ]
        }
      ]
    },
    {
      "id": "laws-wales",
      "type": "system",
      "title": "Laws in Wales Acts",
      "date": "1535 and 1542",
      "region": "Wales",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "The acts integrated Welsh administration and law with England and introduced Welsh representation in the English Parliament. Welsh was excluded from official legal and administrative use.",
          "sources": [
            "walesacts",
            "tudorparl"
          ]
        }
      ]
    },
    {
      "id": "kett-rebellion",
      "type": "event",
      "title": "Kett's Rebellion",
      "date": "1549",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Resistance in Norfolk to enclosure and other grievances contributed to the political crisis of Edward VI's protectorate.",
          "sources": [
            "ed6src"
          ]
        }
      ]
    },
    {
      "id": "jane-execution",
      "type": "event",
      "title": "Jane Grey's deposition and execution",
      "date": "1553–1554",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "The proclamation of Jane failed to overcome support for Mary. Jane was deposed in July 1553 and executed the following year.",
          "sources": [
            "janesrc"
          ]
        }
      ]
    },
    {
      "id": "mary-persecution",
      "type": "event",
      "title": "Religious persecution under Mary I",
      "date": "1553–1558",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Mary restored Catholicism; Protestants convicted of heresy were burned. The persecution became central to her later reputation.",
          "sources": [
            "tudorreligion",
            "mary1src"
          ]
        }
      ]
    },
    {
      "id": "settlement1559",
      "type": "system",
      "title": "Elizabethan religious settlement",
      "date": "1559",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Acts of Supremacy and Uniformity restored crown authority over the church and regulated worship. It did not eliminate religious coercion and disagreement.",
          "sources": [
            "religdates",
            "eliz1src"
          ]
        }
      ]
    },
    {
      "id": "mary-abdication",
      "type": "event",
      "title": "Mary, Queen of Scots: abdication and execution",
      "date": "1567; 1587",
      "region": "Scotland",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Mary was forced to give up the Scottish throne to her infant son. After fleeing to England she was held for years, tried and executed in 1587.",
          "sources": [
            "scotgene",
            "james6src",
            "tudorteach"
          ]
        }
      ]
    },
    {
      "id": "armada",
      "type": "battle",
      "title": "Spanish Armada",
      "date": "1588",
      "region": "Britain",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Spain's invasion fleet failed to overthrow Elizabeth's government. The conflict with Spain continued afterwards.",
          "sources": [
            "eliz1src",
            "tudorintro"
          ]
        }
      ]
    },
    {
      "id": "crowns1603",
      "type": "system",
      "title": "Union of the Crowns",
      "date": "1603",
      "region": "Britain",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "James VI of Scotland inherited England and Ireland's crowns following Elizabeth's death. A single monarch did not combine the Scottish and English Parliaments into one state; that came in 1707.",
          "sources": [
            "james1src",
            "crown2",
            "scotmed"
          ]
        }
      ]
    },
    {
      "id": "two-matildas",
      "type": "oddity",
      "title": "Matilda was not the only Matilda",
      "date": "1135–1154",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Empress Matilda, Henry I's daughter, and Matilda of Boulogne, Stephen's wife, belonged to opposing sides in the succession conflict. Their shared name can make accounts confusing.",
          "sources": [
            "anarchy2"
          ]
        }
      ]
    },
    {
      "id": "nine-days",
      "type": "oddity",
      "title": "The nine-day queen",
      "date": "July 1553",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Jane Grey's proclamation and removal lasted nine days by the usual reckoning. She did not receive a coronation.",
          "sources": [
            "janesrc"
          ]
        }
      ]
    },
    {
      "id": "three-siblings",
      "type": "oddity",
      "title": "Three royal siblings, three religious reigns",
      "date": "1547–1603",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Edward VI, Mary I and Elizabeth I shared a father but had different mothers; their religious policies differed sharply.",
          "sources": [
            "tudor2",
            "ed6src",
            "mary1src",
            "eliz1src"
          ]
        }
      ]
    },
    {
      "id": "p2-conquest",
      "type": "story",
      "title": "Winning a battle is not winning a kingdom",
      "date": "1066–1087",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "The last volume ended with [[william1]] taking the crown. England still had people willing to resist him. The new regime redistributed land, built castles and brought new elites into positions of power. It also retained parts of the older government.",
          "sources": [
            "williamconq"
          ]
        },
        {
          "text": "The [[harrying]] shows the cost of establishing control. Then the king sought a detailed account of his kingdom's resources. The [[domesday]] is a remarkable surviving record of that transformation.",
          "sources": [
            "williamconq",
            "domesday2"
          ]
        }
      ],
      "quiz": {
        "question": "What was the main purpose of the Domesday survey?",
        "choices": [
          "Count all future English monarchs",
          "Record land ownership, resources and values",
          "Introduce universal voting"
        ],
        "correct": 1,
        "explanation": "The survey recorded property and resources for royal administration."
      },
      "related": [
        "normandy",
        "hastings",
        "edgar2",
        "domesday"
      ],
      "investigations": [
        [
          "Investigate a government document",
          "domesday"
        ],
        [
          "See the human cost",
          "harrying"
        ]
      ]
    },
    {
      "id": "p2-anarchy",
      "type": "story",
      "title": "The daughter who should have been queen",
      "date": "1087–1154",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "After William I, his sons [[william2]] and [[henry1]] ruled. Henry's daughter [[matilda-empress]] was supposed to succeed him, but his nephew [[stephen]] obtained the crown instead.",
          "sources": [
            "williamconq",
            "anarchy2"
          ]
        },
        {
          "text": "Their contest dragged on. Matilda's supporters captured Stephen at [[lincoln]], yet she could not secure a coronation. Eventually the rivals accepted a settlement: Stephen would remain king and Matilda's son Henry would inherit.",
          "sources": [
            "anarchy2"
          ]
        }
      ],
      "quiz": {
        "question": "Who was named as Stephen's eventual successor?",
        "choices": [
          "Matilda's son Henry",
          "John of Gaunt",
          "William Wallace"
        ],
        "correct": 0,
        "explanation": "Henry became Henry II in 1154."
      },
      "related": [
        "blois",
        "anarchy",
        "geoffrey-anjou",
        "two-matildas"
      ],
      "investigations": [
        [
          "Trace the rival claims",
          "matilda-empress"
        ],
        [
          "Examine the settlement",
          "anarchy"
        ]
      ]
    },
    {
      "id": "p2-angevin",
      "type": "story",
      "title": "A king with land on both sides of the Channel",
      "date": "1154–1189",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "[[henry2]] held an extensive collection of territories. His marriage to [[eleanor]] added Aquitaine to his dynastic interests. Governing this collection required money and constant attention.",
          "sources": [
            "henry2src",
            "anarchy2"
          ]
        },
        {
          "text": "Henry strengthened [[common-law|royal justice]]. Yet a dispute over church authority ended in the murder of [[becket]]. His own sons also rebelled. Family connections were both the source of his power and a source of conflict.",
          "sources": [
            "henry2src"
          ]
        }
      ],
      "quiz": {
        "question": "What reform helped shape English common law?",
        "choices": [
          "Abolishing every court",
          "Expanding royal judges' work",
          "Transferring justice to France"
        ],
        "correct": 1,
        "explanation": "Regular royal justice helped consolidate common law."
      },
      "related": [
        "angevin",
        "eleanor",
        "becket"
      ],
      "investigations": [
        [
          "Follow the law",
          "common-law"
        ],
        [
          "Follow the conflict with the Church",
          "becket"
        ]
      ]
    },
    {
      "id": "p2-magna",
      "type": "story",
      "title": "The king who was made to bargain",
      "date": "1189–1216",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "[[richard1]] inherited Henry II's territories. His brother [[john1]] later lost Normandy and tried to finance its recovery. Defeat at [[bouvines]] worsened the situation.",
          "sources": [
            "monarchs2",
            "magnacause"
          ]
        },
        {
          "text": "Angry barons pressured John into accepting [[magna]] at Runnymede in 1215. This did not install democracy. Rather, it set out particular limits on the king's conduct. John had the charter annulled, and the country returned to war.",
          "sources": [
            "magna2",
            "magnalegacy"
          ]
        }
      ],
      "quiz": {
        "question": "Did Magna Carta immediately make England a democracy?",
        "choices": [
          "Yes",
          "No, it was initially a charter born of a baronial crisis",
          "Yes, and it abolished the crown"
        ],
        "correct": 1,
        "explanation": "Its later constitutional importance grew through reissues and reinterpretation."
      },
      "related": [
        "john1",
        "henry3",
        "magna"
      ],
      "investigations": [
        [
          "Read the charter's context",
          "magna"
        ],
        [
          "Investigate the defeat in France",
          "bouvines"
        ]
      ]
    },
    {
      "id": "p2-parliament",
      "type": "story",
      "title": "When the king needs money, Parliament gains leverage",
      "date": "1216–1295",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "[[henry3]] inherited a divided kingdom. Later his own nobles demanded reform through the [[provisions]]. One rebel leader, [[montfort]], summoned a Parliament that included representatives from towns.",
          "sources": [
            "magnalegacy",
            "reform1258",
            "parlmed"
          ]
        },
        {
          "text": "[[edward-long]] needed money for war. His [[model-parliament]] of 1295 helped normalise county and town representation. Kings still held enormous power, but consent to taxation was becoming a political bargaining tool.",
          "sources": [
            "edwardparl"
          ]
        }
      ],
      "quiz": {
        "question": "What distinguished the 1265 Parliament?",
        "choices": [
          "It permanently abolished kingship",
          "It included county and town representatives",
          "It established voting for every adult"
        ],
        "correct": 1,
        "explanation": "Representation expanded, but it was far from universal democracy."
      },
      "related": [
        "parliament1265",
        "model-parliament",
        "two-houses"
      ],
      "investigations": [
        [
          "Investigate the rebels' reforms",
          "provisions"
        ],
        [
          "Compare the later assembly",
          "model-parliament"
        ]
      ]
    },
    {
      "id": "p2-wales",
      "type": "story",
      "title": "The last independent prince",
      "date": "1240–1284",
      "region": "Wales",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "The power built by [[llywelyn-great]] did not create permanent Welsh unity. His grandson [[llywelyn-last]] was recognised as Prince of Wales in 1267.",
          "sources": [
            "welshmed"
          ]
        },
        {
          "text": "Edward I's wars against him ended with Llywelyn's death and the [[welsh-conquest]]. English authority now took a new shape in Wales, although later resistance proved that conquest did not end political disagreement.",
          "sources": [
            "welshmed",
            "crown2"
          ]
        }
      ],
      "quiz": {
        "question": "Which ruler was recognised as Prince of Wales in 1267?",
        "choices": [
          "Llywelyn ap Gruffudd",
          "Henry Tudor",
          "Robert the Bruce"
        ],
        "correct": 0,
        "explanation": "Llywelyn the Last received recognition from Henry III."
      },
      "related": [
        "aberffraw",
        "edward-long"
      ],
      "investigations": [
        [
          "Follow the Welsh prince",
          "llywelyn-last"
        ],
        [
          "Follow the English settlement",
          "welsh-conquest"
        ]
      ]
    },
    {
      "id": "p2-scots",
      "type": "story",
      "title": "Scotland's crown without a clear heir",
      "date": "1286–1329",
      "region": "Scotland",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "After [[alexander3]] died, his granddaughter [[maid-norway]] was the intended successor. She died in 1290, leaving several claims. [[scots-crisis|Edward I's arbitration]] selected John Balliol.",
          "sources": [
            "competitors",
            "scotgene"
          ]
        },
        {
          "text": "English intervention and Scottish resistance followed. [[wallace]] became a celebrated resistance figure. [[robert-bruce]] claimed the crown in 1306 and defeated Edward II at [[bannockburn]] in 1314. Scotland's independence was not simply a gift from the English king.",
          "sources": [
            "bannockblog",
            "bannockburnsrc",
            "scotmed"
          ]
        }
      ],
      "quiz": {
        "question": "Who won at Bannockburn?",
        "choices": [
          "Edward II",
          "Robert the Bruce",
          "John of Gaunt"
        ],
        "correct": 1,
        "explanation": "Robert I's victory strengthened his hold over Scotland."
      },
      "related": [
        "balliol",
        "bruce",
        "david2"
      ],
      "investigations": [
        [
          "Compare rival claims",
          "scots-crisis"
        ],
        [
          "Study the battle's significance",
          "bannockburn"
        ]
      ]
    },
    {
      "id": "p2-ireland",
      "type": "story",
      "title": "A lordship is not the same as a united kingdom",
      "date": "1169–1542",
      "region": "Ireland",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "English involvement in Ireland grew from Norman settlement and Henry II's intervention. The [[ireland-lordship|lordship]] was a claim to authority, not proof of uniform control over the island.",
          "sources": [
            "ireland2",
            "crown2"
          ]
        },
        {
          "text": "In 1494 [[poynings-law]] restricted Irish legislative independence. Under Henry VIII the Irish Parliament conferred the title King of Ireland. The new royal title did not resolve the struggle over actual government.",
          "sources": [
            "ireland2",
            "crown2"
          ]
        }
      ],
      "quiz": {
        "question": "How did the crown's title change under Henry VIII?",
        "choices": [
          "Lordship to kingdom of Ireland",
          "Ireland became part of Scotland",
          "Ireland abolished its monarchy"
        ],
        "correct": 0,
        "explanation": "The Irish Parliament conferred the title of king in the 1541–42 period."
      },
      "related": [
        "poynings",
        "henry8"
      ],
      "investigations": [
        [
          "Compare titles and territory",
          "ireland-lordship"
        ],
        [
          "Explore legislative restrictions",
          "poynings-law"
        ]
      ]
    },
    {
      "id": "p2-edwards",
      "type": "story",
      "title": "The king can lose his throne",
      "date": "1307–1377",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Edward II lost a crucial battle to Robert the Bruce. In 1327 he was removed and [[edward3]] succeeded him. The [[depose-edward|deposition]] was a dramatic demonstration that the crown depended on political support as well as inheritance.",
          "sources": [
            "bannockburnsrc",
            "edwardparl"
          ]
        },
        {
          "text": "Edward III's wars in France contributed to the long [[hundred-years|Hundred Years' War]]. The Commons and Lords became distinct parts of Parliament; their relationship to royal taxes grew increasingly important.",
          "sources": [
            "medwar",
            "ed3src",
            "parlmed"
          ]
        }
      ],
      "quiz": {
        "question": "Which event occurred in 1327?",
        "choices": [
          "Henry VIII broke with Rome",
          "Edward II was removed from power",
          "William I was crowned"
        ],
        "correct": 1,
        "explanation": "Edward III replaced his father Edward II."
      },
      "related": [
        "edward2",
        "two-houses",
        "black-prince"
      ],
      "investigations": [
        [
          "Explore Parliament's role",
          "two-houses"
        ],
        [
          "Examine the deposition",
          "depose-edward"
        ]
      ]
    },
    {
      "id": "p2-revolt",
      "type": "story",
      "title": "The people in the streets",
      "date": "1377–1399",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "[[richard2]] came to the throne as a boy. The war with France was expensive. Tax pressure contributed to the [[peasants-revolt]] of 1381, involving peasants, artisans and leaders such as [[wat-tyler]].",
          "sources": [
            "rich2docs",
            "rich2src"
          ]
        },
        {
          "text": "The monarchy survived the revolt but Richard's later conflict with leading nobles cost him his crown. Parliament's involvement in his removal set up a Lancastrian succession in 1399.",
          "sources": [
            "parlmed",
            "medeng"
          ]
        }
      ],
      "quiz": {
        "question": "What helped trigger the Peasants' Revolt?",
        "choices": [
          "The cost of warfare and taxation",
          "The creation of the United Kingdom",
          "The Norman invasion"
        ],
        "correct": 0,
        "explanation": "War-related taxation helped provoke widespread grievances."
      },
      "related": [
        "depose-richard",
        "john-gaunt",
        "henry4"
      ],
      "investigations": [
        [
          "Investigate popular grievances",
          "peasants-revolt"
        ],
        [
          "Follow a dynastic overthrow",
          "depose-richard"
        ]
      ]
    },
    {
      "id": "p2-lancaster",
      "type": "story",
      "title": "A victory abroad, a crisis at home",
      "date": "1399–1453",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "[[henry4]] replaced Richard II. His son [[henry5]] won at [[agincourt]], renewing the English war effort in France. But his early death left a baby on the throne.",
          "sources": [
            "medeng",
            "medteach",
            "hen6src"
          ]
        },
        {
          "text": "[[henry6]] inherited heavy commitments abroad and rival nobles at home. England lost its dominant position in France. The question of who could best rule became inseparable from a family dispute.",
          "sources": [
            "hen6src",
            "medwar",
            "medeng"
          ]
        }
      ],
      "quiz": {
        "question": "Did Agincourt end the Hundred Years' War?",
        "choices": [
          "Yes",
          "No, the war continued",
          "It began the Norman Conquest"
        ],
        "correct": 1,
        "explanation": "The battle was a major victory in a much longer struggle."
      },
      "related": [
        "lancaster",
        "hundred-years",
        "henry6"
      ],
      "investigations": [
        [
          "Trace Lancaster",
          "lancaster"
        ],
        [
          "See the French war",
          "hundred-years"
        ]
      ]
    },
    {
      "id": "p2-glyndwr",
      "type": "story",
      "title": "The revolt that challenged English rule again",
      "date": "1400 onward",
      "region": "Wales",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "More than a century after Llywelyn's death, [[glyndwr]] asserted a Welsh claim to independence. His followers challenged English rule and established political institutions of their own.",
          "sources": [
            "welshmed"
          ]
        },
        {
          "text": "The uprising shows why the history of the crown cannot be reduced to a list of English rulers. Welsh resistance and the later legal integration under the Tudors belong to different chapters of the same long story.",
          "sources": [
            "welshmed",
            "walesacts"
          ]
        }
      ],
      "quiz": {
        "question": "What did Owain Glyndŵr seek?",
        "choices": [
          "The throne of Denmark",
          "An independent Welsh political order",
          "The Tudor religious settlement"
        ],
        "correct": 1,
        "explanation": "His revolt sought to restore Welsh self-government."
      },
      "related": [
        "glyndwr-revolt",
        "laws-wales"
      ],
      "investigations": []
    },
    {
      "id": "p2-roses",
      "type": "story",
      "title": "The cousins who fought for England",
      "date": "1455–1471",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "The [[roses]] divided aristocratic factions with rival claims rooted in Edward III's descendants. [[york-duke]] challenged Henry VI; his son [[edward4]] eventually took the crown.",
          "sources": [
            "ed3src",
            "hen6src",
            "medeng"
          ]
        },
        {
          "text": "Edward's marriage to [[woodville]] altered court alliances. [[warwick]] later supported Henry VI's restoration. Edward returned to power in 1471. Changing loyalties mattered as much as the simple red-rose versus white-rose image.",
          "sources": [
            "princes2",
            "hen6src"
          ]
        },
        {
          "text": "The Lancastrian cause suffered a decisive reversal in 1471 at [[barnet]] and [[tewkesbury]]. Henry VI and his heir died. The surviving Tudor claim emerged from a different branch of the extended family.",
          "sources": [
            "hen6src",
            "rich3src"
          ]
        }
      ],
      "quiz": {
        "question": "What linked Lancaster and York?",
        "choices": [
          "Both descended from Edward III",
          "They were two unrelated foreign dynasties",
          "Both descended from Henry VIII"
        ],
        "correct": 0,
        "explanation": "They were rival branches of the wider Plantagenet family."
      },
      "related": [
        "lancaster",
        "york-house",
        "towton",
        "edmund-langley",
        "lionel",
        "margaret-anjou",
        "wakefield",
        "barnet",
        "tewkesbury",
        "henry6-death"
      ],
      "investigations": [
        [
          "Trace Lancaster's ancestry",
          "henry4"
        ],
        [
          "Trace York's ancestry",
          "york-duke"
        ]
      ]
    },
    {
      "id": "p2-tower",
      "type": "story",
      "title": "The two boys who vanished",
      "date": "1483–1485",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Edward IV died. His young son [[edward5]] was supposed to succeed, but his uncle Richard obtained the crown. Edward and his brother [[shrewsbury]] disappeared from public view.",
          "sources": [
            "princes2",
            "rich3src"
          ]
        },
        {
          "text": "The [[princes]] mystery endures because different accounts and later traditions cannot conclusively establish their fate. In 1485 Richard III fell at [[bosworth]], ending Yorkist royal rule.",
          "sources": [
            "princes2",
            "rich3src",
            "medteach"
          ]
        }
      ],
      "quiz": {
        "question": "What can surviving evidence definitively establish about the princes?",
        "choices": [
          "The exact person who killed them",
          "That they escaped to France",
          "Their disappearance, not their final fate or the identity of any killer"
        ],
        "correct": 2,
        "explanation": "A responsible investigation separates evidence from theories."
      },
      "related": [
        "richard3",
        "edward5",
        "henry7"
      ],
      "investigations": [
        [
          "Examine the disputed evidence",
          "princes"
        ],
        [
          "Follow the final battle",
          "bosworth"
        ]
      ]
    },
    {
      "id": "p2-tudor",
      "type": "story",
      "title": "How a new dynasty made itself legitimate",
      "date": "1485–1509",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "[[henry7]] defeated Richard III and established the Tudors. He married [[elizabeth-york]], the daughter of Edward IV, in 1486. Their marriage tied the former rivals together without making every claim disappear.",
          "sources": [
            "hen7src"
          ]
        },
        {
          "text": "Henry pursued tighter financial administration and dynastic marriage alliances. His daughter [[margaret-tudor]] married James IV of Scotland. That link would become decisive a century later.",
          "sources": [
            "hen7src"
          ]
        },
        {
          "text": "Henry's mother [[margaret-beaufort]] was central to his Lancastrian ancestry. His father's Welsh background also shaped his presentation of the dynasty. Explore [[tudor-legend]] to see the difference between a political pedigree and documented family history.",
          "sources": [
            "rich3src",
            "welshancestry"
          ]
        }
      ],
      "quiz": {
        "question": "Which Tudor marriage connected the later Scottish and English crowns?",
        "choices": [
          "Margaret Tudor and James IV",
          "Jane Seymour and Henry II",
          "Elizabeth I and Richard III"
        ],
        "correct": 0,
        "explanation": "Their descendants included James VI and I."
      },
      "related": [
        "tudor",
        "james-sc4",
        "james6",
        "margaret-beaufort",
        "edmund-tudor",
        "tudor-legend"
      ],
      "investigations": [
        [
          "Explore the union of rival families",
          "elizabeth-york"
        ],
        [
          "Follow the Scottish marriage",
          "margaret-tudor"
        ]
      ]
    },
    {
      "id": "p2-break",
      "type": "story",
      "title": "Six wives and a revolution in religion",
      "date": "1509–1536",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "[[henry8]] sought to end his marriage with [[catherine-aragon]], the mother of Mary. He married Anne Boleyn, and Parliament passed laws in the 1530s changing the relationship between England's church and Rome.",
          "sources": [
            "reform2",
            "wives2"
          ]
        },
        {
          "text": "[[thomas-cromwell]] helped guide the bills through Parliament. The [[reformation|Act of Supremacy]] was a major turning point: the crown asserted leadership of the English church. This was a transformation of government, not merely a royal marriage dispute.",
          "sources": [
            "reform2",
            "supremacy2",
            "reformparl2"
          ]
        }
      ],
      "quiz": {
        "question": "Who did the 1534 Act of Supremacy recognise as head of the English church?",
        "choices": [
          "The pope",
          "The English king",
          "The Scottish Parliament"
        ],
        "correct": 1,
        "explanation": "The act transferred ecclesiastical supremacy to Henry VIII."
      },
      "related": [
        "anne-boleyn",
        "wolsey",
        "thomas-more",
        "reformation"
      ],
      "investigations": [
        [
          "Study the institutional change",
          "reformation"
        ],
        [
          "Follow the minister",
          "thomas-cromwell"
        ]
      ]
    },
    {
      "id": "p2-henry-resistance",
      "type": "story",
      "title": "Reform reaches the villages",
      "date": "1536–1547",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "The [[dissolution]] changed local communities across England. The [[pilgrimage]] brought widespread resistance in the north. Its leaders, including Robert Aske, were executed after renewed rebellion.",
          "sources": [
            "tudorintro",
            "tudorteach"
          ]
        },
        {
          "text": "Henry's administration also integrated Welsh government through the [[laws-wales]]. Meanwhile his succession continued to shape his private life: Jane Seymour gave birth to Edward in 1537 and died shortly afterwards.",
          "sources": [
            "walesacts",
            "hen8src"
          ]
        }
      ],
      "quiz": {
        "question": "What were the rebels of the Pilgrimage of Grace opposing?",
        "choices": [
          "The union of 1707",
          "Religious and governmental changes under Henry VIII",
          "The coronation of William I"
        ],
        "correct": 1,
        "explanation": "Northern communities opposed the dissolution and other changes."
      },
      "related": [
        "robert-aske",
        "jane-seymour",
        "anne-cleves",
        "catherine-howard",
        "catherine-parr"
      ],
      "investigations": [
        [
          "Investigate resistance",
          "pilgrimage"
        ],
        [
          "Explore the Welsh legal changes",
          "laws-wales"
        ]
      ]
    },
    {
      "id": "p2-nine-days",
      "type": "story",
      "title": "The child king and the nine-day queen",
      "date": "1547–1554",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "[[edward6]] inherited the crown at nine. His uncle Somerset and later Northumberland shaped the government. More explicitly Protestant worship was introduced, while economic and religious grievances caused unrest.",
          "sources": [
            "ed6src"
          ]
        },
        {
          "text": "Before he died in 1553 Edward named [[jane-grey]] as his heir. Her supporters proclaimed her, but Mary gained decisive backing. Jane lost power within days and was executed in 1554.",
          "sources": [
            "ed6src",
            "janesrc"
          ]
        }
      ],
      "quiz": {
        "question": "Who displaced Jane Grey in 1553?",
        "choices": [
          "Elizabeth I",
          "Mary I",
          "Catherine Parr"
        ],
        "correct": 1,
        "explanation": "Mary, Henry VIII's eldest surviving child, secured the throne."
      },
      "related": [
        "somerset",
        "northumberland",
        "kett-rebellion",
        "jane-execution",
        "frances-brandon",
        "mary-tudor"
      ],
      "investigations": [
        [
          "Explore the disputed succession",
          "jane-grey"
        ],
        [
          "Investigate popular unrest",
          "kett-rebellion"
        ]
      ]
    },
    {
      "id": "p2-mary",
      "type": "story",
      "title": "The crown reverses the religious revolution",
      "date": "1553–1558",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "[[mary1]] restored Catholic religious authority and England's relationship with Rome. Protestant persecution followed; the later reputation of her rule is strongly bound to those executions.",
          "sources": [
            "mary1src",
            "tudorreligion"
          ]
        },
        {
          "text": "Her death with no surviving child left her half-sister Elizabeth to inherit. The same dynasty was able to reverse official religious policy more than once because the crown and Parliament had acquired new authority over it.",
          "sources": [
            "tudor2",
            "reformparl2",
            "religdates"
          ]
        }
      ],
      "quiz": {
        "question": "Which religion did Mary attempt to restore?",
        "choices": [
          "Roman Catholicism",
          "Norse paganism",
          "No established religion"
        ],
        "correct": 0,
        "explanation": "Mary returned England to Catholicism and papal allegiance."
      },
      "related": [
        "mary-persecution",
        "catherine-aragon",
        "three-siblings"
      ],
      "investigations": [
        [
          "Examine the persecution",
          "mary-persecution"
        ],
        [
          "Compare the siblings",
          "three-siblings"
        ]
      ]
    },
    {
      "id": "p2-stewarts",
      "type": "story",
      "title": "The other royal dynasty",
      "date": "1371–1567",
      "region": "Scotland",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "The Bruce dynasty gave way to [[stewart|the Stewarts]] through Robert the Bruce's daughter. Successive Jameses ruled Scotland. James IV's Tudor marriage connected two previously separate royal houses.",
          "sources": [
            "scotgene",
            "hen7src"
          ]
        },
        {
          "text": "[[james-sc5]] was succeeded by his daughter [[mary-scots]], still an infant. Her eventually forced abdication in 1567 installed her own infant son James. Her English ancestry and Catholic faith made her important in English politics as well.",
          "sources": [
            "james6src",
            "scotgene",
            "tudorteach"
          ]
        }
      ],
      "quiz": {
        "question": "Who became Scottish king after Mary's abdication?",
        "choices": [
          "James VI",
          "Henry VIII",
          "Edward IV"
        ],
        "correct": 0,
        "explanation": "Her infant son inherited the Scottish crown in 1567."
      },
      "related": [
        "robert2",
        "james-sc4",
        "mary-guise",
        "darnley"
      ],
      "investigations": [
        [
          "Follow the Stewart bloodline",
          "stewart"
        ],
        [
          "Examine Mary's downfall",
          "mary-abdication"
        ]
      ]
    },
    {
      "id": "p2-elizabeth",
      "type": "story",
      "title": "Two queens, one succession problem",
      "date": "1558–1587",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "[[elizabeth1]] restored royal control over the church through the [[settlement1559]]. Her rule had to balance religion, foreign conflict and succession. She had no children.",
          "sources": [
            "religdates",
            "eliz1src"
          ]
        },
        {
          "text": "Mary, Queen of Scots, sought refuge in England and was detained. Her claim made her an alternative for opponents of Elizabeth. After being convicted of involvement in a plot against Elizabeth, Mary was executed in 1587.",
          "sources": [
            "tudorteach",
            "scotgene"
          ]
        }
      ],
      "quiz": {
        "question": "Why was Mary a dynastic challenge to Elizabeth?",
        "choices": [
          "She was descended from Henry VII",
          "She was William the Conqueror's mother",
          "She already ruled England"
        ],
        "correct": 0,
        "explanation": "Tudor ancestry made Mary's claim politically significant."
      },
      "related": [
        "mary-abdication",
        "margaret-tudor",
        "cecil"
      ],
      "investigations": [
        [
          "Follow the succession connection",
          "margaret-tudor"
        ],
        [
          "Study the religious settlement",
          "settlement1559"
        ]
      ]
    },
    {
      "id": "p2-end",
      "type": "story",
      "title": "One monarch, separate kingdoms",
      "date": "1588–1603",
      "region": "Britain",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Elizabeth's government survived the [[armada]] in 1588. English overseas activity increased, and the Elizabethan court helped support a flourishing literary and cultural world. Neither cultural achievement nor imperial expansion was free of conflict.",
          "sources": [
            "eliz1src",
            "tudor2"
          ]
        },
        {
          "text": "In 1603 Elizabeth died and [[james6]] inherited England. The [[crowns1603]] united crowns in one person, not governments in one Parliament. The next volume begins with the challenge of governing those separate realms.",
          "sources": [
            "james1src",
            "crown2",
            "scotmed"
          ]
        }
      ],
      "quiz": {
        "question": "What actually happened in 1603?",
        "choices": [
          "The British Parliament was created",
          "The same king inherited the English and Scottish crowns",
          "The English monarchy was abolished"
        ],
        "correct": 1,
        "explanation": "The Union of the Crowns was a personal union; parliamentary union followed in 1707."
      },
      "related": [
        "tudor",
        "stewart",
        "raleigh",
        "shakespeare"
      ],
      "investigations": [
        [
          "Explore the coming constitutional challenge",
          "crowns1603"
        ],
        [
          "Trace the new king's ancestry",
          "james6"
        ]
      ]
    },
    {
      "id": "edmund-langley",
      "type": "person",
      "title": "Edmund of Langley, Duke of York",
      "date": "1341–1402",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Son of [[edward3]] and great-grandfather of Edward IV. His son Richard was Earl of Cambridge.",
          "sources": [
            "yorktitles"
          ]
        }
      ]
    },
    {
      "id": "cambridge",
      "type": "person",
      "title": "Richard of Conisburgh, Earl of Cambridge",
      "date": "Died 1415",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Son of Edmund of Langley and father of Richard, Duke of York.",
          "sources": [
            "yorktitles"
          ]
        }
      ]
    },
    {
      "id": "lionel",
      "type": "person",
      "title": "Lionel of Antwerp, Duke of Clarence",
      "date": "1338–1368",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Edward III's son whose descendants furnished the Duke of York with an additional claim through his mother's family.",
          "sources": [
            "hen6src",
            "lancastrians2"
          ]
        }
      ]
    },
    {
      "id": "margaret-beaufort",
      "type": "person",
      "title": "Lady Margaret Beaufort",
      "date": "1443–1509",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Mother of Henry VII and descendant of John of Gaunt. Her son's blood claim depended on her Lancastrian ancestry; she remained influential during his reign.",
          "sources": [
            "rich3src",
            "elizyorksrc",
            "tudorfamily"
          ]
        }
      ]
    },
    {
      "id": "john-beaufort",
      "type": "person",
      "title": "John Beaufort, Duke of Somerset",
      "date": "1404–1444",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Father of Margaret Beaufort and a member of the Beaufort branch of the Lancastrian family.",
          "sources": [
            "beasts",
            "rich3src"
          ]
        }
      ]
    },
    {
      "id": "edmund-tudor",
      "type": "person",
      "title": "Edmund Tudor",
      "date": "Died 1456",
      "region": "Wales",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Son of Owen Tudor and father of Henry VII. He died before Henry's birth.",
          "sources": [
            "welshancestry",
            "tudorfamily"
          ]
        }
      ]
    },
    {
      "id": "owen-tudor",
      "type": "person",
      "title": "Owen Tudor (Owain ap Maredudd)",
      "date": "Died 1461",
      "region": "Wales",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Welsh grandfather of Henry VII, through Edmund Tudor. Later dynastic accounts celebrated his Welsh ancestry.",
          "sources": [
            "welshancestry"
          ]
        }
      ]
    },
    {
      "id": "mary-tudor",
      "type": "person",
      "title": "Mary Tudor, Queen of France",
      "date": "1496–1533",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Daughter of Henry VII and Elizabeth of York, and grandmother of Lady Jane Grey through Frances Brandon. Distinguish her from Mary I of England.",
          "sources": [
            "tudorfamily",
            "claimants1562",
            "hen7src"
          ]
        }
      ]
    },
    {
      "id": "frances-brandon",
      "type": "person",
      "title": "Frances Brandon",
      "date": "1517–1559",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Daughter of Mary Tudor and mother of Lady Jane Grey.",
          "sources": [
            "tudorfamily",
            "claimants1562"
          ]
        }
      ]
    },
    {
      "id": "margaret-anjou",
      "type": "person",
      "title": "Margaret of Anjou",
      "date": "Queen consort 1445–1461; 1470–1471",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Henry VI's queen and a persistent supporter of his political cause and their son's succession.",
          "sources": [
            "hen6src"
          ]
        }
      ]
    },
    {
      "id": "edward-westminster",
      "type": "person",
      "title": "Edward of Westminster, Prince of Wales",
      "date": "1453–1471",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Son of Henry VI and Margaret of Anjou. Died during the Lancastrian defeat at Tewkesbury.",
          "sources": [
            "hen6src"
          ]
        }
      ]
    },
    {
      "id": "wakefield",
      "type": "battle",
      "title": "Battle of Wakefield",
      "date": "1460",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Richard, Duke of York died during the conflict, leaving his son Edward to carry the Yorkist claim.",
          "sources": [
            "hen6src"
          ]
        }
      ]
    },
    {
      "id": "barnet",
      "type": "battle",
      "title": "Battle of Barnet",
      "date": "1471",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Edward IV defeated Warwick's forces, helping end Henry VI's restoration.",
          "sources": [
            "hen6src"
          ]
        }
      ]
    },
    {
      "id": "tewkesbury",
      "type": "battle",
      "title": "Battle of Tewkesbury",
      "date": "1471",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Edward IV's victory destroyed the immediate Lancastrian dynastic challenge. Henry VI's son died in the battle and Henry died in the Tower soon afterwards.",
          "sources": [
            "hen6src",
            "lancastrians2"
          ]
        }
      ]
    },
    {
      "id": "henry6-death",
      "type": "event",
      "title": "The deaths of Henry VI and his heir",
      "date": "1471",
      "region": "England",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "After the defeats at Barnet and Tewkesbury, the Lancastrian royal line lost both Henry VI and his son. Henry's death in the Tower is generally understood as a killing, but the precise circumstances are uncertain.",
          "sources": [
            "hen6src",
            "lancastrians2"
          ]
        }
      ]
    },
    {
      "id": "tudor-legend",
      "type": "oddity",
      "title": "Henry Tudor's legendary family tree",
      "date": "Late 15th century",
      "region": "Wales",
      "house": "",
      "volume": 2,
      "paragraphs": [
        {
          "text": "Henry VII commissioned a pedigree to bolster his claim. It included supposed descent from Arthur and Brutus of Troy. Such legendary claims are not treated as documented parent–child relationships in this game.",
          "sources": [
            "welshancestry"
          ]
        }
      ]
    }
  ],
  "edges": [
    {
      "parent": "william1",
      "child": "william2",
      "sources": [
        "williamconq"
      ]
    },
    {
      "parent": "william1",
      "child": "henry1",
      "sources": [
        "williamconq"
      ]
    },
    {
      "parent": "henry1",
      "child": "matilda-empress",
      "sources": [
        "anarchy2"
      ]
    },
    {
      "parent": "matilda-empress",
      "child": "henry2",
      "sources": [
        "anarchy2"
      ]
    },
    {
      "parent": "geoffrey-anjou",
      "child": "henry2",
      "sources": [
        "anarchy2"
      ]
    },
    {
      "parent": "henry2",
      "child": "richard1",
      "sources": [
        "henry2src"
      ]
    },
    {
      "parent": "henry2",
      "child": "john1",
      "sources": [
        "henry2src"
      ]
    },
    {
      "parent": "eleanor",
      "child": "richard1",
      "sources": [
        "monarchs2"
      ]
    },
    {
      "parent": "eleanor",
      "child": "john1",
      "sources": [
        "monarchs2"
      ]
    },
    {
      "parent": "john1",
      "child": "henry3",
      "sources": [
        "magnalegacy"
      ]
    },
    {
      "parent": "henry3",
      "child": "edward-long",
      "sources": [
        "monarchs2"
      ]
    },
    {
      "parent": "edward-long",
      "child": "edward2",
      "sources": [
        "edwardparl"
      ]
    },
    {
      "parent": "edward2",
      "child": "edward3",
      "sources": [
        "monarchs2"
      ]
    },
    {
      "parent": "edward3",
      "child": "black-prince",
      "sources": [
        "ed3src"
      ]
    },
    {
      "parent": "edward3",
      "child": "john-gaunt",
      "sources": [
        "ed3src"
      ]
    },
    {
      "parent": "black-prince",
      "child": "richard2",
      "sources": [
        "rich2src"
      ]
    },
    {
      "parent": "john-gaunt",
      "child": "henry4",
      "sources": [
        "ed3src"
      ]
    },
    {
      "parent": "henry4",
      "child": "henry5",
      "sources": [
        "monarchs2"
      ]
    },
    {
      "parent": "henry5",
      "child": "henry6",
      "sources": [
        "hen6src"
      ]
    },
    {
      "parent": "york-duke",
      "child": "edward4",
      "sources": [
        "medeng"
      ]
    },
    {
      "parent": "york-duke",
      "child": "richard3",
      "sources": [
        "medeng"
      ]
    },
    {
      "parent": "edward4",
      "child": "edward5",
      "sources": [
        "princes2"
      ]
    },
    {
      "parent": "edward4",
      "child": "shrewsbury",
      "sources": [
        "princes2"
      ]
    },
    {
      "parent": "edward4",
      "child": "elizabeth-york",
      "sources": [
        "princes2"
      ]
    },
    {
      "parent": "woodville",
      "child": "edward5",
      "sources": [
        "princes2"
      ]
    },
    {
      "parent": "woodville",
      "child": "shrewsbury",
      "sources": [
        "princes2"
      ]
    },
    {
      "parent": "woodville",
      "child": "elizabeth-york",
      "sources": [
        "princes2"
      ]
    },
    {
      "parent": "henry7",
      "child": "henry8",
      "sources": [
        "hen7src"
      ]
    },
    {
      "parent": "henry7",
      "child": "margaret-tudor",
      "sources": [
        "hen7src"
      ]
    },
    {
      "parent": "elizabeth-york",
      "child": "henry8",
      "sources": [
        "hen7src"
      ]
    },
    {
      "parent": "elizabeth-york",
      "child": "margaret-tudor",
      "sources": [
        "hen7src"
      ]
    },
    {
      "parent": "henry8",
      "child": "edward6",
      "sources": [
        "tudor2"
      ]
    },
    {
      "parent": "henry8",
      "child": "mary1",
      "sources": [
        "tudor2"
      ]
    },
    {
      "parent": "henry8",
      "child": "elizabeth1",
      "sources": [
        "tudor2"
      ]
    },
    {
      "parent": "catherine-aragon",
      "child": "mary1",
      "sources": [
        "janesrc"
      ]
    },
    {
      "parent": "anne-boleyn",
      "child": "elizabeth1",
      "sources": [
        "hen8src"
      ]
    },
    {
      "parent": "jane-seymour",
      "child": "edward6",
      "sources": [
        "hen8src"
      ]
    },
    {
      "parent": "malcolm3",
      "child": "duncan2",
      "sources": [
        "scotgene"
      ]
    },
    {
      "parent": "malcolm3",
      "child": "edgar-sc",
      "sources": [
        "scotgene"
      ]
    },
    {
      "parent": "malcolm3",
      "child": "alexander1",
      "sources": [
        "scotgene"
      ]
    },
    {
      "parent": "malcolm3",
      "child": "david1",
      "sources": [
        "scotgene"
      ]
    },
    {
      "parent": "margaret-sc",
      "child": "edgar-sc",
      "sources": [
        "scotgene"
      ]
    },
    {
      "parent": "margaret-sc",
      "child": "alexander1",
      "sources": [
        "scotgene"
      ]
    },
    {
      "parent": "margaret-sc",
      "child": "david1",
      "sources": [
        "scotgene"
      ]
    },
    {
      "parent": "david1",
      "child": "henry-huntingdon",
      "sources": [
        "scotgene"
      ]
    },
    {
      "parent": "henry-huntingdon",
      "child": "malcolm4",
      "sources": [
        "scotgene"
      ]
    },
    {
      "parent": "henry-huntingdon",
      "child": "william-lion",
      "sources": [
        "scotgene"
      ]
    },
    {
      "parent": "henry-huntingdon",
      "child": "david-huntingdon",
      "sources": [
        "scotgene"
      ]
    },
    {
      "parent": "william-lion",
      "child": "alexander2",
      "sources": [
        "scotgene"
      ]
    },
    {
      "parent": "alexander2",
      "child": "alexander3",
      "sources": [
        "scotgene"
      ]
    },
    {
      "parent": "john-balliol",
      "child": "edward-balliol",
      "sources": [
        "scotgene"
      ]
    },
    {
      "parent": "robert-bruce",
      "child": "david2",
      "sources": [
        "scotgene"
      ]
    },
    {
      "parent": "robert-bruce",
      "child": "marjorie-bruce",
      "sources": [
        "scotgene"
      ]
    },
    {
      "parent": "marjorie-bruce",
      "child": "robert2",
      "sources": [
        "scotgene"
      ]
    },
    {
      "parent": "walter-stewart",
      "child": "robert2",
      "sources": [
        "scotgene"
      ]
    },
    {
      "parent": "robert2",
      "child": "robert3",
      "sources": [
        "scotgene"
      ]
    },
    {
      "parent": "robert3",
      "child": "james-sc1",
      "sources": [
        "scotgene"
      ]
    },
    {
      "parent": "james-sc1",
      "child": "james-sc2",
      "sources": [
        "scotgene"
      ]
    },
    {
      "parent": "joan-beaufort",
      "child": "james-sc2",
      "sources": [
        "scotgene"
      ]
    },
    {
      "parent": "james-sc2",
      "child": "james-sc3",
      "sources": [
        "scotgene"
      ]
    },
    {
      "parent": "james-sc3",
      "child": "james-sc4",
      "sources": [
        "scotgene"
      ]
    },
    {
      "parent": "james-sc4",
      "child": "james-sc5",
      "sources": [
        "scotgene"
      ]
    },
    {
      "parent": "margaret-tudor",
      "child": "james-sc5",
      "sources": [
        "scotgene"
      ]
    },
    {
      "parent": "james-sc5",
      "child": "mary-scots",
      "sources": [
        "scotgene"
      ]
    },
    {
      "parent": "mary-guise",
      "child": "mary-scots",
      "sources": [
        "scotgene"
      ]
    },
    {
      "parent": "mary-scots",
      "child": "james6",
      "sources": [
        "james6src"
      ]
    },
    {
      "parent": "darnley",
      "child": "james6",
      "sources": [
        "james6src"
      ]
    },
    {
      "parent": "edward3",
      "child": "edmund-langley",
      "sources": [
        "yorktitles"
      ]
    },
    {
      "parent": "edmund-langley",
      "child": "cambridge",
      "sources": [
        "yorktitles"
      ]
    },
    {
      "parent": "cambridge",
      "child": "york-duke",
      "sources": [
        "yorktitles"
      ]
    },
    {
      "parent": "edward3",
      "child": "lionel",
      "sources": [
        "hen6src"
      ]
    },
    {
      "parent": "margaret-beaufort",
      "child": "henry7",
      "sources": [
        "tudorfamily"
      ]
    },
    {
      "parent": "john-beaufort",
      "child": "margaret-beaufort",
      "sources": [
        "beasts"
      ]
    },
    {
      "parent": "owen-tudor",
      "child": "edmund-tudor",
      "sources": [
        "welshancestry"
      ]
    },
    {
      "parent": "edmund-tudor",
      "child": "henry7",
      "sources": [
        "tudorfamily"
      ]
    },
    {
      "parent": "henry7",
      "child": "mary-tudor",
      "sources": [
        "tudorfamily"
      ]
    },
    {
      "parent": "elizabeth-york",
      "child": "mary-tudor",
      "sources": [
        "tudorfamily"
      ]
    },
    {
      "parent": "mary-tudor",
      "child": "frances-brandon",
      "sources": [
        "tudorfamily"
      ]
    },
    {
      "parent": "frances-brandon",
      "child": "jane-grey",
      "sources": [
        "tudorfamily"
      ]
    },
    {
      "parent": "henry6",
      "child": "edward-westminster",
      "sources": [
        "hen6src"
      ]
    },
    {
      "parent": "margaret-anjou",
      "child": "edward-westminster",
      "sources": [
        "hen6src"
      ]
    }
  ],
  "ties": [
    [
      "henry2",
      "eleanor",
      "Spouses",
      "anarchy2"
    ],
    [
      "matilda-empress",
      "geoffrey-anjou",
      "Spouses",
      "anarchy2"
    ],
    [
      "william1",
      "stephen",
      "Grandfather / grandson",
      "anarchy2"
    ],
    [
      "matilda-empress",
      "stephen",
      "Cousins",
      "anarchy2"
    ],
    [
      "edward4",
      "woodville",
      "Spouses",
      "princes2"
    ],
    [
      "edward4",
      "richard3",
      "Brothers",
      "princes2"
    ],
    [
      "henry7",
      "elizabeth-york",
      "Spouses",
      "hen7src"
    ],
    [
      "margaret-tudor",
      "james-sc4",
      "Spouses",
      "hen7src"
    ],
    [
      "malcolm3",
      "margaret-sc",
      "Spouses",
      "scotgene"
    ],
    [
      "alexander3",
      "maid-norway",
      "Grandfather / granddaughter",
      "competitors"
    ],
    [
      "david2",
      "robert2",
      "Uncle / nephew",
      "scotgene"
    ],
    [
      "john-gaunt",
      "joan-beaufort",
      "Grandfather / granddaughter",
      "scotgene"
    ],
    [
      "marjorie-bruce",
      "walter-stewart",
      "Spouses",
      "scotgene"
    ],
    [
      "mary-scots",
      "darnley",
      "Spouses",
      "james6src"
    ],
    [
      "llywelyn-great",
      "llywelyn-last",
      "Grandfather / grandson",
      "welshmed"
    ],
    [
      "henry8",
      "catherine-aragon",
      "Spouses (at different times)",
      "wives2"
    ],
    [
      "henry8",
      "anne-boleyn",
      "Spouses (at different times)",
      "wives2"
    ],
    [
      "henry8",
      "jane-seymour",
      "Spouses (at different times)",
      "wives2"
    ],
    [
      "henry8",
      "anne-cleves",
      "Spouses (at different times)",
      "wives2"
    ],
    [
      "henry8",
      "catherine-howard",
      "Spouses (at different times)",
      "wives2"
    ],
    [
      "henry8",
      "catherine-parr",
      "Spouses (at different times)",
      "wives2"
    ],
    [
      "lionel",
      "york-duke",
      "Maternal-line ancestor / descendant",
      "hen6src"
    ],
    [
      "john-gaunt",
      "margaret-beaufort",
      "Great-grandfather / great-granddaughter",
      "rich3src"
    ],
    [
      "henry6",
      "margaret-anjou",
      "Spouses",
      "hen6src"
    ]
  ],
  "updates": {
    "william1": {
      "date": "1066–1087",
      "paragraphs": [
        {
          "text": "Duke of Normandy, rival claimant and victor at Hastings. Crowned on Christmas Day 1066.",
          "sources": [
            "events",
            "hast"
          ]
        },
        {
          "text": "After his coronation William consolidated power through land redistribution and castles, confronted resistance in northern England, and commissioned the [[domesday]] survey. His sons [[william2]] and [[henry1]] later became kings.",
          "sources": [
            "williamconq",
            "domesday2"
          ]
        }
      ]
    },
    "normandy": {
      "date": "1066–1135 (English royal line)",
      "title": "House of Normandy",
      "paragraphs": [
        {
          "text": "[[william1]] was Duke of Normandy before winning England. His victory begins the next phase of this game.",
          "sources": [
            "hast",
            "events"
          ]
        },
        {
          "text": "The English crown passed to William's sons William II and Henry I. After Henry's death, contested succession led to [[anarchy]].",
          "sources": [
            "williamconq",
            "anarchy2"
          ]
        }
      ]
    },
    "dunkeld": {
      "date": "1034–1290, interrupted",
      "paragraphs": [
        {
          "text": "[[duncan1]] inherited through his mother, a daughter of [[malcolm2]]. His son [[malcolm3]] eventually restored that line to power after the reigns of [[macbeth1|Macbeth]] and [[lulach1|Lulach]].",
          "sources": [
            "duncan",
            "scotgene",
            "malcolm"
          ]
        },
        {
          "text": "Later rulers included [[david1]], [[william-lion]] and [[alexander3]]. The death of Margaret, Maid of Norway, led to the contested Scottish succession.",
          "sources": [
            "scotgene",
            "competitors"
          ]
        }
      ]
    },
    "finale": {
      "related": [
        "william1",
        "normandy",
        "edgar2",
        "p2-conquest"
      ]
    }
  }
};
const D=globalThis.HISTORY; for(const r of D.records){r.volume=r.volume||1;if(P.updates[r.id])Object.assign(r,P.updates[r.id]);} Object.assign(D.sources,P.sources); D.records.push(...P.records); D.edges.push(...P.edges); D.ties.push(...P.ties);D.version='2.0.0-phase2';})();
