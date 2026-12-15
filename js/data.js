/* ============================================================
   I LIKE EXAM — content store (admin panel se bani)
   Notes, jile, rajya, exams, tricks — prashn js/questions.js me hain.
   ============================================================ */
window.DATA = {
 "site": {
  "name": "I LIKE EXAM",
  "tag": "Taiyari ka bharosemand saathi",
  "notes": "Is site ka sara likha hua content original hai. Factual data (jile, rajya, samvidhan ke anuched) sarkari/jan-sansmrutik strot se hai."
 },
 "subjects": [
  {
   "id": "rajasthan",
   "name": "Rajasthan GK",
   "hi": "राजस्थान अध्ययन",
   "icon": "🏰",
   "notes": [
    {
     "id": "rajasthan-n1",
     "title": "राजस्थान का सामान्य परिचय",
     "hi": "राजस्थान का सामान्य परिचय",
     "mins": 5,
     "html": "\u003cbr>\u003ch3>\u003cb>राजस्थान – सामान्य परिचय\u003c/b>\u003c/h3>\u003cp>\u003cb>(राजस्थान गठन, जिले एवं संभाग)\u003c/b>\u003c/p>\u003ch2>\u003cb>विषय सूची\u003c/b>\u003c/h2>\u003cp>A. राजस्थान परिचय\u003cbr>B. राजस्थान का गठन\u003cbr>C. राजस्थान के जिले\u003cbr>D. राजस्थान के संभाग\u003c/p>\u003ch2>\u003cb>A. राजस्थान परिचय\u003c/b>\u003c/h2>\u003cp>➤ राजस्थान एक प्राचीन भौगोलिक प्रदेश रहा है। हालांकि भूभागीय हलचल (प्लेट विवर्तनिकी) एवं जलवायु परिवर्तनों के कारण सम्पूर्ण परिदृश्य में समय-समय पर बदलाव हुआ है।\u003c/p>\u003cp>➤ राजस्थान में सांस्कृतिक, ऐतिहासिक एवं भौगोलिक आधारों पर विभिन्न क्षेत्रों का नामकरण हुआ है जिसमें 'राजस्थान शब्द' भी शामिल है।\u003c/p>\u003cp>➤ राजस्थान को ऋग्वेद (वैदिक काल) में 'ब्रह्मवर्त' एवं रामायण में 'मरुकांतर' के रूप में जाना गया है।\u003c/p>\u003cp>➤ आधुनिक समय में राजस्थान के लिए जॉर्ज थॉमस ने 'राजपूताना' (सन 1800 ई.) शब्द का प्रयोग किया जबकि कर्नल जेम्स टॉड ने अपनी पुस्तक \u003cb>\"एनाल्स एंड एंटीक्विटीज ऑफ राजस्थान\"\u003c/b> (अन्य नाम – सेंट्रल एंड वेस्टर्न राजपूत स्टेट्स ऑफ इंडिया, 1829 ई.) में सर्वप्रथम राजस्थान शब्द का प्रयोग किया।\u003c/p>\u003cp>➤ इस पुस्तक का हिंदी अनुवाद गौरीशंकर हीराचंद ओझा द्वारा किया गया।\u003c/p>\u003ch2>\u003cb>B. राजस्थान का गठन / एकीकरण\u003c/b>\u003c/h2>\u003cp>➤ देश को एकीकृत एवं संगठित करने के लिए सरदार वल्लभभाई पटेल एवं वी.पी. मेनन के नेतृत्व में एकीकरण प्रक्रिया को शुरू किया गया।\u003c/p>\u003cp>➤ राजस्थान कुल 19 रियासतों, 3 ठिकानों (लावा, कुशलगढ़ एवं नीमराणा) एवं अजमेर-मेरवाड़ा क्षेत्र में विभाजित था।\u003c/p>\u003ch3>\u003cb>राजस्थान एकीकरण के सात चरण\u003c/b>\u003c/h3>\u003ctable>\u003ctbody>\u003ctr>\u003cth>\u003cp>चरण\u003c/p>\u003c/th>\u003cth>\u003cp>निर्मित संघ\u003c/p>\u003c/th>\u003cth>\u003cp>तिथि\u003c/p>\u003c/th>\u003c/tr>\u003ctr>\u003ctd>\u003cp>प्रथम\u003c/p>\u003c/td>\u003ctd>\u003cp>मत्स्य संघ\u003c/p>\u003c/td>\u003ctd>\u003cp>17/18 मार्च, 1948\u003c/p>\u003c/td>\u003c/tr>\u003ctr>\u003ctd>\u003cp>द्वितीय\u003c/p>\u003c/td>\u003ctd>\u003cp>पूर्व राजस्थान संघ\u003c/p>\u003c/td>\u003ctd>\u003cp>25 मार्च, 1948\u003c/p>\u003c/td>\u003c/tr>\u003ctr>\u003ctd>\u003cp>तृतीय\u003c/p>\u003c/td>\u003ctd>\u003cp>संयुक्त राजस्थान\u003c/p>\u003c/td>\u003ctd>\u003cp>18 अप्रैल, 1948\u003c/p>\u003c/td>\u003c/tr>\u003ctr>\u003ctd>\u003cp>चतुर्थ\u003c/p>\u003c/td>\u003ctd>\u003cp>वृहत राजस्थान\u003c/p>\u003c/td>\u003ctd>\u003cp>30 मार्च, 1949\u003c/p>\u003c/td>\u003c/tr>\u003ctr>\u003ctd>\u003cp>पंचम\u003c/p>\u003c/td>\u003ctd>\u003cp>संयुक्त वृहत राजस्थान\u003c/p>\u003c/td>\u003ctd>\u003cp>15 मई, 1949\u003c/p>\u003c/td>\u003c/tr>\u003ctr>\u003ctd>\u003cp>छठा\u003c/p>\u003c/td>\u003ctd>\u003cp>राजस्थान संघ\u003c/p>\u003c/td>\u003ctd>\u003cp>26 जनवरी, 1950\u003c/p>\u003c/td>\u003c/tr>\u003ctr>\u003ctd>\u003cp>सातवाँ\u003c/p>\u003c/td>\u003ctd>\u003cp>पुनर्गठित / वर्तमान राजस्थान\u003c/p>\u003c/td>\u003ctd>\u003cp>1 नवम्बर, 1956\u003c/p>\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>\u003cb>प्रथम चरण – मत्स्य संघ\u003c/b>\u003c/p>\u003cp>अलवर, भरतपुर, धौलपुर, करौली आदि रियासतें।\u003c/p>\u003cp>\u003cb>द्वितीय चरण – पूर्व राजस्थान संघ\u003c/b>\u003c/p>\u003cp>बींसवाड़ा, बूंदी, डूंगरपुर, झालावाड़, कोटा, किशनगढ़, प्रतापगढ़, शाहपुरा, टोंक (कुशलगढ़)।\u003c/p>\u003cp>\u003cb>तृतीय चरण – संयुक्त राजस्थान\u003c/b>\u003c/p>\u003cp>पूर्व राजस्थान संघ + उदयपुर।\u003c/p>\u003cp>\u003cb>चतुर्थ चरण – वृहत राजस्थान\u003c/b>\u003c/p>\u003cp>संयुक्त राजस्थान + जयपुर, जोधपुर, जैसलमेर, बीकानेर आदि।\u003c/p>\u003cp>\u003cb>पंचम चरण – संयुक्त वृहत राजस्थान\u003c/b>\u003c/p>\u003cp>वृहत राजस्थान + मत्स्य संघ।\u003c/p>\u003cp>\u003cb>छठा चरण – राजस्थान संघ\u003c/b>\u003c/p>\u003cp>संयुक्त वृहत राजस्थान + सिरोही (आबू-देहलवाड़ा को छोड़कर)।\u003c/p>\u003cp>\u003cb>सातवाँ चरण – पुनर्गठित / वर्तमान राजस्थान\u003c/b>\u003c/p>\u003cp>राजस्थान संघ + आबू-देहलवाड़ा + अजमेर-मेरवाड़ा + सुनेल टप्पा (जबकि सिरोंज का विलय मध्यप्रदेश में किया गया)।\u003c/p>\u003cp>नोट – मूल पुस्तक के अनुसार वी.पी. मेनन के अनुसार मत्स्य संघ का उद्घाटन 18 मार्च 1948 को माना गया।\u003c/p>\u003cp>➤ उपरोक्त एकीकरण के बाद राजस्थान को प्रशासनिक दृष्टि से 5 संभागों एवं 26 जिलों में बाँटा गया।\u003c/p>\u003ch2>\u003cb>C. राजस्थान के जिले\u003c/b>\u003c/h2>\u003cul>\u003cli>\u003cp>एकीकरण के अंतिम चरण (1 नवम्बर, 1956) के समय 26 जिले थे।\u003c/p>\u003c/li>\u003cli>\u003cp>वर्तमान में पुस्तक के अनुसार राजस्थान में कुल 41 जिले हैं, जिनका क्रम निम्नलिखित रूप से रहा है।\u003c/p>\u003c/li>\u003c/ul>\u003ch3>\u003cb>नए जिलों का गठन\u003c/b>\u003c/h3>\u003ctable>\u003ctbody>\u003ctr>\u003cth>\u003cp>क्र.सं.\u003c/p>\u003c/th>\u003cth>\u003cp>नया जिला\u003c/p>\u003c/th>\u003cth>\u003cp>मूल जिला\u003c/p>\u003c/th>\u003cth>\u003cp>गठन तिथि\u003c/p>\u003c/th>\u003c/tr>\u003ctr>\u003ctd>\u003cp>27वाँ\u003c/p>\u003c/td>\u003ctd>\u003cp>धौलपुर\u003c/p>\u003c/td>\u003ctd>\u003cp>भरतपुर\u003c/p>\u003c/td>\u003ctd>\u003cp>15 अप्रैल, 1982\u003c/p>\u003c/td>\u003c/tr>\u003ctr>\u003ctd>\u003cp>28वाँ\u003c/p>\u003c/td>\u003ctd>\u003cp>बारां (B)\u003c/p>\u003c/td>\u003ctd>\u003cp>कोटा\u003c/p>\u003c/td>\u003ctd>\u003cp>10 अप्रैल, 1991\u003c/p>\u003c/td>\u003c/tr>\u003ctr>\u003ctd>\u003cp>29वाँ\u003c/p>\u003c/td>\u003ctd>\u003cp>दौसा\u003c/p>\u003c/td>\u003ctd>\u003cp>जयपुर\u003c/p>\u003c/td>\u003ctd>\u003cp>10 अप्रैल, 1991\u003c/p>\u003c/td>\u003c/tr>\u003ctr>\u003ctd>\u003cp>30वाँ\u003c/p>\u003c/td>\u003ctd>\u003cp>राजसमंद (R)\u003c/p>\u003c/td>\u003ctd>\u003cp>उदयपुर\u003c/p>\u003c/td>\u003ctd>\u003cp>10 अप्रैल, 1991\u003c/p>\u003c/td>\u003c/tr>\u003ctr>\u003ctd>\u003cp>31वाँ\u003c/p>\u003c/td>\u003ctd>\u003cp>हनुमानगढ़\u003c/p>\u003c/td>\u003ctd>\u003cp>श्रीगंगानगर\u003c/p>\u003c/td>\u003ctd>\u003cp>12 जुलाई, 1994\u003c/p>\u003c/td>\u003c/tr>\u003ctr>\u003ctd>\u003cp>32वाँ\u003c/p>\u003c/td>\u003ctd>\u003cp>करौली\u003c/p>\u003c/td>\u003ctd>\u003cp>सवाई माधोपुर\u003c/p>\u003c/td>\u003ctd>\u003cp>19 जुलाई, 1997\u003c/p>\u003c/td>\u003c/tr>\u003ctr>\u003ctd>\u003cp>33वाँ\u003c/p>\u003c/td>\u003ctd>\u003cp>प्रतापगढ़\u003c/p>\u003c/td>\u003ctd>\u003cp>चित्तौड़गढ़, उदयपुर, बाँसवाड़ा\u003c/p>\u003c/td>\u003ctd>\u003cp>26 जनवरी, 2008\u003c/p>\u003c/td>\u003c/tr>\u003ctr>\u003ctd>\u003cp>34वाँ\u003c/p>\u003c/td>\u003ctd>\u003cp>बालोतरा\u003c/p>\u003c/td>\u003ctd>\u003cp>बाड़मेर\u003c/p>\u003c/td>\u003ctd>\u003cp>7 अगस्त, 2023\u003c/p>\u003c/td>\u003c/tr>\u003ctr>\u003ctd>\u003cp>35वाँ\u003c/p>\u003c/td>\u003ctd>\u003cp>ब्यावर\u003c/p>\u003c/td>\u003ctd>\u003cp>अजमेर, पाली, राजसमंद, भीलवाड़ा\u003c/p>\u003c/td>\u003ctd>\u003cp>7 अगस्त, 2023\u003c/p>\u003c/td>\u003c/tr>\u003ctr>\u003ctd>\u003cp>36वाँ\u003c/p>\u003c/td>\u003ctd>\u003cp>डीग\u003c/p>\u003c/td>\u003ctd>\u003cp>भरतपुर\u003c/p>\u003c/td>\u003ctd>\u003cp>7 अगस्त, 2023\u003c/p>\u003c/td>\u003c/tr>\u003ctr>\u003ctd>\u003cp>37वाँ\u003c/p>\u003c/td>\u003ctd>\u003cp>डीडवाना-कुचामन\u003c/p>\u003c/td>\u003ctd>\u003cp>नागौर\u003c/p>\u003c/td>\u003ctd>\u003cp>7 अगस्त, 2023\u003c/p>\u003c/td>\u003c/tr>\u003ctr>\u003ctd>\u003cp>38वाँ\u003c/p>\u003c/td>\u003ctd>\u003cp>खैरथल-तिजारा\u003c/p>\u003c/td>\u003ctd>\u003cp>अलवर\u003c/p>\u003c/td>\u003ctd>\u003cp>7 अगस्त, 2023\u003c/p>\u003c/td>\u003c/tr>\u003ctr>\u003ctd>\u003cp>39वाँ\u003c/p>\u003c/td>\u003ctd>\u003cp>कोटपूतली-बहरोड़\u003c/p>\u003c/td>\u003ctd>\u003cp>जयपुर व अलवर\u003c/p>\u003c/td>\u003ctd>\u003cp>7 अगस्त, 2023\u003c/p>\u003c/td>\u003c/tr>\u003ctr>\u003ctd>\u003cp>40वाँ\u003c/p>\u003c/td>\u003ctd>\u003cp>फलोदी\u003c/p>\u003c/td>\u003ctd>\u003cp>जोधपुर-जैसलमेर\u003c/p>\u003c/td>\u003ctd>\u003cp>7 अगस्त, 2023\u003c/p>\u003c/td>\u003c/tr>\u003ctr>\u003ctd>\u003cp>41वाँ\u003c/p>\u003c/td>\u003ctd>\u003cp>सलूम्बर\u003c/p>\u003c/td>\u003ctd>\u003cp>उदयपुर\u003c/p>\u003c/td>\u003ctd>\u003cp>7 अगस्त, 2023\u003c/p>\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003cp>\u003cb>नोट:\u003c/b> एक तिथि पर दो या उससे अधिक जिले बनने पर उनका क्रम अंग्रेजी वर्णमाला क्रम (A to Z) के आधार पर माना जायेगा।\u003c/p>\u003ch2>\u003cb>D. राजस्थान के संभाग\u003c/b>\u003c/h2>\u003cp>➤ राजस्थान में संभागीय व्यवस्था मुख्यमंत्री हीरालाल शास्त्री के समय (1949) से शुरू हुई। इस समय कुल 5 संभाग बनाये गये।\u003c/p>\u003cp>\u003cb>प्रारंभिक 5 संभाग\u003c/b>\u003c/p>\u003cp>जोधपुर\u003c/p>\u003cp>जयपुर\u003c/p>\u003cp>बीकानेर\u003c/p>\u003cp>उदयपुर\u003c/p>\u003cp>कोटा\u003c/p>\u003cp>➤ 1949 से 1962 तक 5 संभागीय व्यवस्था चलती रही। इस संभागीय व्यवस्था को 1962 में मुख्यमंत्री मोहनलाल सुखाड़िया द्वारा समाप्त कर दिया गया।\u003c/p>\u003cp>➤ 26 जनवरी, 1987 को संभागीय व्यवस्था को मुख्यमंत्री हरिदेव जोशी ने पुनः शुरू किया और इसी समय अजमेर को छठा संभाग बनाया गया।\u003c/p>\u003cp>➤ तत्कालीन मुख्यमंत्री वसुंधरा राजे के समय 4 जून, 2005 को भरतपुर को सातवाँ संभाग बनाया।\u003c/p>\u003ch3>\u003cb>संभागीय व्यवस्था से संबंधित समिति\u003c/b>\u003c/h3>\u003cp>➤ मुख्यमंत्री भजनलाल शर्मा के द्वारा नये जिलों एवं संभागों हेतु मंत्रिमण्डलीय उप समिति का गठन किया गया।\u003c/p>\u003cp>\u003cb>संयोजक:\u003c/b> मदन दिलावर (पूर्व में प्रेमचंद बैरवा)\u003c/p>\u003cp>\u003cb>सदस्य:\u003c/b>\u003c/p>\u003col>\u003cli>\u003cp>हेमंत मीणा\u003c/p>\u003c/li>\u003cli>\u003cp>कन्हैयालाल मीणा\u003c/p>\u003c/li>\u003cli>\u003cp>राजेंद्र सिंह राठौड़\u003c/p>\u003c/li>\u003cli>\u003cp>गुरमीत सिंह खावड़\u003c/p>\u003c/li>\u003c/ol>\u003cp>➤ नये जिलों एवं संभागों की समीक्षा ललित के. पंवार समिति के द्वारा की गई जिसका कार्यकाल 29 जून, 2024 से 31 अगस्त, 2024 के मध्य रहा।\u003c/p>\u003cp>इस समिति की सिफारिश पर 29 दिसम्बर, 2024 को अधिसूचना जारी कर नवगठित 9 जिलों एवं 3 संभागों को हटाया गया।\u003c/p>\u003cp>\u003cb>हटाये गये जिले:\u003c/b>\u003c/p>\u003cul>\u003cli>\u003cp>अनूपगढ़\u003c/p>\u003c/li>\u003cli>\u003cp>दूदू\u003c/p>\u003c/li>\u003cli>\u003cp>गंगापुर सिटी\u003c/p>\u003c/li>\u003cli>\u003cp>जयपुर ग्रामीण\u003c/p>\u003c/li>\u003cli>\u003cp>जोधपुर ग्रामीण\u003c/p>\u003c/li>\u003cli>\u003cp>केकड़ी\u003c/p>\u003c/li>\u003cli>\u003cp>नीम का थाना\u003c/p>\u003c/li>\u003cli>\u003cp>सांचौर\u003c/p>\u003c/li>\u003cli>\u003cp>शाहपुरा\u003c/p>\u003c/li>\u003c/ul>\u003cp>\u003cb>हटाये गये संभाग:\u003c/b>\u003c/p>\u003cul>\u003cli>\u003cp>पाली\u003c/p>\u003c/li>\u003cli>\u003cp>सीकर\u003c/p>\u003c/li>\u003cli>\u003cp>बाँसवाड़ा\u003c/p>\u003c/li>\u003c/ul>\u003ch2>\u003cb>वर्तमान संभाग (7) एवं जिले (41)\u003c/b>\u003c/h2>\u003ctable>\u003ctbody>\u003ctr>\u003cth>\u003cp>संभाग\u003c/p>\u003c/th>\u003cth>\u003cp>जिले\u003c/p>\u003c/th>\u003c/tr>\u003ctr>\u003ctd>\u003cp>1. जयपुर\u003c/p>\u003c/td>\u003ctd>\u003cp>जयपुर, सीकर, झुंझुनूं, कोटपूतली-बहरोड़, दौसा, खैरथल-तिजारा, अलवर (7 जिले)\u003c/p>\u003c/td>\u003c/tr>\u003ctr>\u003ctd>\u003cp>2. अजमेर\u003c/p>\u003c/td>\u003ctd>\u003cp>अजमेर, ब्यावर, टोंक, नागौर, डीडवाना-कुचामन, भीलवाड़ा (6 जिले)\u003c/p>\u003c/td>\u003c/tr>\u003ctr>\u003ctd>\u003cp>3. जोधपुर\u003c/p>\u003c/td>\u003ctd>\u003cp>जोधपुर, पाली, फलोदी, जैसलमेर, बाड़मेर, बालोतरा, जालौर, सिरोही (8 जिले)\u003c/p>\u003c/td>\u003c/tr>\u003ctr>\u003ctd>\u003cp>4. भरतपुर\u003c/p>\u003c/td>\u003ctd>\u003cp>भरतपुर, धौलपुर, करौली, सवाई माधोपुर, डीग (5 जिले)\u003c/p>\u003c/td>\u003c/tr>\u003ctr>\u003ctd>\u003cp>5. उदयपुर\u003c/p>\u003c/td>\u003ctd>\u003cp>उदयपुर, चित्तौड़गढ़, राजसमंद, सलूम्बर, प्रतापगढ़, डूंगरपुर, बाँसवाड़ा (7 जिले)\u003c/p>\u003c/td>\u003c/tr>\u003ctr>\u003ctd>\u003cp>6. बीकानेर\u003c/p>\u003c/td>\u003ctd>\u003cp>बीकानेर, चूरू, श्रीगंगानगर, हनुमानगढ़ (4 जिले)\u003c/p>\u003c/td>\u003c/tr>\u003ctr>\u003ctd>\u003cp>7. कोटा\u003c/p>\u003c/td>\u003ctd>\u003cp>कोटा, बूंदी, बारां, झालावाड़ (4 जिले)\u003c/p>\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>\u003ch2>\u003cb>राजस्थान के संभागों से संबंधित प्रमुख विशेषताएँ\u003c/b>\u003c/h2>\u003cp>\u003cb>1. क्षेत्रफल\u003c/b>\u003c/p>\u003cul>\u003cli>\u003cp>बड़ा संभाग:\u003c/p>\u003col>\u003cli>\u003cp>जोधपुर\u003c/p>\u003c/li>\u003cli>\u003cp>बीकानेर\u003c/p>\u003c/li>\u003c/ol>\u003c/li>\u003cli>\u003cp>छोटा संभाग:\u003c/p>\u003col>\u003cli>\u003cp>भरतपुर\u003c/p>\u003c/li>\u003cli>\u003cp>कोटा\u003c/p>\u003c/li>\u003c/ol>\u003c/li>\u003c/ul>\u003cp>\u003cb>2. जिलों की संख्या\u003c/b>\u003c/p>\u003cul>\u003cli>\u003cp>सर्वाधिक जिले:\u003c/p>\u003col>\u003cli>\u003cp>जोधपुर (8)\u003c/p>\u003c/li>\u003cli>\u003cp>जयपुर, उदयपुर (7)\u003c/p>\u003c/li>\u003c/ol>\u003c/li>\u003cli>\u003cp>न्यूनतम जिले:\u003c/p>\u003col>\u003cli>\u003cp>कोटा (4)\u003c/p>\u003c/li>\u003cli>\u003cp>बीकानेर (4)\u003c/p>\u003c/li>\u003c/ol>\u003c/li>\u003c/ul>\u003cp>\u003cb>3. जनसंख्या\u003c/b>\u003c/p>\u003cul>\u003cli>\u003cp>सर्वाधिक:\u003c/p>\u003col>\u003cli>\u003cp>जयपुर\u003c/p>\u003c/li>\u003cli>\u003cp>जोधपुर\u003c/p>\u003c/li>\u003c/ol>\u003c/li>\u003cli>\u003cp>न्यूनतम:\u003c/p>\u003col>\u003cli>\u003cp>कोटा\u003c/p>\u003c/li>\u003cli>\u003cp>भरतपुर\u003c/p>\u003c/li>\u003cli>\u003cp>बीकानेर\u003c/p>\u003c/li>\u003c/ol>\u003c/li>\u003c/ul>\u003cp>➤ राजस्थान में सभी संभागों से सीमा बनाने वाला संभाग अजमेर है।                                                                   \u003cimg src=\"/images/nq3mcbsctmdldpleo9-s4quc63hao7-zpja.jpg\" alt=\"nq3mcbsctmdldpleo9 s4quc63hao7\" loading=\"lazy\">  \u003c/p>\u003ch2>\u003cb>राजस्थान के 3 स्थानों के नाम परिवर्तन\u003c/b>\u003c/h2>\u003cp>1 मार्च, 2016 को राजस्थान के 3 स्थानों का नाम परिवर्तन किया गया।\u003c/p>\u003ctable>\u003ctbody>\u003ctr>\u003cth>\u003cp>पुराना नाम\u003c/p>\u003c/th>\u003cth>\u003cp>नया नाम\u003c/p>\u003c/th>\u003c/tr>\u003ctr>\u003ctd>\u003cp>माउंट आबू (सिरोही)\u003c/p>\u003c/td>\u003ctd>\u003cp>आबूराज\u003c/p>\u003c/td>\u003c/tr>\u003ctr>\u003ctd>\u003cp>जहाजपुर (भीलवाड़ा)\u003c/p>\u003c/td>\u003ctd>\u003cp>यज्ञपुर\u003c/p>\u003c/td>\u003c/tr>\u003ctr>\u003ctd>\u003cp>कमलपुर (डीग)\u003c/p>\u003c/td>\u003ctd>\u003cp>कामवन\u003c/p>\u003c/td>\u003c/tr>\u003c/tbody>\u003c/table>"
    }
   ],
   "sets": [],
   "nsets": 2,
   "nq": 18
  },
  {
   "id": "india",
   "name": "India GK",
   "hi": "भारत का सामान्य ज्ञान",
   "icon": "🇮",
   "notes": [
    {
     "id": "ind-parichay",
     "title": "Bharat ka Samanya Parichay — Naam, Sthiti, Simayein",
     "hi": "भारत का सामान्य परिचय",
     "mins": 8,
     "html": "\n\u003ch3>नाम कैसे पड़ा — भारत, हिन्दुस्तान, इण्डिया\u003c/h3>\n\u003cul>\n  \u003cli>\u003cb>भारत\u003c/b> — आर्य राजा \u003cb>भरत\u003c/b> के नाम पर। उसी की स्मृति में यह भूमि \"भरतवर्ष\" / \"भरतसंमत\" कही गई।\u003c/li>\n  \u003cli>\u003cb>हिन्दुस्तान\u003c/b> — सिन्धु (इण्डस) नदी का फ़ारसी रूप \u003cb>\"हिन्दु\"\u003c/b>, और उसमें \"स्थान\" जुड़ने से हिन्दुस्तान बना।\u003c/li>\n  \u003cli>\u003cb>इण्डिया (India)\u003c/b> — यूनानियों ने सिन्धु को \u003cb>\"इण्डस\"\u003c/b> कहा; उसी नाम से अंग्रेज़ी का India बना।\u003c/li>\n\u003c/ul>\n\u003cdiv class=\"notice\">तीनों नाम एक ही जगह से आते हैं — \u003cb>सिन्धु नदी\u003c/b> या \u003cb>राजा भरत\u003c/b>। प्रश्न में अक्सर \"भारत नाम किसके नाम पर पड़ा\" पूछा जाता है — उत्तर \u003cb>राजा भरत\u003c/b>।\u003c/div>\n\n\u003ch3>भारतीय उपमहाद्वीप की प्राकृतिक सीमाएँ\u003c/h3>\n\u003cdl class=\"kv\">\n  \u003cdt>उत्तर\u003c/dt>\u003cdd>हिमालय पर्वत श्रेणी\u003c/dd>\n  \u003cdt>पश्चिम\u003c/dt>\u003cdd>हिन्दुकुश और सुलेमान पर्वत\u003c/dd>\n  \u003cdt>दक्षिण\u003c/dt>\u003cdd>हिन्दु महासागर\u003c/dd>\n  \u003cdt>इस उपमहाद्वीप के देश\u003c/dt>\u003cdd>भारत, पाकिस्तान, नेपाल, भूटान, बांग्लादेश\u003c/dd>\n\u003c/dl>\n\u003cp>उपमहाद्वीप का सबसे बड़ा देश भारत है, इसीलिए पूरे क्षेत्र को \u003cb>भारतीय उपमहाद्वीप\u003c/b> कहा जाता है।\u003c/p>\n\n\u003ch3>गणितीय स्थिति और माप\u003c/h3>\n\u003ctable class=\"tb\">\u003ctr>\u003cth>क्या मापा जाए\u003c/th>\u003cth>मान\u003c/th>\u003c/tr>\n\u003ctr>\u003ctd>अक्षांशीय विस्तार\u003c/td>\u003ctd>6°4′ उत्तर से 37°6′ उत्तर तक\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>देशांतरीय विस्तार\u003c/td>\u003ctd>68°9′ पूर्व से 97°25′ पूर्व तक\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>उत्तर—दक्षिण लम्बाई\u003c/td>\u003ctd>लगभग 3,214 किमी\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>पूर्व—पश्चिम चौड़ाई\u003c/td>\u003ctd>लगभग 2,933 किमी\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>कुल क्षेत्रफल\u003c/td>\u003ctd>32,87,263 वर्ग किमी\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>कृषि योग्य भूमि\u003c/td>\u003ctd>विश्व में \u003cb>सातवाँ\u003c/b> सबसे बड़ा देश (कुल भूमि का 2.43%)\u003c/td>\u003c/tr>\n\u003c/table>\n\n\u003cdiv class=\"box\">\u003cb>दक्षिण के दो बिन्दु उलझन वाले हैं — अलग से याद करें:\u003c/b>\u003cbr>\nमुख्य भूमि का दक्षिणतम बिन्दु — \u003cb>कन्याकुमारी (8°4′ उत्तर)\u003c/b>\u003cbr>\nपूरे देश का दक्षिणतम बिन्दु — \u003cb>इन्दिरा प्वाइण्ट, ग्रेट निकोबार (6°4′ उत्तर)\u003c/b>\u003cbr>\nमानचित्र पर \u003cb>इण्डिया प्वाइण्ट 6°45′ उत्तर\u003c/b> पर अंकित मिलता है।\u003c/div>\n\n\u003ch3>चारों ओर जल\u003c/h3>\n\u003cul>\n  \u003cli>\u003cb>पश्चिम\u003c/b> में अरब सागर, \u003cb>पूर्व\u003c/b> में बंगाल की खाड़ी, \u003cb>दक्षिण\u003c/b> में हिन्दु महासागर।\u003c/li>\n  \u003cli>भारत को \"महासागर में उभरा हुआ स्थलखण्ड\" कहा जाता है — दक्षिण एशिया का सबसे बड़ा प्रायद्वीप।\u003c/li>\n\u003c/ul>\n\n\u003ch3>भारत का मानक समय\u003c/h3>\n\u003cdl class=\"kv\">\n  \u003cdt>मानक देशांतर\u003c/dt>\u003cdd>82°30′ पूर्व — इलाहाबाद (नैनी) / मिर्जापुर के पास से गुजरता है\u003c/dd>\n  \u003cdt>IST और GMT में अंतर\u003c/dt>\u003cdd>IST = GMT \u003cb>+ 5 घंटे 30 मिनट\u003c/b> (भारत GMT से आगे)\u003c/dd>\n  \u003cdt>82°30′ पर आने वाले राज्य\u003c/dt>\u003cdd>उत्तर प्रदेश, मध्य प्रदेश, छत्तीसगढ़, ओडिशा, आंध्र प्रदेश\u003c/dd>\n\u003c/dl>\n\n\u003ch3>कर्क रेखा (23°30′ उत्तर) — 8 राज्य\u003c/h3>\n\u003cp>कर्क रेखा इन आठ राज्यों से होकर गुजरती है — \u003cb>गुजरात, राजस्थान, मध्य प्रदेश, छत्तीसगढ़, झारखण्ड, पश्चिम बंगाल, त्रिपुरा, मिजोरम\u003c/b>। इनके उत्तर वाले सभी राज्य कर्क रेखा के उत्तर में हैं।\u003c/p>\n\u003cul>\n  \u003cli>रेखा के सबसे नजदीक की राजधानियाँ — \u003cb>गांधीनगर, भोपाल, राँची, अगरतला, आइजोल\u003c/b>।\u003c/li>\n  \u003cli>\u003cb>राँची\u003c/b> कर्क रेखा से सबसे नजदीकी राज्यधान है।\u003c/li>\n  \u003cli>राज्य में नजदीकी स्थान — \u003cb>बाँसवाड़ा (राजस्थान)\u003c/b>।\u003c/li>\n\u003c/ul>\n\n\u003ch3>देश के चारों अंतिम सीमा बिन्दु\u003c/h3>\n\u003ctable class=\"tb\">\u003ctr>\u003cth>दिशा\u003c/th>\u003cth>बिन्दु\u003c/th>\u003c/tr>\n\u003ctr>\u003ctd>उत्तर\u003c/td>\u003ctd>इन्दिरा कॉल (लद्दाख) — 82°05′ उत्तर\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>दक्षिण\u003c/td>\u003ctd>इन्दिरा प्वाइण्ट (ग्रेट निकोबार)\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>पूर्व\u003c/td>\u003ctd>किबिथु (अरुणाचल प्रदेश)\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>पश्चिम\u003c/td>\u003ctd>गोरेमोटा (गुजरात)\u003c/td>\u003c/tr>\n\u003c/table>\n\u003cp>इन्दिरा प्वाइण्ट भूमध्य रेखा से लगभग \u003cb>876 किमी\u003c/b> उत्तर में है। इसका पुराना नाम \u003cb>पिगमेल्ियन प्वाइण्ट\u003c/b> (पाइरस प्वाइण्ट) रहा है।\u003c/p>\n\n\u003ch3>भूमीय सीमा की लम्बाई — कौन-किस देश से\u003c/h3>\n\u003ctable class=\"tb\">\u003ctr>\u003cth>देश\u003c/th>\u003cth>सीमा (किमी)\u003c/th>\u003c/tr>\n\u003ctr>\u003ctd>बांग्लादेश\u003c/td>\u003ctd>4,096\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>चीन\u003c/td>\u003ctd>3,917\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>पाकिस्तान\u003c/td>\u003ctd>3,310\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>नेपाल\u003c/td>\u003ctd>1,752\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>म्यांमार\u003c/td>\u003ctd>1,458\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>भूटान\u003c/td>\u003ctd>587\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>अफगानिस्तान\u003c/td>\u003ctd>80 (सबसे छोटी सीमा)\u003c/td>\u003c/tr>\n\u003c/table>\n\u003cdiv class=\"notice\">सबसे लम्बी सीमा — \u003cb>बांग्लादेश\u003c/b> से। सबसे छोटी — \u003cb>अफगानिस्तान\u003c/b> (80 किमी, गिलगित-बालतिस्तान के पास)।\u003c/div>\n\n\u003ch3>प्रसिद्ध सीमा रेखाएँ\u003c/h3>\n\u003cdl class=\"kv\">\n  \u003cdt>डूरण्ड रेखा\u003c/dt>\u003cdd>पाकिस्तान — अफगानिस्तान के बीच (1893, मॉर्टिमर डूरण्ड)\u003c/dd>\n  \u003cdt>मैकमोहन रेखा\u003c/dt>\u003cdd>भारत — चीन की सीमा (1914, शिमला सम्मेलन)\u003c/dd>\n  \u003cdt>रेडक्लिफ रेखा\u003c/dt>\u003cdd>भारत — पाकिस्तान विभाजन (17 अगस्त 1947); बाद में यह निःशस्त्रीकरण रेखा बनी और \u003cb>1972 के शिमला समझौते\u003c/b> से \"नियंत्रण रेखा\" (LoC)\u003c/dd>\n  \u003cdt>शून्य रेखा\u003c/dt>\u003cdd>त्रिपुरा — बांग्लादेश के बीच\u003c/dd>\n  \u003cdt>पाक अधिकृत कश्मीर\u003c/dt>\u003cdd>पाकिस्तान के अधिकार में रहा कश्मीर का भाग\u003c/dd>\n\u003c/dl>"
    },
    {
     "id": "ind-geo",
     "title": "Bharat ka Bhugol — Mukhya Ankde",
     "hi": "भारत का भूगोल",
     "mins": 5,
     "html": "\n\u003cdl class=\"kv\">\n  \u003cdt>Kshetraफल\u003c/dt>\u003cdd>32.87 lakh varg km — Asia me 3rd, duniya me 7th\u003c/dd>\n  \u003cdt>Rajya / UT\u003c/dt>\u003cdd>28 rajya + 8 kendrashit kshetra\u003c/dd>\n  \u003cdt>Bhumi sima\u003c/dt>\u003cdd>lagbhag 15,106 km (7 deson se milati hai)\u003c/dd>\n  \u003cdt>Samudri tat\u003c/dt>\u003cdd>lagbhag 11,098 km (dweep-samuhon samet)\u003c/dd>\n  \u003cdt>Sabse bada rajya (kshetra)\u003c/dt>\u003cdd>Rajasthan\u003c/dd>\n  \u003cdt>Sabse chhota rajya (kshetra)\u003c/dt>\u003cdd>Goa\u003c/dd>\n  \u003cdt>Sabse adhik jansankhya\u003c/dt>\u003cdd>Uttar Pradesh\u003c/dd>\n  \u003cdt>Sabse adhik saksarata\u003c/dt>\u003cdd>Kerala\u003c/dd>\n\u003c/dl>\n\u003ch3>Rekhayein\u003c/h3>\n\u003cul>\n  \u003cli>\u003cb>Kark Rekha (Tropic of Cancer)\u003c/b> 8 rajyon se hokar guzarti hai — Gujarat, Rajasthan, MP, Chhattisgarh, Jharkhand, West Bengal, Tripura, Mizoram.\u003c/li>\n  \u003cli>\u003cb>Prathamik meridian (82°30' E)\u003c/b> — Mirzapur (UP) ke paas se; ye IS ka adhar hai.\u003c/li>\n  \u003cli>Bharat ka sabse purva-pashchim vistar Kashmir se Kanyakumari tak — lagbhag 3,214 km.\u003c/li>\n\u003c/ul>\n\u003ch3>Nadiyan, pahad, van\u003c/h3>\n\u003cul>\n  \u003cli>\u003cb>Ganga\u003c/b> — rashtriya nadi; sabse lambi nadi jo Bharat me behti hai.\u003c/li>\n  \u003cli>\u003cb>Kanchanjunga\u003c/b> — Bharat ki sarvuchch choti (8,586 m); Everest nepal/China ki sima par hai.\u003c/li>\n  \u003cli>\u003cb>Western Ghats (Sahyadri)\u003c/b> — Narmada, Tapi, Mahanadi, Godavari, Krishna, Kaveri sab yahan se nikalti hain.\u003c/li>\n  \u003cli>\u003cb>Dekkan ka pathar\u003c/b> — basalt lava se bana; kala-kali mitti (black soil) kapas ke liye shreshth.\u003c/li>\n\u003c/ul>\n\u003cdiv class=\"box\">\u003cb>Mitti ke prakar:\u003c/b> alluvial (sabse faili hui), black/regur, red, laterite, arid, forest — kul 8 prakar, NCERT ke anusaar mukhya 6.\u003c/div>"
    },
    {
     "id": "ind-symbols",
     "title": "Rashtriya Chinh aur Pratham",
     "hi": "राष्ट्रीय प्रतीक",
     "mins": 3,
     "html": "\n\u003ctable class=\"tb\">\u003ctr>\u003cth>Chinh\u003c/th>\u003cth>Kya hai\u003c/th>\u003c/tr>\n\u003ctr>\u003ctd>Rashtriya pashu\u003c/td>\u003ctd>Bakumain (Panthera tigris)\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Rashtriya pakshi\u003c/td>\u003ctd>Mor (Pavo cristatus)\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Rashtriya phool\u003c/td>\u003ctd>Kamal\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Rashtriya vriksh\u003c/td>\u003ctd>Vad\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Rashtriya drishya\u003c/td>\u003ctd>National Emblem — Ashoka ke Sarnath Singhshashe par 3 sher\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Rashtriya gaatha\u003c/td>\u003ctd>'Vaishnava Jana To' — Gandhi ji ka priya\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Rashtriya geet\u003c/td>\u003ctd>'Jana Gana Mana' — Rabindranath Tagore\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Rashtriya nishan\u003c/td>\u003ctd>'Satyameva Jayate' — Mundaka Upanishad\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Rashtriya khel\u003c/td>\u003ctd>Koi bhi khel officially \"rashtriya khel\" ghoshit nahi hai (ye ek prachalit bhranti hai)\u003c/td>\u003c/tr>\n\u003c/table>\n\u003ch3>Jhande ke niyam\u003c/h3>\n\u003cul>\n  \u003cli>Flag Code of India 2002; triranga ka anupat 2:3.\u003c/li>\n  \u003cli>Khadi se bana, deep saffron — white — India green; chakra 24 taiye.\u003c/li>\n  \u003cli>Rashtriya Flag Adoption Day — 22 July.\u003c/li>\n\u003c/ul>"
    }
   ],
   "sets": [],
   "nsets": 2,
   "nq": 16
  },
  {
   "id": "constitution",
   "name": "Indian Constitution",
   "hi": "भारतीय संविधान",
   "icon": "📜",
   "notes": [
    {
     "id": "con-basic",
     "title": "Samvidhan ka Structure — Part, Schedule, Anuched",
     "hi": "संविधान का परिचय",
     "mins": 6,
     "html": "\n\u003cdl class=\"kv\">\n  \u003cdt>Handwritten\u003c/dt>\u003cdd>Bezwada Dasgupta — 5 saal, English + Hindi donon\u003c/dd>\n  \u003cdt>Pages\u003c/dt>\u003cdd>~448 (mool), ab 100+ sanshodhan\u003c/dd>\n  \u003cdt>Parts / Schedules / Articles\u003c/dt>\u003cdd>22 Part, 12 Schedule, 470+ anuched\u003c/dd>\n  \u003cdt>Preamble ke shabd\u003c/dt>\u003cdd>Sovereign, Socialist, Secular, Democratic, Republic\u003c/dd>\n\u003c/dl>\n\u003ch3>Mukhya anuched ek nazar me\u003c/h3>\n\u003ctable class=\"tb\">\u003ctr>\u003cth>Anuched\u003c/th>\u003cth>Kya deta hai\u003c/th>\u003c/tr>\n\u003ctr>\u003ctd>12–35 (Part III)\u003c/td>\u003ctd>Maulik Adhikar (Fundamental Rights)\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>14\u003c/td>\u003ctd>Kanoon ke samne barabari\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>17\u003c/td>\u003ctd>Chhuwa-chhat ka pratibandh\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>19\u003c/td>\u003ctd>Swatantrata ke 6 adhikar\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>21\u003c/td>\u003ctd>Jivan aur swatantrata ka adhikar\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>21A\u003c/td>\u003ctd>6–14 varsh ko shiksha (86th sanshodhan, 2002)\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>32\u003c/td>\u003ctd>Samvidhan ka \"dil aur atma\" — SC tak direct pravesh\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>36–51 (Part IV)\u003c/td>\u003ctd>DPSP — rajya ki niti ke nirdeshak siddhant\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>51A\u003c/td>\u003ctd>Maulik Kartavya (42nd sanshodhan se)\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>61\u003c/td>\u003ctd>Rashtrapati ka mahabhishandhan\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>74\u003c/td>\u003ctd>PM ke netritva me mantri-parishad\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>89\u003c/td>\u003ctd>VP = Rajya Sabha ke adhyaksh\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>110\u003c/td>\u003ctd>Dhan-vidheyak (Money Bill) ki paribhasha\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>243–243ZG\u003c/td>\u003ctd>Panchayati Raj aur nagar nikay (73rd/74th sanshodhan)\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>356\u003c/td>\u003ctd>Rajya me Rashtrapati shasan\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>368\u003c/td>\u003ctd>Samvidhan sanshodhan ki prakriya\u003c/td>\u003c/tr>\n\u003c/table>\n\u003cdiv class=\"box\">\u003cb>Sanvidhan ke janak:\u003c/b> Dr. B. R. Ambedkar (drafting chairman). \u003cb>Constituent Assembly ki pehli baithak:\u003c/b> 9 December 1946 — isi din \"Constitution Day\" (26 November) se alag, 9 Dec \"Legal Services Day\" hai.\u003c/div>"
    },
    {
     "id": "con-amend",
     "title": "Mahatvapurn Sanshodhan (Amendments)",
     "hi": "महत्वपूर्ण संशोधन",
     "mins": 4,
     "html": "\n\u003ctable class=\"tb\">\u003ctr>\u003cth>Sanshodhan\u003c/th>\u003cth>Vishay\u003c/th>\u003c/tr>\n\u003ctr>\u003ctd>1st (1951)\u003c/td>\u003ctd>Anuched 19 par vyavaharik pabandi; 9th Schedule\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>7th (1956)\u003c/td>\u003ctd>Rajyon ka punarrang (States Reorganisation)\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>24th (1971)\u003c/td>\u003ctd>Parliament par samvidhan badalne ka poora adhikar\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>42nd (1976)\u003c/td>\u003ctd>\"Mini Constitution\" — Preamble me Socialist, Secular, Integrity; 51A kartavya\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>44th (1978)\u003c/td>\u003ctd>Anuched 31 hataya; Right to Property ab Article 300A (kanooni adhikar)\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>73rd / 74th (1992)\u003c/td>\u003ctd>Panchayat aur Nagar Nikay ko samvidhanik darja\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>86th (2002)\u003c/td>\u003ctd>Anuched 21A — shiksha ka adhikar\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>99th (2014)\u003c/td>\u003ctd>NJAC (baad me SC ne radd kiya, collegium wapas)\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>101st (2016)\u003c/td>\u003ctd>GST — Anuched 246A\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>103rd (2019)\u003c/td>\u003ctd>EWS 10% aarakshan\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>104th (2020)\u003c/td>\u003ctd>Anglo-Indian ka nomination band; LS aarakshan 15 saal aur\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>105th/106th (2021/2023)\u003c/td>\u003ctd>OBC commission / Nari Shakti Vandan — mahilaon ke liye 1/3 aarakshan\u003c/td>\u003c/tr>\n\u003c/table>"
    }
   ],
   "sets": [],
   "nsets": 1,
   "nq": 10
  },
  {
   "id": "science",
   "name": "General Science",
   "hi": "सामान्य विज्ञान",
   "icon": "🔬",
   "notes": [
    {
     "id": "sci-body",
     "title": "Manav Sharir — Zaroori Tathya",
     "hi": "मानव शरीर",
     "mins": 4,
     "html": "\n\u003ctable class=\"tb\">\u003ctr>\u003cth>Ang\u003c/th>\u003cth>Tathya\u003c/th>\u003c/tr>\n\u003ctr>\u003ctd>Sabse bada ang\u003c/td>\u003ctd>Tvak (skin)\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Sabse bada internal ang\u003c/td>\u003ctd>Yakrit (liver)\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Sabse chhota haddi\u003c/td>\u003ctd>Stapes — kaan me (kuli ke barabar)\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Haddiyon ki sankhya\u003c/td>\u003ctd>206 (vanaspati) ; shishu me ~300\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Rakt ka normal pressure\u003c/td>\u003ctd>120/80 mmHg\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Dil ki dhadkan\u003c/td>\u003ctd>~72/min (resting)\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Rakt samuh\u003c/td>\u003ctd>A, B, AB, O — O donor, AB receiver\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Hemoglobin\u003c/td>\u003ctd>Iron wala protein, O2 le jaata hai\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>WBC\u003c/td>\u003ctd>Bedi rog se larne wale kanika\u003c/td>\u003c/tr>\n\u003c/table>\n\u003ch3>Vitamin aur kami\u003c/h3>\n\u003ctable class=\"tb\">\u003ctr>\u003cth>Vitamin\u003c/th>\u003cth>Kami se rog\u003c/th>\u003cth>Strot\u003c/th>\u003c/tr>\n\u003ctr>\u003ctd>A (Retinol)\u003c/td>\u003ctd>Rat-blindness\u003c/td>\u003ctd>Gajar, doodh, kale patte\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>B1\u003c/td>\u003ctd>Beri-beri\u003c/td>\u003ctd>Dal, sabut anaaj\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>B12\u003c/td>\u003ctd>Pernicious anaemia\u003c/td>\u003ctd>Anda, mangso, doodh\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>C\u003c/td>\u003ctd>Scurvy (masudo se khoon)\u003c/td>\u003ctd>Nimbu, amla\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>D\u003c/td>\u003ctd>Rickets / osteomalacia\u003c/td>\u003ctd>Dhoop, machhli\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>K\u003c/td>\u003ctd>Khoon na jamna\u003c/td>\u003ctd>Hare sabzi\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Iodine\u003c/td>\u003ctd>Ghoqa (goitre)\u003c/td>\u003ctd>Iodised namak, samudri khana\u003c/td>\u003c/tr>\n\u003c/table>"
    },
    {
     "id": "sci-phy",
     "title": "Bhautiki — SI Units aur Formula",
     "hi": "भौतिकी",
     "mins": 4,
     "html": "\n\u003ctable class=\"tb\">\u003ctr>\u003cth>Rashi\u003c/th>\u003cth>SI Unit\u003c/th>\u003c/tr>\n\u003ctr>\u003ctd>Force\u003c/td>\u003ctd>Newton (N)\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Energy / Work\u003c/td>\u003ctd>Joule (J)\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Power\u003c/td>\u003ctd>Watt (W)\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Pressure\u003c/td>\u003ctd>Pascal (Pa)\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Current\u003c/td>\u003ctd>Ampere (A)\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Resistance\u003c/td>\u003ctd>Ohm (Ω)\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Frequency\u003c/td>\u003ctd>Hertz (Hz)\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Luminous intensity\u003c/td>\u003ctd>Candela (cd)\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Amount of substance\u003c/td>\u003ctd>Mole (mol)\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Temperature\u003c/td>\u003ctd>Kelvin (K)\u003c/td>\u003c/tr>\n\u003c/table>\n\u003cdiv class=\"box\">\u003cb>Yaad rakho:\u003c/b> 1 kWh = 3.6 × 10⁶ J · light-year samay ki nahi, \u003cb>doori\u003c/b> ki ikai hai · dhvani ke liye madhyam chahiye, prakash ko nahi · dhvani ki gati thos &gt; drav &gt; gas.\u003c/div>\n\u003ch3>Formula\u003c/h3>\n\u003cul>\n  \u003cli>v = u + at · s = ut + ½at² · v² = u² + 2as\u003c/li>\n  \u003cli>F = ma · W = F·s · P = W/t\u003c/li>\n  \u003cli>V = IR · P = VI · Ohm ka niyam\u003c/li>\n  \u003cli>Density = m/V · Pressure = F/A\u003c/li>\n\u003c/ul>"
    }
   ],
   "sets": [],
   "nsets": 1,
   "nq": 10
  },
  {
   "id": "computer",
   "name": "Computer",
   "hi": "संगणक",
   "icon": "💻",
   "notes": [
    {
     "id": "comp-basics",
     "title": "Computer ke Basic — Full Forms aur Shortcut",
     "hi": "परिचय",
     "mins": 4,
     "html": "\n\u003ctable class=\"tb\">\u003ctr>\u003cth>Short\u003c/th>\u003cth>Full form\u003c/th>\u003c/tr>\n\u003ctr>\u003ctd>CPU\u003c/td>\u003ctd>Central Processing Unit\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>RAM\u003c/td>\u003ctd>Random Access Memory (volatile)\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>ROM\u003c/td>\u003ctd>Read Only Memory (non-volatile)\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>ALU\u003c/td>\u003ctd>Arithmetic Logic Unit\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>GPU\u003c/td>\u003ctd>Graphics Processing Unit\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>LAN / WAN\u003c/td>\u003ctd>Local / Wide Area Network\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>HTTP / HTTPS\u003c/td>\u003ctd>HyperText Transfer (Secure) Protocol\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>URL\u003c/td>\u003ctd>Uniform Resource Locator\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>PDF\u003c/td>\u003ctd>Portable Document Format\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>BIOS\u003c/td>\u003ctd>Basic Input Output System\u003c/td>\u003c/tr>\n\u003c/table>\n\u003ch3>Peedhi (Generations)\u003c/h3>\n\u003ctable class=\"tb\">\u003ctr>\u003cth>Peedhi\u003c/th>\u003cth>Taknik\u003c/th>\u003c/tr>\n\u003ctr>\u003ctd>1st\u003c/td>\u003ctd>Vacuum tube · machine language\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>2nd\u003c/td>\u003ctd>Transistor · assembly language\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>3rd\u003c/td>\u003ctd>IC (integrated circuit) · high-level language\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>4th\u003c/td>\u003ctd>Microprocessor · VLSI · PC era\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>5th\u003c/td>\u003ctd>AI, quantum, parallel processing\u003c/td>\u003c/tr>\n\u003c/table>\n\u003ch3>Memory units\u003c/h3>\n\u003cp>1 bit &lt; 1 byte (8 bits) &lt; 1 KB (1024 B) &lt; 1 MB &lt; 1 GB &lt; 1 TB. Number system: Binary base-2, Octal base-8, Decimal base-10, Hexadecimal base-16.\u003c/p>\n\u003cdiv class=\"box\">\u003cb>Shortcut:\u003c/b> Ctrl+C copy · Ctrl+V paste · Ctrl+X cut · Ctrl+Z undo · Ctrl+S save · Ctrl+A select all · Alt+F4 band karo · F1 help.\u003c/div>"
    }
   ],
   "sets": [],
   "nsets": 1,
   "nq": 8
  },
  {
   "id": "math",
   "name": "Maths (Quantitative)",
   "hi": "गणित",
   "icon": "➗",
   "notes": [
    {
     "id": "math-form",
     "title": "Formula Sheet — %, Profit, SI/CI, Speed",
     "hi": "सूत्र",
     "mins": 5,
     "html": "\n\u003ch3> Pratishat (Percentage)\u003c/h3>\n\u003cul>\n  \u003cli>x% of y = xy/100 · vridhi x% = ×(100+x)/100 · kami x% = ×(100−x)/100\u003c/li>\n  \u003cli>A, B se R% jyada hai to B, A se [R/(100+R)]×100 kam hai.\u003c/li>\n  \u003cli>Common fractions: 1/2=50%, 1/3≈33.33%, 1/4=25%, 1/5=20%, 1/6≈16.67%, 1/8=12.5%, 1/12≈8.33%, 1/16=6.25%\u003c/li>\n\u003c/ul>\n\u003ch3> Labh-Hani\u003c/h3>\n\u003cul>\u003cli>Profit% = (CP se SP ka antar)/CP × 100 · same SP par x% labh aur x% hani to total x²% hani.\u003c/li>\u003c/ul>\n\u003ch3> Byaj (Interest)\u003c/h3>\n\u003cul>\u003cli>SI = PRT/100 · CI = P(1+R/100)^T − P · do varsh me CI aur SI ka antar = P(R/100)²\u003c/li>\u003c/ul>\n\u003ch3>Char, Gati aur Samay\u003c/h3>\n\u003cul>\u003cli>D = S × T · km/h → m/s me ×5/18 · train crossing: total doori = train ki lambai + platform\u003c/li>\u003c/ul>\n\u003ch3>Geometry\u003c/h3>\n\u003cul>\n  \u003cli>Triangle ka kon-jod 180°, quadrilateral 360°.\u003c/li>\n  \u003cli>Area: triangle ½bh · rectangle lb · circle πr² · circumference 2πr · parallelogram bh.\u003c/li>\n  \u003cli>Volume: cube a³ · cuboid lbh · cylinder πr²h · cone ⅓πr²h · sphere 4/3πr³.\u003c/li>\n  \u003cli>Pythagoras: a² + b² = c² (samkon tri) — 3-4-5, 5-12-13, 8-15-17, 7-24-25.\u003c/li>\n\u003c/ul>\n\u003ch3>Algebra\u003c/h3>\n\u003cul>\u003cli>(a+b)² = a²+2ab+b² · (a−b)² = a²−2ab+b² · a²−b² = (a+b)(a−b) · (a+b+c)² = a²+b²+c²+2(ab+bc+ca)\u003c/li>\u003c/ul>"
    }
   ],
   "sets": [],
   "nsets": 1,
   "nq": 4
  }
 ],
 "districts": [
  {
   "n": "Ajmer",
   "hi": "अजमेर",
   "hq": "Ajmer",
   "div": "Ajmer",
   "x": 4,
   "y": 4
  },
  {
   "n": "Beawar",
   "hi": "बीवर",
   "hq": "Beawar",
   "div": "Ajmer",
   "x": 4,
   "y": 5
  },
  {
   "n": "Bhilwara",
   "hi": "भीलवाड़ा",
   "hq": "Bhilwara",
   "div": "Ajmer",
   "x": 5,
   "y": 5
  },
  {
   "n": "Didwana-Kuchaman",
   "hi": "दीडवा-कुचामन",
   "hq": "Kuchaman City",
   "div": "Ajmer",
   "x": 4,
   "y": 3
  },
  {
   "n": "Nagaur",
   "hi": "नागौर",
   "hq": "Nagaur",
   "div": "Ajmer",
   "x": 3,
   "y": 3
  },
  {
   "n": "Tonk",
   "hi": "टोंक",
   "hq": "Tonk",
   "div": "Ajmer",
   "x": 5,
   "y": 4
  },
  {
   "n": "Bharatpur",
   "hi": "भरतपुर",
   "hq": "Bharatpur",
   "div": "Bharatpur",
   "x": 8,
   "y": 4
  },
  {
   "n": "Deeg",
   "hi": "डीग",
   "hq": "Deeg",
   "div": "Bharatpur",
   "x": 8,
   "y": 3
  },
  {
   "n": "Dholpur",
   "hi": "धौलपुर",
   "hq": "Dholpur",
   "div": "Bharatpur",
   "x": 8,
   "y": 5
  },
  {
   "n": "Karauli",
   "hi": "करौली",
   "hq": "Karauli",
   "div": "Bharatpur",
   "x": 7,
   "y": 5
  },
  {
   "n": "Sawai Madhopur",
   "hi": "सवाई माधोपुर",
   "hq": "Sawai Madhopur",
   "div": "Bharatpur",
   "x": 7,
   "y": 4
  },
  {
   "n": "Bikaner",
   "hi": "बीकानेर",
   "hq": "Bikaner",
   "div": "Bikaner",
   "x": 3,
   "y": 2
  },
  {
   "n": "Churu",
   "hi": "चूरू",
   "hq": "Churu",
   "div": "Bikaner",
   "x": 4,
   "y": 2
  },
  {
   "n": "Hanumangarh",
   "hi": "हनुमानगढ़",
   "hq": "Hanumangarh",
   "div": "Bikaner",
   "x": 3,
   "y": 1
  },
  {
   "n": "Sri Ganganagar",
   "hi": "श्री गंगानगर",
   "hq": "Sri Ganganagar",
   "div": "Bikaner",
   "x": 2,
   "y": 1
  },
  {
   "n": "Alwar",
   "hi": "अलवर",
   "hq": "Alwar",
   "div": "Jaipur",
   "x": 7,
   "y": 3
  },
  {
   "n": "Dausa",
   "hi": "दौसा",
   "hq": "Dausa",
   "div": "Jaipur",
   "x": 6,
   "y": 4
  },
  {
   "n": "Jaipur",
   "hi": "जयपुर",
   "hq": "Jaipur",
   "div": "Jaipur",
   "x": 6,
   "y": 3
  },
  {
   "n": "Jhunjhunu",
   "hi": "झुंझुनूं",
   "hq": "Jhunjhunu",
   "div": "Jaipur",
   "x": 5,
   "y": 2
  },
  {
   "n": "Khairthal-Tijara",
   "hi": "खैरथल-तिजारा",
   "hq": "Khairthal",
   "div": "Jaipur",
   "x": 7,
   "y": 2
  },
  {
   "n": "Kotputli-Behror",
   "hi": "कोटपूतली-बेहरोड़",
   "hq": "Kotputli",
   "div": "Jaipur",
   "x": 7,
   "y": 4
  },
  {
   "n": "Sikar",
   "hi": "सीकर",
   "hq": "Sikar",
   "div": "Jaipur",
   "x": 5,
   "y": 3
  },
  {
   "n": "Balotra",
   "hi": "बालोतरा",
   "hq": "Balotra",
   "div": "Jodhpur",
   "x": 2,
   "y": 4
  },
  {
   "n": "Barmer",
   "hi": "बाड़मेर",
   "hq": "Barmer",
   "div": "Jodhpur",
   "x": 1,
   "y": 4
  },
  {
   "n": "Jaisalmer",
   "hi": "जैसलमेर",
   "hq": "Jaisalmer",
   "div": "Jodhpur",
   "x": 1,
   "y": 2
  },
  {
   "n": "Jalore",
   "hi": "जालौर",
   "hq": "Jalore",
   "div": "Jodhpur",
   "x": 2,
   "y": 5
  },
  {
   "n": "Jodhpur",
   "hi": "जोधपुर",
   "hq": "Jodhpur",
   "div": "Jodhpur",
   "x": 2,
   "y": 3
  },
  {
   "n": "Pali",
   "hi": "पाली",
   "hq": "Pali",
   "div": "Jodhpur",
   "x": 3,
   "y": 5
  },
  {
   "n": "Phalodi",
   "hi": "पालोदी",
   "hq": "Phalodi",
   "div": "Jodhpur",
   "x": 2,
   "y": 2
  },
  {
   "n": "Sirohi",
   "hi": "सीरोही",
   "hq": "Sirohi",
   "div": "Jodhpur",
   "x": 2,
   "y": 6
  },
  {
   "n": "Baran",
   "hi": "बारां",
   "hq": "Baran",
   "div": "Kota",
   "x": 7,
   "y": 6
  },
  {
   "n": "Bundi",
   "hi": "बूंदी",
   "hq": "Bundi",
   "div": "Kota",
   "x": 6,
   "y": 6
  },
  {
   "n": "Jhalawar",
   "hi": "झालावाड़",
   "hq": "Jhalawar",
   "div": "Kota",
   "x": 7,
   "y": 7
  },
  {
   "n": "Kota",
   "hi": "कोटा",
   "hq": "Kota",
   "div": "Kota",
   "x": 6,
   "y": 7
  },
  {
   "n": "Banswara",
   "hi": "बांसवाड़ा",
   "hq": "Banswara",
   "div": "Udaipur",
   "x": 4,
   "y": 7
  },
  {
   "n": "Chittorgarh",
   "hi": "चित्तौड़गढ़",
   "hq": "Chittorgarh",
   "div": "Udaipur",
   "x": 4,
   "y": 6
  },
  {
   "n": "Dungarpur",
   "hi": "डूंगरपुर",
   "hq": "Dungarpur",
   "div": "Udaipur",
   "x": 3,
   "y": 7
  },
  {
   "n": "Pratapgarh",
   "hi": "प्रतापगढ़",
   "hq": "Pratapgarh",
   "div": "Udaipur",
   "x": 5,
   "y": 6
  },
  {
   "n": "Rajsamand",
   "hi": "राजसमंद",
   "hq": "Rajsamand",
   "div": "Udaipur",
   "x": 4,
   "y": 5.5
  },
  {
   "n": "Salumbar",
   "hi": "सालूम्बड़",
   "hq": "Salumbar",
   "div": "Udaipur",
   "x": 3,
   "y": 6
  },
  {
   "n": "Udaipur",
   "hi": "उदयपुर",
   "hq": "Udaipur",
   "div": "Udaipur",
   "x": 3,
   "y": 6.5
  }
 ],
 "states": [
  {
   "n": "Andhra Pradesh",
   "hi": "आंध्र प्रदेश",
   "cap": "Amaravati",
   "region": "South"
  },
  {
   "n": "Arunachal Pradesh",
   "hi": "अरुणांचल प्रदेश",
   "cap": "Itanagar",
   "region": "Northeast"
  },
  {
   "n": "Assam",
   "hi": "असम",
   "cap": "Dispur",
   "region": "Northeast"
  },
  {
   "n": "Bihar",
   "hi": "बिहार",
   "cap": "Patna",
   "region": "East"
  },
  {
   "n": "Chhattisgarh",
   "hi": "छत्तीसगढ़",
   "cap": "Raipur",
   "region": "Central"
  },
  {
   "n": "Goa",
   "hi": "गोवा",
   "cap": "Panaji",
   "region": "West"
  },
  {
   "n": "Gujarat",
   "hi": "गुजरात",
   "cap": "Gandhinagar",
   "region": "West"
  },
  {
   "n": "Haryana",
   "hi": "हरियाणा",
   "cap": "Chandigarh",
   "region": "North"
  },
  {
   "n": "Himachal Pradesh",
   "hi": "हिमाचल प्रदेश",
   "cap": "Shimla",
   "region": "North"
  },
  {
   "n": "Jharkhand",
   "hi": "झारखंड",
   "cap": "Ranchi",
   "region": "East"
  },
  {
   "n": "Karnataka",
   "hi": "कर्नाटक",
   "cap": "Bengaluru",
   "region": "South"
  },
  {
   "n": "Kerala",
   "hi": "केरल",
   "cap": "Thiruvananthapuram",
   "region": "South"
  },
  {
   "n": "Madhya Pradesh",
   "hi": "मध्य प्रदेश",
   "cap": "Bhopal",
   "region": "Central"
  },
  {
   "n": "Maharashtra",
   "hi": "महाराष्ट्र",
   "cap": "Mumbai",
   "region": "West"
  },
  {
   "n": "Manipur",
   "hi": "मणिपुर",
   "cap": "Imphal",
   "region": "Northeast"
  },
  {
   "n": "Meghalaya",
   "hi": "मेघालय",
   "cap": "Shillong",
   "region": "Northeast"
  },
  {
   "n": "Mizoram",
   "hi": "मिजोरम",
   "cap": "Aizawl",
   "region": "Northeast"
  },
  {
   "n": "Nagaland",
   "hi": "नागालैंड",
   "cap": "Kohima",
   "region": "Northeast"
  },
  {
   "n": "Odisha",
   "hi": "ओडिशा",
   "cap": "Bhubaneswar",
   "region": "East"
  },
  {
   "n": "Punjab",
   "hi": "पंजाब",
   "cap": "Chandigarh",
   "region": "North"
  },
  {
   "n": "Rajasthan",
   "hi": "राजस्थान",
   "cap": "Jaipur",
   "region": "North"
  },
  {
   "n": "Sikkim",
   "hi": "सिक्किम",
   "cap": "Gangtok",
   "region": "Northeast"
  },
  {
   "n": "Tamil Nadu",
   "hi": "तमिलनाडु",
   "cap": "Chennai",
   "region": "South"
  },
  {
   "n": "Telangana",
   "hi": "तेलंगाना",
   "cap": "Hyderabad",
   "region": "South"
  },
  {
   "n": "Tripura",
   "hi": "त्रिपुरा",
   "cap": "Agartala",
   "region": "Northeast"
  },
  {
   "n": "Uttar Pradesh",
   "hi": "उत्तर प्रदेश",
   "cap": "Lucknow",
   "region": "North"
  },
  {
   "n": "Uttarakhand",
   "hi": "उत्तराखंड",
   "cap": "Dehradun",
   "region": "North"
  },
  {
   "n": "West Bengal",
   "hi": "पश्चिम बंगाल",
   "cap": "Kolkata",
   "region": "East"
  },
  {
   "n": "Delhi",
   "hi": "दिल्ली",
   "cap": "New Delhi",
   "region": "UT"
  },
  {
   "n": "Jammu & Kashmir",
   "hi": "जम्मू और कश्मीर",
   "cap": "Srinagar (summer), Jammu (winter)",
   "region": "UT"
  },
  {
   "n": "Ladakh",
   "hi": "लद्दाख",
   "cap": "Leh",
   "region": "UT"
  },
  {
   "n": "Chandigarh",
   "hi": "चंडीगढ़",
   "cap": "Chandigarh",
   "region": "UT"
  },
  {
   "n": "Puducherry",
   "hi": "पुडुचेरी",
   "cap": "Puducherry",
   "region": "UT"
  },
  {
   "n": "Andaman & Nicobar",
   "hi": "अंडमान और निकोबार",
   "cap": "Port Blair",
   "region": "UT"
  },
  {
   "n": "Dadra & Nagar Haveli and Daman & Diu",
   "hi": "दादरा और नगर हवेली एवं दमन और दीव",
   "cap": "Dadra & Nagar Haveli / Daman",
   "region": "UT"
  },
  {
   "n": "Lakshadweep",
   "hi": "लक्षद्वीप",
   "cap": "Kavaratti",
   "region": "UT"
  }
 ],
 "exams": [
  {
   "id": "general",
   "name": "Recently Added Papers",
   "hi": "हाल के प्रश्न पत्र"
  },
  {
   "id": "rajgk",
   "name": "Rajasthan GK Test",
   "hi": "राजस्थान GK"
  },
  {
   "id": "reet",
   "name": "REET Exam",
   "hi": "रीट परीक्षा"
  },
  {
   "id": "patwar",
   "name": "Rajasthan Patwar Exam",
   "hi": "पटवारी"
  },
  {
   "id": "constable",
   "name": "Rajasthan Constable Exam",
   "hi": "राजस्थान कांस्टेबल"
  },
  {
   "id": "slst",
   "name": "School Lecturer Exam",
   "hi": "स्कूल व्याख्याता"
  },
  {
   "id": "steno",
   "name": "Stenographer Exam",
   "hi": "Shorthand (स्टेनोग्राफर)"
  },
  {
   "id": "agri",
   "name": "Agriculture Exam",
   "hi": "कृषि"
  },
  {
   "id": "forest",
   "name": "Forest Exam",
   "hi": "वन विभाग"
  },
  {
   "id": "librarian",
   "name": "Librarian Exam",
   "hi": "पुस्तकालयाध्यक्ष"
  },
  {
   "id": "jailer",
   "name": "Jailor Exam",
   "hi": "जेलर"
  },
  {
   "id": "informatics",
   "name": "Informatics Assistant Exam",
   "hi": "सूचना सहायक"
  },
  {
   "id": "labassist",
   "name": "Lab Assistant Exam",
   "hi": "प्रयोगशाला सहायक"
  },
  {
   "id": "clct",
   "name": "College Lecturer Exam",
   "hi": "कॉलेज व्याख्याता"
  },
  {
   "id": "warder",
   "name": "Rajasthan Jail Warder Exam",
   "hi": "जेल वार्डन"
  },
  {
   "id": "psi",
   "name": "Police SI Exam",
   "hi": "POLICE SI"
  },
  {
   "id": "ras",
   "name": "RAS Exam",
   "hi": "RAS"
  },
  {
   "id": "gr2",
   "name": "Teacher GR II Exam",
   "hi": "शिक्षक ग्रेड-II"
  },
  {
   "id": "jracc",
   "name": "Junior Accountant Exam",
   "hi": "जूनियर अकाउंटेंट"
  },
  {
   "id": "vanrakshak",
   "name": "Vanpal / Vanrakshak Exam",
   "hi": "वनपाल / वनरक्षक"
  },
  {
   "id": "ca",
   "name": "Current Affairs",
   "hi": "समसामयिकी"
  },
  {
   "id": "clerk",
   "name": "Clerk / LDC Exam",
   "hi": "लिपिक / LDC"
  },
  {
   "id": "tax",
   "name": "Tax Assistant Exam",
   "hi": "कर सहायक"
  },
  {
   "id": "compiler",
   "name": "Compiler Exam",
   "hi": "कम्पाइलर"
  },
  {
   "id": "vdo",
   "name": "Village Development Officer Exam",
   "hi": "ग्रां. विक. अधिकारी"
  },
  {
   "id": "hcl",
   "name": "High Court LDC Exam",
   "hi": "हाईकोट LDC"
  },
  {
   "id": "cinstr",
   "name": "Computer Instructor Exam",
   "hi": "कम्प्यूटर प्रशिक्षक"
  },
  {
   "id": "pti",
   "name": "Physical Training Instructor Exam",
   "hi": "शारीरिक प्रशिक्षक"
  },
  {
   "id": "lsa",
   "name": "Livestock Assistant (LSA) Exam",
   "hi": "पशुधन सहायक"
  },
  {
   "id": "je",
   "name": "Junior Engineer (JEN) Exam",
   "hi": "जूनियर इंजीनियर"
  },
  {
   "id": "jsa",
   "name": "Junior Scientific Assistant (JSA)",
   "hi": "जूनियर वैज्ञानिक सहायक"
  },
  {
   "id": "jinstr",
   "name": "Junior Instructor Exam",
   "hi": "जूनियर प्रशिक्षक"
  },
  {
   "id": "hk",
   "name": "House Keeper Exam",
   "hi": "हाउस कीपर"
  },
  {
   "id": "cet",
   "name": "Rajasthan CET Exam",
   "hi": "CET"
  },
  {
   "id": "g3t",
   "name": "3rd Grade Teacher Exam",
   "hi": "तृतीय श्रेणी शिक्षक"
  },
  {
   "id": "roeo",
   "name": "RPSC RO and EO Exam",
   "hi": "RPSC RO/EO"
  },
  {
   "id": "hmaster",
   "name": "RPSC Head Master Exam",
   "hi": "हेड मास्टर"
  },
  {
   "id": "evaloff",
   "name": "Evaluation Officer Exam",
   "hi": "मूल्यांकन अधिकारी"
  },
  {
   "id": "prooff",
   "name": "RPSC Protection Officer Exam",
   "hi": "संरक्षण अधिकारी"
  },
  {
   "id": "computor",
   "name": "Computor Exam",
   "hi": "कम्प्यूटर"
  },
  {
   "id": "jlo",
   "name": "Junior Legal Officer Exam",
   "hi": "जूनियर विधि अधिकारी"
  },
  {
   "id": "cbank",
   "name": "Rajasthan Cooperative Bank Exam",
   "hi": "सहकारी बैंक"
  },
  {
   "id": "aat",
   "name": "Animal Attendant Exam",
   "hi": "पशु परिचर"
  },
  {
   "id": "supv",
   "name": "RSMSSB Supervisor Exam",
   "hi": "सुपरवाइजर"
  }
 ],
 "tricks": [
  {
   "id": 1,
   "sub": "Maths",
   "title": "Pratishat ko Bhatt mein badalna",
   "html": "\u003cp>1/2=50%, 1/3=33⅓%, 1/4=25%, 1/5=20%, 1/6=16⅔%, 1/8=12½%, 1/12=8⅓%, 1/16=6¼%, 1/20=5%, 1/25=4%. Inhe yaad kar lo to data interpretation aur profit-loss donon tez ho jaate hain.\u003c/p>"
  },
  {
   "id": 2,
   "sub": "Reasoning",
   "title": "Alphabet position — EJOTY",
   "html": "\u003cp>E=5, J=10, O=15, T=20, Y=25. Beech ke akshar 3-6-9 (CFILORUX) se nikalo. Reverse position = 27 − position (A ka reverse 26).\u003c/p>"
  },
  {
   "id": 3,
   "sub": "Rajasthan",
   "title": "7 Divisions yaad rakhne ka mantra",
   "html": "\u003cp>\u003cb>A-J-B-K-B-J-U\u003c/b> → \u003cb>A\u003c/b>jmer, \u003cb>B\u003c/b>haratpur, \u003cb>B\u003c/b>ikaner, \u003cb>J\u003c/b>aipur, \u003cb>J\u003c/b>odhpur, \u003cb>K\u003c/b>ota, \u003cb>U\u003c/b>daipur. Alphabet me gino: Ajmer, Bharatpur, Bikaner, Jaipur, Jodhpur, Kota, Udaipur.\u003c/p>"
  },
  {
   "id": 4,
   "sub": "Constitution",
   "title": "Maulik Adhikar ka order",
   "html": "\u003cp>12-13 samata ke adhikaar · 14-18 samata · 19-22 swatantrata · 23-24 shoshan ke viruddh · 25-28 dharmik svatantrata · 29-30 sanskrutik · 32 sanvidhanik upchar. Yaad ka mantra: \u003cb>S-S-S-S-D-S-U\u003c/b>.\u003c/p>"
  },
  {
   "id": 5,
   "sub": "Rajasthan",
   "title": "Nadiyan — kin se milti hain",
   "html": "\u003cp>Chambal → Yamuna · Banas → Chambal · Mahi → Arabian Sea · Luni → Rann of Kutch · Sabarmati → Gulf of Khambhat · Betw, Kali Sindh, Parvati → Chambal. Chambal ka network Rajasthan ka sabse bada jal-pravah hai.\u003c/p>"
  },
  {
   "id": 6,
   "sub": "Science",
   "title": "Vitamin — naam aur kami",
   "html": "\u003cp>A = rat-blindness · B1 = Beri-beri · B2 = cheenchak (cracked lips) · B12 = pernicious anaemia · C = Scurvy · D = Rickets · E = banjhpan · K = khoon na jamna. Mantra: \u003cb>A-R, B1-B, C-S, D-R, K-N\u003c/b>.\u003c/p>"
  },
  {
   "id": 7,
   "sub": "Hindi",
   "title": "Samas pahchanne ka 3-step",
   "html": "\u003cp>(1) Beech me \"और\" daalo → dvandv. (2) \"का/की/के\" lage → tatpurush. (3) Visheshan-visheshya ho → karmadharan. (4) Sankhya lage → dvigu. (5) Pehla shabd avyay ho → avyayibhav. (6) Teesra arth nikle → bahuvrihi.\u003c/p>"
  },
  {
   "id": 8,
   "sub": "Current",
   "title": "Rajasthan ke jile — group trick",
   "html": "\u003cp>Marwar = Jodhpur area, Mewar = Udaipur/Chittor, Hadoti = Kota/Bundi/Baran/Jhalawar, Dhundhar = Jaipur/Amber, Shekhawati = Sikar/Jhunjhunu, Mewat = Alwar/Bharatpur, Bani = Bikaner area, Bhaat = Jaisalmer, Bhopalgarh = Bikaner-Churu. Region ke naam se jila yaad karo.\u003c/p>"
  },
  {
   "id": 9,
   "sub": "Maths",
   "title": "Square aur Cube yaad rakhna",
   "html": "\u003cp>Square 1-30 aur cube 1-15 table likho. 25 ka square = 625 (2×3=6, 25 lagao). 45² = 2025 (4×5=20, 25). Isi tarah 95² = 9025. Ye trick x5 par khatam hone wali har sankhya par lagti hai.\u003c/p>"
  },
  {
   "id": 10,
   "sub": "Reasoning",
   "title": "Direction me displacement",
   "html": "\u003cp>Uttar-dakshin ko ek axis, purab-pashchim ko doosri. Sab kadam jodo-baat lo, phir √(x²+y²). Agar \"South-West\" puchha ho to tan (tan θ) se angle nikalo. Yaad: left = anticlockwise, right = clockwise.\u003c/p>"
  }
 ],
 "calendar": {
  "January": [
   {
    "d": 12,
    "t": "National Youth Day (Vivekananda jayanti)"
   },
   {
    "d": 15,
    "t": "Indian Army Day"
   },
   {
    "d": 23,
    "t": "Parakram Diwas (Subhas Chandra Bose)"
   },
   {
    "d": 24,
    "t": "National Girl Child Day"
   },
   {
    "d": 25,
    "t": "National Voters' Day"
   },
   {
    "d": 26,
    "t": "Republic Day"
   },
   {
    "d": 30,
    "t": "Martyrs' Day (Gandhi ji ki shahadat)"
   }
  ],
  "February": [
   {
    "d": 11,
    "t": "Int'l Day of Women & Girls in Science"
   },
   {
    "d": 13,
    "t": "World Radio Day"
   },
   {
    "d": 20,
    "t": "World Social Justice Day"
   },
   {
    "d": 21,
    "t": "International Mother Language Day"
   }
  ],
  "March": [
   {
    "d": 3,
    "t": "World Wildlife Day"
   },
   {
    "d": 8,
    "t": "International Women's Day"
   },
   {
    "d": 14,
    "t": "Int'l Day of Mathematics (Pi Day)"
   },
   {
    "d": 21,
    "t": "World Poetry Day; Int'l Day of Forests"
   },
   {
    "d": 22,
    "t": "World Water Day"
   },
   {
    "d": 23,
    "t": "Shaheed Diwas (Bhagat Singh)"
   },
   {
    "d": 30,
    "t": "Rajasthan Diwas"
   }
  ],
  "April": [
   {
    "d": 2,
    "t": "World Autism Awareness Day"
   },
   {
    "d": 11,
    "t": "National Safe Motherhood Day"
   },
   {
    "d": 14,
    "t": "Dr. B. R. Ambedkar Jayanti"
   },
   {
    "d": 18,
    "t": "World Heritage Day"
   },
   {
    "d": 22,
    "t": "World Earth Day"
   },
   {
    "d": 25,
    "t": "World Malaria Day"
   }
  ],
  "May": [
   {
    "d": 1,
    "t": "Maharashtra Day; Int'l Workers' Day"
   },
   {
    "d": 11,
    "t": "National Education Day (Maulana Azad)"
   },
   {
    "d": 12,
    "t": "International Nurses Day"
   },
   {
    "d": 21,
    "t": "National Anti-Terrorism Day"
   },
   {
    "d": 31,
    "t": "World No Tobacco Day"
   }
  ],
  "June": [
   {
    "d": 5,
    "t": "World Environment Day"
   },
   {
    "d": 8,
    "t": "World Oceans Day"
   },
   {
    "d": 14,
    "t": "World Blood Donor Day"
   },
   {
    "d": 20,
    "t": "World Refugee Day"
   },
   {
    "d": 21,
    "t": "International Day of Yoga"
   }
  ],
  "July": [
   {
    "d": 1,
    "t": "National Doctors' Day"
   },
   {
    "d": 11,
    "t": "World Population Day"
   },
   {
    "d": 26,
    "t": "Kargil Vijay Diwas"
   }
  ],
  "August": [
   {
    "d": 6,
    "t": "Hiroshima Day"
   },
   {
    "d": 12,
    "t": "International Youth Day"
   },
   {
    "d": 15,
    "t": "Independence Day"
   },
   {
    "d": 19,
    "t": "World Photography Day"
   },
   {
    "d": 29,
    "t": "National Sports Day (Dhyan Chand)"
   }
  ],
  "September": [
   {
    "d": 5,
    "t": "Teacher's Day (Dr. Radhakrishnan)"
   },
   {
    "d": 8,
    "t": "World Literacy Day"
   },
   {
    "d": 14,
    "t": "Hindi Diwas"
   },
   {
    "d": 16,
    "t": "World Ozone Day"
   },
   {
    "d": 17,
    "t": "World Patient Safety Day"
   },
   {
    "d": 28,
    "t": "World Rabies Day"
   }
  ],
  "October": [
   {
    "d": 1,
    "t": "Int'l Day of Older Persons"
   },
   {
    "d": 2,
    "t": "Gandhi Jayanti; Int'l Day of Non-Violence"
   },
   {
    "d": 8,
    "t": "Indian Air Force Day"
   },
   {
    "d": 10,
    "t": "World Mental Health Day"
   },
   {
    "d": 24,
    "t": "United Nations Day"
   },
   {
    "d": 31,
    "t": "Rashtriya Ekta Diwas (Sardar Patel)"
   }
  ],
  "November": [
   {
    "d": 9,
    "t": "National Legal Services Day"
   },
   {
    "d": 14,
    "t": "Children's Day (Nehru jayanti)"
   },
   {
    "d": 19,
    "t": "International Men's Day"
   },
   {
    "d": 26,
    "t": "National Constitution Day"
   }
  ],
  "December": [
   {
    "d": 1,
    "t": "World AIDS Day"
   },
   {
    "d": 3,
    "t": "Int'l Day of Disabled Persons"
   },
   {
    "d": 4,
    "t": "Indian Navy Day"
   },
   {
    "d": 10,
    "t": "Human Rights Day"
   },
   {
    "d": 22,
    "t": "National Mathematics Day (Ramanujan)"
   },
   {
    "d": 25,
    "t": "Christmas"
   },
   {
    "d": 31,
    "t": "National Remembrance Day for Victims of Terrorism"
   }
  ]
 },
 "tools": [
  {
   "id": "percent",
   "name": "Percent ↔ Fraction",
   "hi": "प्रतिशत",
   "desc": "x% ka fraction aur fraction ka percent turant."
  },
  {
   "id": "si",
   "name": "SI / CI Calculator",
   "hi": "साधारण-चक्रवृद्धि",
   "desc": "Byaj, amount aur monthly EMI jaisa comparison."
  },
  {
   "id": "avg",
   "name": "Average & Percentage Change",
   "hi": "माध्य",
   "desc": "Aur B ka % change, average of numbers."
  },
  {
   "id": "flash",
   "name": "India GK Flashcards",
   "hi": "भारत GK",
   "desc": "Tap karo, answer palto — 40 cards."
  },
  {
   "id": "flashraj",
   "name": "Rajasthan GK Flashcards",
   "hi": "राजस्थान GK",
   "desc": "Jile, kile, nadiyan — 40 cards."
  },
  {
   "id": "alphabet",
   "name": "Alphabet Position Game",
   "hi": "अक्षर",
   "desc": "A=1 … Z=26 drill, timer ke sath."
  },
  {
   "id": "map",
   "name": "District Map Practice",
   "hi": "मानचित्र",
   "desc": "Schematic map par jila dhoondo."
  },
  {
   "id": "crossword",
   "name": "Crossword",
   "hi": "शब्दपहेली",
   "desc": "GK terms par chhoti puzzle."
  },
  {
   "id": "jokes",
   "name": "Fun Break",
   "hi": "व्यंग्य",
   "desc": "Padhai ke beech 2 minute ka break."
  }
 ],
 "flashcards": {
  "india": [
   [
    "Rashtriya pashu",
    "Bakumain"
   ],
   [
    "Rashtriya pakshi",
    "Mor"
   ],
   [
    "Rashtriya phool",
    "Kamal"
   ],
   [
    "Rashtriya vriksh",
    "Vad"
   ],
   [
    "Sabse lambi nadi",
    "Ganga"
   ],
   [
    "Sabse unchi choti (India)",
    "Kanchanjunga"
   ],
   [
    "Sabse bada rajya",
    "Rajasthan"
   ],
   [
    "Sabse chhota rajya",
    "Goa"
   ],
   [
    "Kark rekha kitne rajyon se",
    "8"
   ],
   [
    "Samvidhan laagu",
    "26 Jan 1950"
   ],
   [
    "Rashtriya geet",
    "Jana Gana Mana"
   ],
   [
    "Rashtriya nishan",
    "Satyameva Jayate"
   ],
   [
    "Sabse zyada jansankhya wala rajya",
    "Uttar Pradesh"
   ],
   [
    "Sabse adhik saksarata",
    "Kerala"
   ],
   [
    "Sabse purana Jain sthan?",
    "Ranakpur"
   ],
   [
    "Bharat ke kul UT",
    "8"
   ],
   [
    "Parliament ka upper house",
    "Rajya Sabha"
   ],
   [
    "Lok Sabha ki avadhi",
    "5 varsh"
   ],
   [
    "CAG kisni niyukt karte hain",
    "Rashtrapati"
   ],
   [
    "Attorney General ka anuched",
    "76"
   ],
   [
    "NITI Aayog ke chairperson",
    "Prime Minister"
   ],
   [
    "GST Council ke chairperson",
    "Union Finance Minister"
   ],
   [
    "RBI ki sthapna",
    "1935"
   ],
   [
    "RBI ka nationalised bank?",
    "1955 (SBI sthapna)"
   ],
   [
    "Project Tiger",
    "1973"
   ],
   [
    "Pehla national park",
    "Jim Corbett (1936)"
   ],
   [
    "Standard meridian",
    "82°30' E"
   ],
   [
    "National aquatic animal",
    "Ganga dolphin"
   ],
   [
    "Official languages (Union)",
    "Hindi + English"
   ],
   [
    "Scheduled languages",
    "22"
   ],
   [
    "Sundarban kis rajya me",
    "West Bengal"
   ],
   [
    "Bharat ke kul kendrashit kshetra",
    "8"
   ]
  ],
  "rajasthan": [
   [
    "Rajya pashu",
    "Chinkara"
   ],
   [
    "Rajya pakshi",
    "Godawan"
   ],
   [
    "Rajya vriksh",
    "Khejri"
   ],
   [
    "Rajya pushp",
    "Rohida"
   ],
   [
    "Rajya khel",
    "Polo"
   ],
   [
    "Rajdhani",
    "Jaipur"
   ],
   [
    "Jile",
    "41"
   ],
   [
    "Divisions",
    "7"
   ],
   [
    "Sabse bada jila (kshetra)",
    "Jaisalmer"
   ],
   [
    "Sabse uncha shikhar",
    "Guru Shikhar"
   ],
   [
    "Sabse lambi nadi",
    "Banas"
   ],
   [
    "Khari nadi",
    "Luni"
   ],
   [
    "Sabse bada kila",
    "Chittorgarh"
   ],
   [
    "36 km deewar wala kila",
    "Kumbhalgarh"
   ],
   [
    "Living fort",
    "Jaisalmer"
   ],
   [
    "UNESCO hill forts kitne",
    "6"
   ],
   [
    "Pushkar ka mandir",
    "Brahma"
   ],
   [
    "City of Lakes",
    "Udaipur"
   ],
   [
    "Pink City",
    "Jaipur"
   ],
   [
    "Hawa Mahal varsh",
    "1799"
   ],
   [
    "Jantar Mantar banaya",
    "Sawai Jai Singh II"
   ],
   [
    "Abhaneri stepwell jila",
    "Dausa"
   ],
   [
    "Dilwara jila",
    "Sirohi"
   ],
   [
    "Ranakpur jila",
    "Pali"
   ],
   [
    "Sambhar kis liye",
    "Namak sarovar"
   ],
   [
    "Desert NP jila",
    "Jaisalmer"
   ],
   [
    "Keoladeo jila",
    "Bharatpur"
   ],
   [
    "Sariska jila",
    "Alwar"
   ],
   [
    "Ranthambore jila",
    "Sawai Madhopur"
   ],
   [
    "Bikaneri bhujia",
    "GI tag"
   ],
   [
    "Makrana",
    "Marble"
   ],
   [
    "Kota",
    "Doria kapda"
   ],
   [
    "Sanganer/Bagru",
    "Block print"
   ],
   [
    "Bansiwar ka mela",
    "Asia ka sabse bada pashu mela"
   ],
   [
    "Kalbeliya",
    "UNESCO (2010)"
   ],
   [
    "Ghoomar",
    "Mewar ka nritya"
   ],
   [
    "Bani Thani",
    "Kishangarh shaili"
   ],
   [
    "Phad painting",
    "Shahpura, Bhilwara"
   ],
   [
    "Raj Diwas",
    "30 March"
   ],
   [
    "Vidhan Sabha seats",
    "200"
   ]
  ]
 },
 "crossword": {
  "title": "Rajasthan GK — 6 terms",
  "clues": [
   {
    "a": "CHINKARA",
    "c": "Rajasthan ka rajya-pashu"
   },
   {
    "a": "LUNI",
    "c": "Rajasthan ki khare paani ki nadi"
   },
   {
    "a": "JAISALMER",
    "c": "Sonar Qila ka jila"
   },
   {
    "a": "KHEJRI",
    "c": "Rajya vriksh"
   },
   {
    "a": "BANAS",
    "c": "State ki sabse lambi nadi"
   },
   {
    "a": "AJMER",
    "c": "Dargah nagar"
   }
  ]
 },
 "jokes": [
  "Teacher: Batao, Rajasthan ki rajdhani kaunsi hai? Pappu: Sir, aap hi bata dijiye — main to padhne hi usliye aaya hoon.",
  "Patwar bharti ka result aaya to ghar me tyohar — kyunki ab form bharne ka mauka dobara mil gaya.",
  "GK teacher: 'Aravalli' ka matlab? Chhatra: 'Bahut purane pahad'. Teacher: Sahi, aur bharat ka sabse purana — jaise hamara syllabus.",
  "Hindi: 'आँखों का तारा' का अर्थ? Student: बहुत प्रिय। Teacher: बिल्कुल — और 'आँख का पुतला' भी वही है, पर 'आँख में धूल झोंकना' बिल्कुल अलग।"
 ],
 "testCats": [
  {
   "id": "set",
   "name": "Chapter / Set Tests"
  },
  {
   "id": "live",
   "name": "Live Test"
  },
  {
   "id": "subject",
   "name": "Subject Full Tests"
  },
  {
   "id": "exam",
   "name": "Exam Mocks"
  },
  {
   "id": "booster",
   "name": "Score Booster Tests"
  }
 ]
};
